/* The drawing tools. A stroke is plain data { t: tool, c: colour, w: width, p: points, s: seed, m: mirrored,
   k: stamp shape, cols: colours, e: erase }, so it can be painted while the finger moves and again after an undo,
   and look the same both times. Strokes from before there were tools have no t: they are pen strokes. */
window.BRUSHES = (function () {
  "use strict";
  const PAGE = 850;
  const STAMPS = [["star", "⭐"], ["flower", "🌸"], ["heart", "💗"], ["shell", "🐚"]];

  const random = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = v => Math.max(0, Math.min(255, Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)))); return `rgb(${f(n >> 16)},${f((n >> 8) & 255)},${f(n & 255)})`; };
  const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];

  function shape(g, kind, x, y, r) {
    g.beginPath();
    if (kind === "heart") {
      g.moveTo(x, y + r * .85);
      g.bezierCurveTo(x - r * 1.5, y - r * .1, x - r * .7, y - r * 1.2, x, y - r * .4);
      g.bezierCurveTo(x + r * .7, y - r * 1.2, x + r * 1.5, y - r * .1, x, y + r * .85);
    } else if (kind === "shell") {
      g.moveTo(x, y + r * .8);
      for (let i = 0; i < 5; i++) { const a = Math.PI + i * Math.PI / 5, b = a + Math.PI / 5; g[i ? "quadraticCurveTo" : "lineTo"](...(i ? [x + Math.cos(a - Math.PI / 10) * r * 1.25, y + r * .15 + Math.sin(a - Math.PI / 10) * r * 1.25, x + Math.cos(a) * r, y + r * .15 + Math.sin(a) * r] : [x + Math.cos(a) * r, y + r * .15 + Math.sin(a) * r])); if (i === 4) g.quadraticCurveTo(x + Math.cos(b - Math.PI / 10) * r * 1.25, y + r * .15 + Math.sin(b - Math.PI / 10) * r * 1.25, x + Math.cos(b) * r, y + r * .15 + Math.sin(b) * r); }
    } else if (kind === "flower") {
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; g.moveTo(x + Math.cos(a) * r * .55 + r * .42, y + Math.sin(a) * r * .55); g.arc(x + Math.cos(a) * r * .55, y + Math.sin(a) * r * .55, r * .42, 0, 7); }
      g.moveTo(x + r * .5, y); g.arc(x, y, r * .5, 0, 7);
    } else {
      for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 - Math.PI / 2, d = i % 2 ? r * .45 : r; g[i ? "lineTo" : "moveTo"](x + Math.cos(a) * d, y + Math.sin(a) * d); }
    }
    g.closePath(); g.fill();
  }

  // evenly spaced places along the newest segment (the same places whenever the stroke is painted again)
  const lengths = new WeakMap();
  function places(s, i, step, fn) {
    if (i === 0) { fn(s.p[0][0], s.p[0][1], 0); return; }
    let L = lengths.get(s); if (!L) lengths.set(s, L = [0]);
    for (let k = L.length; k <= i; k++) L[k] = L[k - 1] + Math.hypot(s.p[k][0] - s.p[k - 1][0], s.p[k][1] - s.p[k - 1][1]);
    const a = s.p[i - 1], b = s.p[i], d = L[i] - L[i - 1];
    for (let n = Math.floor(L[i - 1] / step) + 1; n * step <= L[i]; n++) { const t = (n * step - L[i - 1]) / d; fn(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, n); }
  }
  // the pen's curve from midpoint to midpoint
  function curve(g, p, i) {
    g.beginPath();
    if (i === 0) { g.arc(p[0][0], p[0][1], g.lineWidth / 2, 0, 2 * Math.PI); g.fill(); return; }
    const from = i === 1 ? p[0] : mid(p[i - 2], p[i - 1]), to = mid(p[i - 1], p[i]);
    g.moveTo(from[0], from[1]); g.quadraticCurveTo(p[i - 1][0], p[i - 1][1], to[0], to[1]); g.stroke();
  }
  const normal = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / d, (b[0] - a[0]) / d]; };
  // parallel lines along the newest segment (oil bristles, rainbow bands)
  function beside(g, p, i, off, width, colour) {
    const a = p[Math.max(0, i - 1)], b = p[i], n = i ? normal(a, b) : [0, 1];
    g.strokeStyle = colour; g.lineWidth = width; g.beginPath();
    g.moveTo(a[0] + n[0] * off, a[1] + n[1] * off); g.lineTo(b[0] + n[0] * off + (i ? 0 : .1), b[1] + n[1] * off); g.stroke();
  }

  const DRAW = {
    pen(g, s, i) { g.lineWidth = s.w; g.strokeStyle = g.fillStyle = s.c; curve(g, s.p, i); },
    rubber(g, s, i) { DRAW.pen(g, s, i); },
    // one flat, light colour, kept only where it is darker than what is there: going over it again changes nothing
    marker(g, s, i) { g.globalCompositeOperation = "darken"; g.lineWidth = s.w; g.strokeStyle = g.fillStyle = shade(s.c, .5); curve(g, s.p, i); },
    water(g, s, i) {
      g.globalCompositeOperation = "multiply"; g.fillStyle = g.strokeStyle = s.c; g.lineWidth = 1;
      places(s, i, s.w / 5, (px, py, n) => {
        const rnd = random(s.s * 131 + n);
        for (let k = 0; k < 3; k++) {
          const x = px + (rnd() - .5) * s.w * .25, y = py + (rnd() - .5) * s.w * .25, r = s.w / 2 * (.7 + rnd() * .5);
          g.beginPath();
          for (let j = 0; j < 14; j++) { const a = j / 14 * 6.283, d = r * (.78 + rnd() * .4); g[j ? "lineTo" : "moveTo"](x + Math.cos(a) * d, y + Math.sin(a) * d); }
          g.closePath(); g.globalAlpha = .028; g.fill(); g.globalAlpha = .05; g.stroke();
        }
      });
    },
    oil(g, s, i) {
      const rnd = random(s.s), count = 22;
      for (let b = 0; b < count; b++) beside(g, s.p, i, (b / (count - 1) - .5) * s.w * .92, s.w / 9, shade(s.c, (rnd() - .5) * .5));
    },
    rainbow(g, s, i) { const w = s.w / s.cols.length; s.cols.forEach((c, b) => beside(g, s.p, i, (b - (s.cols.length - 1) / 2) * w, w + 1, c)); },
    sparkle(g, s, i) {
      places(s, i, 11, (px, py, n) => {
        const rnd = random(s.s * 131 + n);
        for (let k = 0; k < 2; k++) { g.fillStyle = s.cols[Math.floor(rnd() * s.cols.length)]; shape(g, "star", px + (rnd() - .5) * s.w, py + (rnd() - .5) * s.w, 3 + rnd() * s.w / 5); }
      });
    },
    stamp(g, s, i) { g.fillStyle = s.c; places(s, i, s.w * 2.4, (x, y) => shape(g, s.k, x, y, s.w)); }
  };

  // run a drawing step once, or twice when mirrored
  function each(g, s, fn) {
    for (let k = 0; k < (s.m ? 2 : 1); k++) {
      g.save(); g.lineCap = g.lineJoin = "round";
      if (s.e) g.globalCompositeOperation = "destination-out";
      if (k) { g.translate(PAGE, 0); g.scale(-1, 1); }
      fn(); g.restore();
    }
  }
  const piece = (g, s, i) => each(g, s, () => (DRAW[s.t] || DRAW.pen)(g, s, i));
  function end(g, s) {                                    // the last half step of a curved stroke
    const n = s.p.length, t = s.t || "pen";
    if (n < 2 || !["pen", "rubber", "marker"].includes(t)) return;
    each(g, s, () => {
      if (t === "marker") g.globalCompositeOperation = "darken";
      g.lineWidth = s.w; g.strokeStyle = t === "marker" ? shade(s.c, .5) : s.c;
      const m = mid(s.p[n - 2], s.p[n - 1]); g.beginPath(); g.moveTo(m[0], m[1]); g.lineTo(s.p[n - 1][0], s.p[n - 1][1]); g.stroke();
    });
  }
  const paint = (g, s) => { s.p.forEach((_, i) => piece(g, s, i)); end(g, s); };

  // the little pictures in the Magic panel
  function examples(canvases, colours) {
    const [stamps, mirror, sparkle, rainbow] = canvases.map(c => c.getContext("2d"));
    const arc = (y0, y1) => Array.from({ length: 25 }, (_, i) => [20 + i * 200 / 24, y0 - Math.sin(i / 24 * Math.PI) * y1]);
    STAMPS.forEach(([k], i) => { stamps.fillStyle = colours[[7, 1, 6, 4][i]]; shape(stamps, k, 32 + i * 58, 45, 22); });
    const half = [[118, 20], [80, 8], [45, 25], [50, 52], [80, 70], [118, 80]];
    mirror.strokeStyle = colours[6]; mirror.lineWidth = 5; mirror.lineCap = mirror.lineJoin = "round";
    [half, half.map(p => [240 - p[0], p[1]])].forEach(h => { mirror.beginPath(); h.forEach((p, i) => mirror[i ? "lineTo" : "moveTo"](p[0], p[1])); mirror.stroke(); });
    paint(sparkle, { t: "sparkle", w: 34, p: arc(60, 30), s: 5, cols: colours.slice(0, 8) });
    paint(rainbow, { t: "rainbow", w: 36, p: arc(78, 55), s: 5, cols: colours.slice(0, 6) });
  }
  return { paint, piece, end, examples, STAMPS };
})();
