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
  // parallel lines along the newest segment (rainbow bands)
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
    rainbow(g, s, i) { const w = s.w / s.cols.length; s.cols.forEach((c, b) => beside(g, s.p, i, (b - (s.cols.length - 1) / 2) * w, w + 1, c)); },
    sparkle(g, s, i) {
      places(s, i, 11, (px, py, n) => {
        const rnd = random(s.s * 131 + n);
        for (let k = 0; k < 2; k++) { g.fillStyle = s.cols[Math.floor(rnd() * s.cols.length)]; shape(g, "star", px + (rnd() - .5) * s.w, py + (rnd() - .5) * s.w, 3 + rnd() * s.w / 5); }
      });
    },
    stamp(g, s, i) { g.fillStyle = s.c; places(s, i, s.w * 2.4, (x, y) => shape(g, s.k, x, y, s.w)); }
  };

  /* ---------- wet paint: oil and watercolour ----------
     Both work on the canvas pixels (the canvas is in page units times a scale, no rotation). The ideas (a brush of
     separate hairs, each with its own load, running dry, picking up the paint under it and dragging it on; ridges of
     thick paint) come from reading aibrush, an oil-painting engine (AGPL-3.0). No code is copied from it. */
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const rgb = hex => { const n = parseInt(hex.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  // smooth noise in a 256 × 256 tile that repeats; always the same, so a stroke repaints the same
  function noiseTile(seed, cell) {
    const rnd = random(seed), n = 256 / cell, at = Float32Array.from({ length: n * n }, rnd), out = new Float32Array(65536);
    for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) {
      const i = Math.floor(x / cell), j = Math.floor(y / cell), u = x / cell - i, v = y / cell - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
      const q = (dx, dy) => at[((j + dy) % n) * n + (i + dx) % n];
      out[y * 256 + x] = (q(0, 0) * (1 - a) + q(1, 0) * a) * (1 - b) + (q(0, 1) * (1 - a) + q(1, 1) * a) * b;
    }
    return out;
  }
  let tiles = null;
  const noise = () => tiles || (tiles = { pool: noiseTile(11, 64), bleed: noiseTile(12, 16), ragged: noiseTile(13, 4), grain: noiseTile(14, 2) });

  // mix like pigments, not like light: yellow and blue give green (red and blue lean to the darker of the two)
  function blend(c, i, to, j, k) {
    for (let q = 0; q < 3; q++) {
      const a = c[i + q] + 6, b = to[j + q] + 6;
      if (q === 1) c[i + q] = Math.exp(Math.log(a) * (1 - k) + Math.log(b) * k) - 6;
      else { const m = (1 - k) / Math.sqrt(a) + k / Math.sqrt(b); c[i + q] = 1 / (m * m) - 6; }
    }
  }
  // the newest piece of the pen's curve (midpoint to midpoint) as short straight steps, in page units
  function bend(p, i) {
    if (i === 0) return [p[0]];
    const a = i === 1 ? p[0] : mid(p[i - 2], p[i - 1]), c = p[i - 1], b = mid(p[i - 1], p[i]);
    const n = Math.max(1, Math.ceil((Math.hypot(c[0] - a[0], c[1] - a[1]) + Math.hypot(b[0] - c[0], b[1] - c[1])) / 5));
    return Array.from({ length: n + 1 }, (_, k) => { const t = k / n, u = 1 - t; return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]; });
  }
  const tail = p => [mid(p[p.length - 2], p[p.length - 1]), p[p.length - 1]];
  const flipped = pts => pts.map(q => [PAGE - q[0], q[1]]);

  /* Watercolour: the whole stroke is one wash. For every pixel we keep how far it is from the middle of the stroke
     (the nearest so far) and what was there before, and colour it from those two alone. So going on with a stroke never
     piles up dots, the darker rim stays only at the rim, and painting live or all at once gives the same picture. */
  const TILE = 64, FAR = 65535, UNIT = 40000;
  let sheet = null;                                       // working memory for the wash, made once
  const MIX = [0, 0, 0];
  function wash(g, s) {
    const c = g.canvas;
    if (!sheet || sheet.w !== c.width || sheet.h !== c.height) sheet = { w: c.width, h: c.height, cols: Math.ceil(c.width / TILE), half: Math.ceil(c.width / 2), dist: new Uint16Array(Math.ceil(c.width / 2) * Math.ceil(c.height / 2)), base: new Uint8ClampedArray(c.width * c.height * 4), stamp: new Int32Array(Math.ceil(c.width / TILE) * Math.ceil(c.height / TILE)), gen: 0 };
    sheet.gen++; sheet.g = g; sheet.s = s; sheet.last = [null, null];
  }
  function fresh(g, tx, ty) {                             // first time this stroke reaches a tile: remember what was there
    const k = ty * sheet.cols + tx;
    if (sheet.stamp[k] === sheet.gen) return;
    sheet.stamp[k] = sheet.gen;
    const x0 = tx * TILE, y0 = ty * TILE, w = Math.min(TILE, sheet.w - x0), h = Math.min(TILE, sheet.h - y0), d = g.getImageData(x0, y0, w, h).data;
    for (let y = 0; y < h; y++) sheet.base.set(d.subarray(y * w * 4, (y + 1) * w * 4), ((y0 + y) * sheet.w + x0) * 4);
    for (let y = y0 >> 1; y < (y0 + h + 1) >> 1; y++) sheet.dist.fill(FAR, y * sheet.half + (x0 >> 1), y * sheet.half + ((x0 + w + 1) >> 1));
  }
  // how strong the paint is from the middle of the stroke (0) to past its edge: even body, pooled rim, faint creep
  const PROFILE = Float32Array.from({ length: 1400 }, (_, i) => {
    const r = i / 1000, step = (a, b) => { const t = clamp((r - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
    return (.46 + .06 * step(.45, .72) + .3 * step(.74, .95)) * (1 - step(.96, 1.03)) + .09 * step(.96, 1.03) * (1 - step(1.05, 1.3));
  });
  function water(g, s, lines, done) {                     // lines: [side, points in page units]; done: the brush lifts
    const t = g.getTransform(), R = s.w / 2 * t.a, N = noise(), gap = clamp(s.w * .11, 2.5, 12);
    const ox = (s.s * 37) & 255, oy = (s.s * 101) & 255, ink = rgb(s.c).map(v => v / 255);
    const ink255 = rgb(s.c), low = Math.min(...ink255), depth = 255 - low, pure = ink255.map(v => depth ? (v - low) / depth * 255 : 0), amp = Math.min(.26, (3 + R * .12) / R), fine = Math.min(.12, 3 / R), dirty = new Set();
    const reach = R * (1.3 + amp + fine / 2), hw = sheet.half, hh = Math.ceil(sheet.h / 2), dist = sheet.dist, unit = R / UNIT;
    // one short straight piece of the line: every place near it remembers how near (in half-size cells)
    function near(a, b) {
      const ax = a[0] * t.a + t.e, ay = a[1] * t.d + t.f, bx = b[0] * t.a + t.e, by = b[1] * t.d + t.f, dx = bx - ax, dy = by - ay, len2 = dx * dx + dy * dy || 1;
      const y0 = Math.max(0, Math.floor((Math.min(ay, by) - reach) / 2)), y1 = Math.min(hh - 1, Math.ceil((Math.max(ay, by) + reach) / 2));
      const lo = Math.min(ax, bx), hi = Math.max(ax, bx), x0 = Math.max(0, Math.floor((lo - reach) / 2)), x1 = Math.min(hw - 1, Math.ceil((hi + reach) / 2));
      if (x1 < x0 || y1 < y0) return;
      for (let ty = ((y0 * 2) / TILE) | 0; ty <= ((Math.min(sheet.h - 1, y1 * 2 + 1) / TILE) | 0); ty++) for (let tx = ((x0 * 2) / TILE) | 0; tx <= ((Math.min(sheet.w - 1, x1 * 2 + 1) / TILE) | 0); tx++) fresh(g, tx, ty);
      for (let y = y0; y <= y1; y++) {
        const py = y * 2 + .5, out = Math.max(0, Math.min(ay, by) - py, py - Math.max(ay, by));
        if (out >= reach) continue;
        const span = Math.sqrt(reach * reach - out * out);
        for (let x = Math.max(x0, Math.floor((lo - span) / 2)), to = Math.min(x1, Math.ceil((hi + span) / 2)); x <= to; x++) {
          const px = x * 2 + .5;
          let q = ((px - ax) * dx + (py - ay) * dy) / len2; q = q < 0 ? 0 : q > 1 ? 1 : q;
          const ex = px - ax - q * dx, ey = py - ay - q * dy, d = ex * ex + ey * ey, at = y * hw + x;
          const was = dist[at] === FAR ? reach : dist[at] * unit;
          if (d >= was * was) continue;
          const v = (Math.sqrt(d) / unit) | 0;
          if (v < dist[at]) { dist[at] = v; dirty.add((((y * 2) / TILE) | 0) * sheet.cols + (((x * 2) / TILE) | 0)); }
        }
      }
    }
    for (const [side, line] of lines) for (const q of line) {
      const was = sheet.last[side];
      if (was && Math.hypot(q[0] - was[0], q[1] - was[1]) < gap) continue;
      near(was || q, q); sheet.last[side] = q;
    }
    if (done) lines.forEach(([side, line]) => { if (line.length) near(sheet.last[side], line[line.length - 1]); });
    dirty.forEach(k => {
      const x0 = (k % sheet.cols) * TILE, y0 = ((k / sheet.cols) | 0) * TILE, w = Math.min(TILE, sheet.w - x0), h = Math.min(TILE, sheet.h - y0);
      const img = g.createImageData(w, h), d = img.data, base = sheet.base;   // every pixel is written
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const at = (y0 + y) * sheet.w + x0 + x, v = sheet.dist[((y0 + y) >> 1) * hw + ((x0 + x) >> 1)];
        if (v === FAR) { const j = (y * w + x) * 4; d[j] = base[at * 4]; d[j + 1] = base[at * 4 + 1]; d[j + 2] = base[at * 4 + 2]; d[j + 3] = base[at * 4 + 3]; continue; }
        const px = (x0 + x + ox) & 255, py = (y0 + y + oy) & 255, n = py * 256 + px, under = base[at * 4 + 3] / 255;
        // the edge wanders, and creeps further where it runs into paint already there
        const r = v / UNIT + (N.bleed[n] - .5) * amp * (1 + under) + (N.ragged[n] - .5) * fine;
        const i = (r * 1000) | 0;
        let a = i >= PROFILE.length ? 0 : PROFILE[i < 0 ? 0 : i];
        a *= (.8 + .4 * N.pool[n]) * (1 + (N.grain[n] - .5) * .42 + (N.ragged[((py + 97) & 255) * 256 + px] - .5) * .18);
        if (a > .95) a = .95;
        const j = y * w * 4 + x * 4, b4 = at * 4;
        if (a <= .004) { d[j] = base[b4]; d[j + 1] = base[b4 + 1]; d[j + 2] = base[b4 + 2]; d[j + 3] = base[b4 + 3]; continue; }
        if (!under) { d[j] = pure[0]; d[j + 1] = pure[1]; d[j + 2] = pure[2]; d[j + 3] = a * depth; continue; }   // on bare paper
        // a glaze: light goes through both layers, so yellow under blue turns green
        let o0 = (1 - under + under * base[b4] / 255) * (1 - a + a * ink[0]), o1 = (1 - under + under * base[b4 + 1] / 255) * (1 - a + a * ink[1]), o2 = (1 - under + under * base[b4 + 2] / 255) * (1 - a + a * ink[2]);
        if (under > 0) {                                   // wet paint also mixes, towards a brighter green or orange
          const m = .6 * Math.min(1, under * 2.5) * Math.min(1, a * 2.5), both = under + a - under * a;
          MIX[0] = base[b4]; MIX[1] = base[b4 + 1]; MIX[2] = base[b4 + 2];
          blend(MIX, 0, ink255, 0, a / (a + under));
          o0 += (1 - both + both * MIX[0] / 255 - o0) * m; o1 += (1 - both + both * MIX[1] / 255 - o1) * m; o2 += (1 - both + both * MIX[2] / 255 - o2) * m;
        }
        const out = 1 - Math.min(o0, o1, o2);
        if (out <= .002) { d[j + 3] = 0; continue; }
        d[j] = (o0 - 1 + out) / out * 255; d[j + 1] = (o1 - 1 + out) / out * 255; d[j + 2] = (o2 - 1 + out) / out * 255; d[j + 3] = out * 255;
      }
      g.putImageData(img, x0, y0);
    });
  }

  /* Oil: a flat brush of hairs. It moves in small even steps; before each one every hair dips into what lies just ahead
     and takes some of that colour with it, then lays its own stripe, lit on one side like a ridge of thick paint.
     The load runs down as the stroke goes (and faster when the hand is fast), so the stripes break up. */
  const brushes = new WeakMap();
  function load(s, pts) {
    const rnd = random(s.s), R = s.w / 2, count = Math.round(clamp(s.w * .5, 8, 26)), bins = Math.round(clamp(s.w * 2, 24, 128));
    const own = rgb(s.c), edges = [0];
    for (let h = 0; h < count; h++) edges.push(edges[h] + .5 + rnd());
    const hair = Array.from({ length: count }, (_, h) => {
      const u = (edges[h] + edges[h + 1]) / edges[count] - 1;
      return { u, tone: (rnd() - .5) * .3, pick: .07 + rnd() * .2, fill: rnd(), dip: rnd() * rnd() * R * .9, head: R * (.85 * u * u + rnd() * rnd() * .3), tail: (.35 + rnd() * .8) * (1 - .6 * u * u), run: Float32Array.from({ length: 64 }, rnd) };
    });
    const of = new Uint8Array(bins), ridge = new Float32Array(bins);
    for (let j = 0, h = 0; j < bins; j++) {
      const x = (j + .5) / bins * edges[count];
      while (x > edges[h + 1]) h++;
      of[j] = h; ridge[j] = (x - edges[h]) / (edges[h + 1] - edges[h]) * 2 - 1;
    }
    const col = new Float32Array(count * 3);
    for (let h = 0; h < count; h++) col.set(own, h * 3);
    return { x: pts[0][0], y: pts[0][1], far: 0, nx: 0, ny: 0, dx: .94, dy: .34, speed: 0, R, count, bins, hair, of, ridge, col, own, paint: new Uint8ClampedArray(bins * 3), cover: new Float32Array(bins), from: new Float32Array(bins), to: new Float32Array(bins), tap: false, lane: new Float32Array(bins) };
  }
  // walk along pts, laying one slab of paint every `step`; `last` (page units long) is the lifting off at the end
  function oil(g, s, b, pts, fast, last) {
    const step = clamp(s.w / 12, 2, 4);
    for (let k = 0; k < pts.length; k++) {
      const q = pts[k];
      for (;;) {
        const d = Math.hypot(q[0] - b.x, q[1] - b.y);
        if (d < step) break;
        b.speed += (fast - b.speed) * .15;
        slab(g, s, b, b.x + (q[0] - b.x) / d * step, b.y + (q[1] - b.y) / d * step, step, 0, 0);
      }
    }
    if (last) {
      const q = pts[pts.length - 1], d = Math.hypot(q[0] - b.x, q[1] - b.y);
      if (d > .3) slab(g, s, b, q[0], q[1], d, 0, 0);
      for (let at = 0; at < last; at += step) slab(g, s, b, b.x + b.dx * step, b.y + b.dy * step, step, at + step, last);
    }
  }
  function slab(g, s, b, x, y, len, lift, last) {
    const dx = (x - b.x) / len, dy = (y - b.y) / len;
    // the brush turns smoothly, and a flat brush has no front or back: going back and forth does not flip it
    let nx = -dy, ny = dx;
    if (b.nx || b.ny) {
      if (nx * b.nx + ny * b.ny < 0) { nx = -nx; ny = -ny; }
      const k = Math.min(1, len / (b.R * .7 + 2));
      nx = b.nx + (nx - b.nx) * k; ny = b.ny + (ny - b.ny) * k;
      const m = Math.hypot(nx, ny) || 1; nx /= m; ny /= m;
    }
    const n0x = b.nx || b.ny ? b.nx : nx, n0y = b.nx || b.ny ? b.ny : ny;
    const t = g.getTransform(), S = t.a, R = b.R * (1 - (last ? .35 * lift / last : 0)) * (.82 + .18 * Math.min(1, b.far / (b.R * 1.5))) * S;
    const ax = b.x * S + t.e, ay = b.y * S + t.f, bx = x * S + t.e, by = y * S + t.f, L = len * S;
    const turn = Math.abs(n0x * ny - n0y * nx), pad = .8 + Math.min(R * turn, 6), ahead = pad + 3;
    const far1 = ahead + b.R * .9 * S, cx = bx + dx * far1, cy = by + dy * far1, rx = Math.abs(nx) * R, ry = Math.abs(ny) * R, r0x = Math.abs(n0x) * R, r0y = Math.abs(n0y) * R;
    const x0 = Math.max(0, Math.floor(Math.min(ax - r0x, bx - rx, cx - rx) - pad)), x1 = Math.min(g.canvas.width, Math.ceil(Math.max(ax + r0x, bx + rx, cx + rx) + pad));
    const y0 = Math.max(0, Math.floor(Math.min(ay - r0y, by - ry, cy - ry) - pad)), y1 = Math.min(g.canvas.height, Math.ceil(Math.max(ay + r0y, by + ry, cy + ry) + pad));
    const far = b.far;
    b.x = x; b.y = y; b.far += len; b.nx = nx; b.ny = ny; b.dx = dx; b.dy = dy;
    if (x1 <= x0 || y1 <= y0) return;
    const w = x1 - x0, h = y1 - y0, img = g.getImageData(x0, y0, w, h), d = img.data;
    const { hair, col, own, paint, cover, of, ridge, bins } = b;
    // dip into what is ahead
    const rate = len / 3;
    hair.forEach((q, i) => {
      const o = ahead + q.dip * S, px = Math.round(bx + dx * o + nx * q.u * R) - x0, py = Math.round(by + dy * o + ny * q.u * R) - y0;   // each hair a little further on than the last
      const j = (py * w + px) * 4, a = px >= 0 && py >= 0 && px < w && py < h ? d[j + 3] / 255 : 0;
      if (a > .25) {
        for (let c = 0; c < 3; c++) MIX[c] = 255 - (255 - d[j + c]) * a;    // as it looks on the white paper
        blend(col, i * 3, MIX, 0, Math.min(.6, q.pick * a * rate));
      }
      blend(col, i * 3, own, 0, Math.min(1, (a > .25 ? .025 : .05) * rate));
      if (i) blend(col, i * 3, col, i * 3 - 3, .06);         // neighbouring hairs share a little
    });
    // the colour, ridge and fullness of every lane across the brush
    const lit = nx * -.6 + ny * -.8 >= 0 ? 1 : -1;            // light from the upper left
    const dryness = clamp(far / 1700, 0, .42) + clamp(b.speed, 0, 1) * .3;
    for (let j = 0; j < bins; j++) {
      const i = of[j], q = hair[i], z = ridge[j], u = (j + .5) / bins * 2 - 1;
      const at = far / 26 + i * 7, k = at | 0, f = at - k, streak = q.run[k & 63] * (1 - f) + q.run[(k + 1) & 63] * f;
      let shine = q.tone * .55 + (streak - .5) * .24 + z * lit * .2 - z * z * z * z * .13;
      if (Math.abs(u) > .86) shine += u * lit > 0 ? .2 : -.24;      // the bead of paint squeezed out at each side
      for (let c = 0; c < 3; c++) { const v = col[i * 3 + c]; paint[j * 3 + c] = shine > 0 ? v + (255 - v) * shine : v * (1 + shine); }
      let full = 1.42 - dryness * 1.35 - Math.abs(u * u * u) * .3 + (q.fill - .5) * .5 - (.5 - streak) * .9 * (dryness + .25) - (z * z) * .12;
      if (last) full -= .4 * lift / last;
      cover[j] = full;
      b.from[j] = (q.head * (b.tap ? .4 : 1) - far) * S;       // where along this slab the hair touches down and lifts off
      b.to[j] = last ? (q.tail * last - (lift - len)) * S : 1e9;
    }
    const grain = noise().grain, rag = noise().ragged, half = bins / 2;
    for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) {
      const ex = px + x0 + .5 - ax, ey = py + y0 + .5 - ay, along = ex * dx + ey * dy;
      if (along < -pad || along > L + pad) continue;
      const q = along <= 0 ? 0 : along >= L ? 1 : along / L;
      const mx = n0x + (nx - n0x) * q, my = n0y + (ny - n0y) * q, u = ((ex - dx * L * q) * mx + (ey - dy * L * q) * my) / R;
      if (u <= -1 || u >= 1) continue;
      const n = (((py + y0) & 255) << 8) | ((px + x0) & 255);
      let lane = ((u + 1) * half + (rag[n] - .5) * 2.4) | 0; lane = lane < 0 ? 0 : lane >= bins ? bins - 1 : lane;
      const full = cover[lane];
      if (full <= 0 || along < b.from[lane] || along > b.to[lane]) continue;
      let a = (full - grain[n] * .7 - rag[n] * .3) * 3.2;       // the paper's tooth shows where the brush is dry
      if (a <= 0) continue;
      const side = (1 - Math.abs(u)) * R; if (side < 1) a = Math.min(a, side);
      const j = (py * w + px) * 4, c = lane * 3, under = d[j + 3] / 255;
      if (a >= 1 || !under) { d[j] = paint[c]; d[j + 1] = paint[c + 1]; d[j + 2] = paint[c + 2]; d[j + 3] = Math.max(d[j + 3], a >= 1 ? 255 : a * 255); continue; }
      const out = a + under * (1 - a), k = a / out;
      d[j] += (paint[c] - d[j]) * k; d[j + 1] += (paint[c + 1] - d[j + 1]) * k; d[j + 2] += (paint[c + 2] - d[j + 2]) * k; d[j + 3] = out * 255;
    }
    g.putImageData(img, x0, y0);
  }

  // one step of a wet stroke: i is the newest point, or -1 to finish it
  function wet(g, s, i) {
    const n = s.p.length;
    if (s.t === "water") {
      if (!sheet || sheet.s !== s || sheet.g !== g || i === 0) wash(g, s);
      const line = i < 0 ? (n > 1 ? tail(s.p) : [s.p[0]]) : bend(s.p, i);
      water(g, s, sides(s, line), i < 0);
      return;
    }
    let b = brushes.get(s);
    if (!b || i === 0) brushes.set(s, b = (s.m ? [0, 1] : [0]).map(k => load(s, k ? flipped(s.p) : s.p)));
    if (i === 0) return;
    const line = i < 0 ? (n > 1 ? tail(s.p) : [s.p[0]]) : bend(s.p, i);
    const dab = i < 0 && b[0].far < s.w * .5;               // a tap, or hardly more
    if (dab) b.forEach(side => { side.tap = true; side.x -= side.dx * side.R * .5; side.y -= side.dy * side.R * .5; });
    const fast = i < 1 ? 0 : clamp((Math.hypot(s.p[i][0] - s.p[i - 1][0], s.p[i][1] - s.p[i - 1][1]) - 9) / 30, 0, 1);
    b.forEach((side, k) => oil(g, s, side, k ? flipped(line) : line, i < 0 ? side.speed : fast, i < 0 ? s.w * (dab ? 1.2 : .7) : 0));
  }
  const sides = (s, line) => s.m ? [[0, line], [1, flipped(line)]] : [[0, line]];
  const isWet = s => (s.t === "water" || s.t === "oil") && !s.e;
  // painting a whole wash at once is much quicker than step by step, and comes out the same
  function washAll(g, s) {
    wash(g, s);
    const line = s.p.flatMap((_, i) => bend(s.p, i));
    if (s.p.length > 1) line.push(...tail(s.p));
    water(g, s, sides(s, line), true);
  }

  // run a drawing step once, or twice when mirrored
  function each(g, s, fn) {
    for (let k = 0; k < (s.m ? 2 : 1); k++) {
      g.save(); g.lineCap = g.lineJoin = "round";
      if (s.e) g.globalCompositeOperation = "destination-out";
      if (k) { g.translate(PAGE, 0); g.scale(-1, 1); }
      fn(); g.restore();
    }
  }
  const piece = (g, s, i) => isWet(s) ? wet(g, s, i) : each(g, s, () => (DRAW[s.t] || DRAW.pen)(g, s, i));
  function end(g, s) {                                    // the last half step of a curved stroke
    const n = s.p.length, t = s.t || "pen";
    if (isWet(s)) return wet(g, s, -1);
    if (n < 2 || !["pen", "rubber", "marker"].includes(t)) return;
    each(g, s, () => {
      if (t === "marker") g.globalCompositeOperation = "darken";
      g.lineWidth = s.w; g.strokeStyle = t === "marker" ? shade(s.c, .5) : s.c;
      const m = mid(s.p[n - 2], s.p[n - 1]); g.beginPath(); g.moveTo(m[0], m[1]); g.lineTo(s.p[n - 1][0], s.p[n - 1][1]); g.stroke();
    });
  }
  const paint = (g, s) => {
    if (s.t === "water" && !s.e) return washAll(g, s);
    s.p.forEach((_, i) => piece(g, s, i)); end(g, s);
  };

  // the other magic tools are in js/magic.js and are added here
  const add = (name, fn) => { DRAW[name] = fn; };
  return { paint, piece, end, add, STAMPS, kit: { random, shade, places, shape, normal } };
})();
