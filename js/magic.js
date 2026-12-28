/* The twenty magic tools, shown one at a time in the Magic panel. Each has up to four kinds.
   A magic stroke is plain data like any other (see js/brushes.js): t names the tool, v the kind, cols the colours.
   Everything random comes from the stroke's seed, so a drawing repaints the same. */
(function () {
  "use strict";
  const { random, shade, places, shape, normal } = BRUSHES.kit;
  const TAU = Math.PI * 2;

  // the direction of travel at point i
  const heading = (s, i) => (i ? Math.atan2(s.p[i][1] - s.p[i - 1][1], s.p[i][0] - s.p[i - 1][0]) : 0);
  // walk the stroke: fn(x, y, n, rnd, angle) at evenly spaced places
  const walk = (s, i, step, fn) => { const a = heading(s, i); places(s, i, step, (x, y, n) => fn(x, y, n, random(s.s * 131 + n), a)); };
  const pick = (s, rnd) => s.cols[Math.floor(rnd() * s.cols.length)];
  const dot = (g, x, y, r) => { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
  const line = (g, ...p) => { g.beginPath(); p.forEach(([x, y], i) => g[i ? "lineTo" : "moveTo"](x, y)); g.stroke(); };
  const at = (x, y, a, d) => [x + Math.cos(a) * d, y + Math.sin(a) * d];
  const turned = (g, x, y, a, fn) => { g.save(); g.translate(x, y); g.rotate(a); fn(); g.restore(); };
  // the newest segment, moved sideways
  const offset = (s, i, off) => {
    const a = s.p[Math.max(0, i - 1)], b = s.p[i], n = i ? normal(a, b) : [0, 1];
    return [[a[0] + n[0] * off, a[1] + n[1] * off], [b[0] + n[0] * off + (i ? 0 : .1), b[1] + n[1] * off]];
  };

  const DRAW = {
    // spread like butter on toast: a flat blade held at a slant
    knife(g, s, i) {
      const a = s.p[Math.max(0, i - 1)], b = s.p[i], w = s.w, c = Math.cos(-.9) * w / 2, d = Math.sin(-.9) * w / 2, rnd = random(s.s), teeth = s.v === "comb";
      const slats = teeth ? 9 : s.v === "flat" ? 4 : 14;
      for (let k = 0; k < slats; k++) {
        const t = k / (slats - 1) * 2 - 1, u = (k + 1) / (slats - 1) * 2 - 1, tone = shade(s.c, (rnd() - .4) * (s.v === "butter" ? .8 : s.v === "flat" ? .08 : .35));
        if (teeth && k % 2) continue;
        g.fillStyle = tone; g.beginPath();
        g.moveTo(a[0] + c * t, a[1] + d * t); g.lineTo(a[0] + c * u, a[1] + d * u); g.lineTo(b[0] + c * u + 1, b[1] + d * u); g.lineTo(b[0] + c * t + 1, b[1] + d * t);
        g.closePath(); g.fill();
      }
      g.strokeStyle = shade(s.c, .6); g.lineWidth = 1.6; line(g, [a[0] + c, a[1] + d], [b[0] + c, b[1] + d]);
      if (s.v === "butter") walk(s, i, 9, (x, y, n, r) => {      // little curls of butter left at the edges
        const side = r() < .5 ? -1 : 1; g.fillStyle = shade(s.c, r() * .5); dot(g, x + c * side * (.9 + r() * .3), y + d * side * (.9 + r() * .3), 1.5 + r() * w * .09);
      });
    },
    sprinkles(g, s, i) {
      walk(s, i, s.w / 3, (x, y, n, rnd) => {
        for (let k = 0; k < 2; k++) {
          const px = x + (rnd() - .5) * s.w * 1.3, py = y + (rnd() - .5) * s.w * 1.3, a = rnd() * TAU;
          g.fillStyle = g.strokeStyle = pick(s, rnd);
          if (s.v === "sugar") dot(g, px, py, 2 + rnd() * 3);
          else if (s.v === "confetti") turned(g, px, py, a, () => g.fillRect(-5, -3, 10, 6));
          else { g.lineWidth = 4.5; line(g, at(px, py, a, -6), at(px, py, a, 6)); }
        }
      });
    },
    // drops fanning out from the hose
    sprinkler(g, s, i) {
      walk(s, i, s.w * .8, (x, y, n, rnd, a) => {
        const sides = s.v === "both" ? [-1, 1] : s.v === "fountain" ? [0] : [n % 2 ? 1 : -1];
        sides.forEach(side => {
          const aim = side ? a + side * Math.PI / 2 : -Math.PI / 2;
          g.fillStyle = s.c;
          for (let j = -2; j <= 2; j++) for (let k = 1; k <= 4; k++) {
            const [px, py] = at(x, y, aim + j * .28, k * s.w * .45);
            g.globalAlpha = 1 - k * .18; dot(g, px, py + (s.v === "fountain" ? k * k * s.w * .06 : 0), 5 - k * .8 + rnd());
          }
        });
      });
    },
    // paint flicked off the bristles
    flick(g, s, i) {
      walk(s, i, s.w * .7, (x, y, n, rnd, a) => {
        g.fillStyle = g.strokeStyle = s.v === "many" ? pick(s, rnd) : s.c;
        const drops = s.v === "blobs" ? 4 : 11;
        for (let k = 0; k < drops; k++) {
          const aim = a + Math.PI / 2 + (rnd() - .5) * 1.5 + (rnd() < .3 ? Math.PI : 0), far = rnd() * rnd() * s.w * 2.4, r = (s.v === "blobs" ? 3 + rnd() * s.w / 5 : 1 + rnd() * s.w / 10);
          const [px, py] = at(x, y, aim, far);
          dot(g, px, py, r);
          if (far > s.w * .5) { g.lineWidth = r * .7; line(g, at(px, py, aim, -r * 3.5), [px, py]); }
        }
      });
    },
    bubbles(g, s, i) {
      walk(s, i, s.w * .9, (x, y, n, rnd) => {
        const r = s.w * (.25 + rnd() * .55), px = x + (rnd() - .5) * s.w, py = y + (rnd() - .5) * s.w, c = s.v === "one" ? s.c : pick(s, rnd);
        g.strokeStyle = c; g.fillStyle = c; g.lineWidth = 2.5;
        g.globalAlpha = s.v === "solid" ? .55 : .14; dot(g, px, py, r); g.globalAlpha = 1;
        g.beginPath(); g.arc(px, py, r, 0, TAU); g.stroke();
        g.strokeStyle = "#fff"; g.lineWidth = r * .14 + 1; g.beginPath(); g.arc(px, py, r * .68, Math.PI * 1.05, Math.PI * 1.45); g.stroke();
      });
    },
    garden(g, s, i) {
      walk(s, i, s.v === "grass" ? s.w * .35 : s.w * .75, (x, y, n, rnd, a) => {
        const green = () => shade(s.c, (rnd() - .5) * .45);
        if (s.v === "grass") {
          for (let k = 0; k < 4; k++) {
            const h = s.w * (.7 + rnd()), lean = (rnd() - .5) * s.w, bx = x + (rnd() - .5) * s.w * .5;
            g.strokeStyle = green(); g.lineWidth = 2.5; g.beginPath(); g.moveTo(bx, y); g.quadraticCurveTo(bx + lean * .2, y - h * .6, bx + lean, y - h); g.stroke();
          }
          return;
        }
        if (s.v === "flowers") { g.fillStyle = pick(s, rnd); shape(g, "flower", x + (rnd() - .5) * s.w, y + (rnd() - .5) * s.w, s.w * (.3 + rnd() * .25)); return; }
        const side = n % 2 ? 1 : -1, l = s.w * (.7 + rnd() * .4);
        turned(g, x, y, a + side * (s.v === "fern" ? 1.25 : .8), () => {
          g.fillStyle = g.strokeStyle = green();
          if (s.v === "fern") { g.lineWidth = 3; line(g, [0, 0], [l, 0]); for (let k = 1; k < 5; k++) { line(g, [l * k / 5, 0], [l * k / 5 + 6, -7 + k]); line(g, [l * k / 5, 0], [l * k / 5 + 6, 7 - k]); } }
          else { g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(l * .5, -l * .42, l, 0); g.quadraticCurveTo(l * .5, l * .42, 0, 0); g.fill(); g.strokeStyle = "#ffffffaa"; g.lineWidth = 1.5; line(g, [3, 0], [l * .8, 0]); }
        });
      });
    },
    fur(g, s, i) {
      walk(s, i, 4, (x, y, n, rnd, a) => {
        for (let k = 0; k < 7; k++) {
          const px = x + (rnd() - .5) * s.w, py = y + (rnd() - .5) * s.w;
          const aim = s.v === "puff" ? Math.atan2(py - y, px - x) : s.v === "curly" ? rnd() * TAU : a + Math.PI + (rnd() - .5) * .7;
          g.strokeStyle = shade(s.c, (rnd() - .5) * .5); g.lineWidth = 1.6; g.beginPath(); g.moveTo(px, py);
          if (s.v === "curly") g.arc(px, py, 3 + rnd() * 4, aim, aim + 4.4); else g.quadraticCurveTo(...at(px, py, aim + .5, s.w * .2), ...at(px, py, aim, s.w * .4));
          g.stroke();
        }
      });
    },
    // chalk and crayon: a grainy mark with the paper showing through
    chalk(g, s, i) {
      const step = 2.5, wide = s.v === "side" ? s.w * 1.7 : s.w;
      walk(s, i, step, (x, y, n, rnd, a) => {
        const grains = Math.round(wide * (s.v === "crayon" ? 1.3 : .4));
        g.fillStyle = s.c;
        for (let k = 0; k < grains; k++) {
          const [px, py] = at(x, y, a + Math.PI / 2, (rnd() - .5) * wide);
          g.globalAlpha = .25 + rnd() * .6; const r = .8 + rnd() * (s.v === "crayon" ? 1.6 : 2.2); g.fillRect(px + rnd() * 3, py + rnd() * 3, r, r);
        }
      });
    },
    glow(g, s, i) {
      const c = s.v === "many" ? s.cols[Math.floor(i / 6) % s.cols.length] : s.c;
      const seg = offset(s, i, 0);
      [[s.w * 1.5, .07], [s.w, .14], [s.w * .6, .4], [s.w * .32, 1]].forEach(([w, a]) => { g.globalAlpha = a; g.strokeStyle = c; g.lineWidth = w; line(g, ...seg); });
      g.globalAlpha = 1; g.strokeStyle = "#fff"; g.lineWidth = Math.max(1.5, s.w * .1); line(g, ...seg);
    },
    // a slanted nib: thick one way, thin the other
    nib(g, s, i) {
      const a = s.p[Math.max(0, i - 1)], b = s.p[i];
      const blade = (ang, len, colour, shift) => {
        const c = Math.cos(ang) * len / 2, d = Math.sin(ang) * len / 2;
        g.fillStyle = g.strokeStyle = colour; g.lineWidth = 1.6; g.beginPath();
        g.moveTo(a[0] - c + shift, a[1] - d); g.lineTo(a[0] + c + shift, a[1] + d); g.lineTo(b[0] + c + shift, b[1] + d + .2); g.lineTo(b[0] - c + shift, b[1] - d + .2);
        g.closePath(); g.fill(); g.stroke();
      };
      if (s.v === "twin") { blade(-.8, s.w * .35, s.c, -s.w * .35); blade(-.8, s.w * .35, s.c, s.w * .35); }
      else if (s.v === "upright") blade(Math.PI / 2, s.w * 1.2, s.c, 0);
      else blade(-.8, s.w * 1.3, s.c, 0);
    },
    tracks(g, s, i) {
      walk(s, i, s.w * 2, (x, y, n, rnd, a) => {
        const side = n % 2 ? 1 : -1, r = s.w * .5, [px, py] = at(x, y, a + Math.PI / 2, side * s.w * .55);
        turned(g, px, py, a, () => {
          g.fillStyle = g.strokeStyle = s.c;
          if (s.v === "bird") { g.lineWidth = r * .22; line(g, [-r, 0], [r * .9, 0]); line(g, [-r * .1, 0], [r * .7, -r * .7]); line(g, [-r * .1, 0], [r * .7, r * .7]); return; }
          g.beginPath();
          if (s.v === "feet") {
            g.ellipse(-r * .2, 0, r * .8, r * .46, 0, 0, TAU); g.fill();
            for (let k = 0; k < 5; k++) dot(g, r * (.85 - Math.abs(k - 1) * .07), (k - 2) * r * .26 * side, r * (.17 - k * .016));
          } else {
            const big = s.v === "dino";
            g.ellipse(-r * .3, 0, r * .45, r * .55, 0, 0, TAU); g.fill();
            (big ? [-.75, 0, .75] : [-1, -.35, .35, 1]).forEach(t => {
              const [tx, ty] = at(-r * .3, 0, t * .85, r * .95);
              if (big) { g.beginPath(); g.moveTo(...at(tx, ty, t, r * .55)); g.lineTo(...at(tx, ty, t + 2.2, r * .25)); g.lineTo(...at(tx, ty, t - 2.2, r * .25)); g.fill(); }
              else dot(g, tx, ty, r * .2);
            });
          }
        });
      });
    },
    stitches(g, s, i) {
      if (!i && s.v !== "button") return;
      walk(s, i, s.v === "zip" ? 9 : s.w * .9, (x, y, n, rnd, a) => {
        const h = s.w * .4;
        turned(g, x, y, a, () => {
          g.strokeStyle = s.c; g.fillStyle = s.c; g.lineWidth = Math.max(3, s.w * .14);
          if (s.v === "cross") { line(g, [-h * .7, -h * .7], [h * .7, h * .7]); line(g, [-h * .7, h * .7], [h * .7, -h * .7]); }
          else if (s.v === "zip") { g.fillRect(-3, n % 2 ? -h : 0, 6, h); g.fillRect(-5, -h - 4, 10, 4); g.fillRect(-5, h, 10, 4); }
          else if (s.v === "button") { dot(g, 0, 0, h * .8); g.fillStyle = "#fff"; [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([u, v]) => dot(g, u * h * .24, v * h * .24, h * .13)); }
          else line(g, [-h * .7, 0], [h * .7, 0]);
        });
      });
    },
    // roads, rails and rope, laid a slice at a time
    road(g, s, i) {
      if (!i) return;                                            // no direction yet
      const w = s.w * 1.4;
      if (s.v === "rope") {
        walk(s, i, w * .22, (x, y, n, rnd, a) => turned(g, x, y, a + .75, () => {
          g.fillStyle = s.c; g.strokeStyle = shade(s.c, -.4); g.lineWidth = 1.8; g.beginPath(); g.ellipse(0, 0, w * .32, w * .14, 0, 0, TAU); g.fill(); g.stroke();
        }));
        return;
      }
      const rails = s.v === "rails";
      walk(s, i, 4, (x, y, n, rnd, a) => turned(g, x, y, a, () => {
        if (rails) {
          if (n % 6 === 0) { g.fillStyle = shade(s.c, -.3); g.fillRect(-4, -w * .55, 8, w * 1.1); }
          g.fillStyle = "#555"; g.fillRect(-3, -w * .34, 6, 5); g.fillRect(-3, w * .34 - 5, 6, 5);
          return;
        }
        const river = s.v === "river";
        g.fillStyle = river ? "#8fd3f4" : "#8a8f96"; g.fillRect(-3, -w / 2, 6, w);
        g.fillStyle = river ? s.c : "#444"; g.fillRect(-3, -w / 2, 6, 4); g.fillRect(-3, w / 2 - 4, 6, 4);
        g.fillStyle = river ? "#fff" : s.c;
        if (river ? n % 9 < 3 : n % 8 < 4) g.fillRect(-3, river ? (n % 18 < 9 ? -w * .18 : w * .18) : -2.5, 6, river ? 3 : 5);
      }));
    },
    loops(g, s, i) {
      const tight = s.v === "coil" ? 3 : 1.6;
      walk(s, i, 3, (x, y, n, rnd, a) => {
        const where = (k, x, y) => {
          const turn = k * 3 / s.w * tight;
          if (s.v === "wave") return at(x, y, a + Math.PI / 2, Math.sin(turn * 2) * s.w * .5);
          if (s.v === "zigzag") return at(x, y, a + Math.PI / 2, (Math.asin(Math.sin(turn * 2.5)) / 1.571) * s.w * .5);
          return [x + Math.cos(turn * 2.4) * s.w * .55, y + Math.sin(turn * 2.4) * s.w * .55];
        };
        g.strokeStyle = s.c; g.lineWidth = Math.max(3, s.w * .2);
        line(g, where(n - 1, ...at(x, y, a, -3)), where(n, x, y));
      });
    },
    fireworks(g, s, i) {
      walk(s, i, s.w * 4, (x, y, n, rnd) => {
        const c = pick(s, rnd), c2 = pick(s, rnd), rays = 10 + Math.floor(rnd() * 8), R = s.w * (1.2 + rnd() * .9);
        for (let k = 0; k < rays; k++) {
          const a = k / rays * TAU + rnd() * .2;
          g.strokeStyle = g.fillStyle = k % 2 ? c2 : c; g.lineWidth = 3;
          if (s.v === "willow") { g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(...at(x, y - R * .4, a, R), ...at(x, y + R * .7, a, R)); g.stroke(); continue; }
          line(g, at(x, y, a, R * .3), at(x, y, a, R * (s.v === "burst" ? 1 : .75)));
          if (s.v === "stars") shape(g, "star", ...at(x, y, a, R), 7); else dot(g, ...at(x, y, a, R * 1.15), 3.5);
        }
      });
    },
    weather(g, s, i) {
      walk(s, i, s.w * .9, (x, y, n, rnd) => {
        for (let k = 0; k < 2; k++) {
          const px = x + (rnd() - .5) * s.w * 2, py = y + (rnd() - .5) * s.w * 2, r = s.w * (.15 + rnd() * .2);
          g.strokeStyle = g.fillStyle = s.c; g.lineWidth = 2.4;
          if (s.v === "rain") { g.beginPath(); g.moveTo(px, py - r * 2); g.quadraticCurveTo(px + r * 1.4, py + r * .9, px, py + r); g.quadraticCurveTo(px - r * 1.4, py + r * .9, px, py - r * 2); g.fill(); }
          else if (s.v === "cloud") { g.globalAlpha = .7; [[-r, 0, r], [r, 0, r], [0, -r * .7, r * 1.2]].forEach(([u, v, q]) => dot(g, px + u, py + v, q)); g.globalAlpha = 1; }
          else if (s.v === "moons") { g.beginPath(); g.arc(px, py, r * 1.4, -1.2, 1.9); g.arc(px - r * .65, py - r * .25, r * 1.15, 1.7, -.9, true); g.fill(); }
          else for (let j = 0; j < 6; j++) { const a = j * Math.PI / 3, t = at(px, py, a, r * 1.5); line(g, [px, py], t); line(g, at(...at(px, py, a, r * .9), a + .8, r * .5), at(px, py, a, r * .9), at(...at(px, py, a, r * .9), a - .8, r * .5)); }
        }
      });
    }
  };
  Object.entries(DRAW).forEach(([name, fn]) => BRUSHES.add(name, fn));

  // ---------- the twenty cards, in order. w: width for the four sizes. kinds: [value, button picture, name] ----------
  const S = [16, 26, 40, 60];
  window.MAGIC = [
    { id: "stamp", name: "Stamps", tip: "Tap to drop one, drag for a row", w: S, kinds: BRUSHES.STAMPS.map(([k, icon]) => [k, icon, k]) },
    { id: "mirror", name: "Mirror", tip: "Draw one side, the other follows. Tap the picture to switch it on or off." },
    { id: "knife", name: "Butter knife", tip: "Spread paint like butter on toast", w: [22, 36, 54, 80], kinds: [["butter", "🧈", "butter"], ["flat", "🔪", "flat"], ["comb", "🍴", "comb"]] },
    { id: "sprinkles", name: "Sprinkles", tip: "Shake sprinkles on the cake", w: [18, 30, 46, 68], kinds: [["rods", "🧁", "sprinkles"], ["confetti", "🎊", "confetti"], ["sugar", "🍬", "sugar dots"]] },
    { id: "sprinkler", name: "Sprinkler", tip: "Water sprays out as you walk the hose", w: [12, 18, 28, 40], kinds: [["side", "↔️", "side to side"], ["both", "💦", "both sides"], ["fountain", "⛲", "fountain"]] },
    { id: "flick", name: "Flick brush", tip: "Flick the bristles and splatter", w: [14, 24, 38, 56], kinds: [["one", "💧", "one colour"], ["many", "🌈", "many colours"], ["blobs", "🫠", "big blobs"]] },
    { id: "bubbles", name: "Bubbles", tip: "Blow a trail of bubbles", w: [16, 28, 42, 62], kinds: [["clear", "🫧", "clear"], ["solid", "🔵", "filled"], ["one", "⚪", "one colour"]] },
    { id: "garden", name: "Garden", tip: "Grow things along the line", w: [18, 30, 46, 66], kinds: [["grass", "🌾", "grass"], ["leaves", "🍃", "leaves"], ["fern", "🌿", "fern"], ["flowers", "🌼", "flowers"]] },
    { id: "fur", name: "Fur", tip: "Make something fuzzy", w: [20, 34, 52, 76], kinds: [["sleek", "🐈", "sleek"], ["puff", "🐥", "puffy"], ["curly", "🐑", "curly"]] },
    { id: "chalk", name: "Chalk", tip: "Grainy, like on the pavement", w: [14, 24, 38, 56], kinds: [["chalk", "🩹", "chalk"], ["crayon", "🖍️", "crayon"], ["side", "▭", "on its side"]] },
    { id: "glow", name: "Glow stick", tip: "A line that shines", w: [12, 20, 30, 44], kinds: [["one", "💡", "one colour"], ["many", "🎆", "changing colours"]] },
    { id: "nib", name: "Fancy pen", tip: "Thick one way, thin the other", w: [10, 18, 28, 42], kinds: [["slant", "✒️", "slanted"], ["upright", "🖋️", "upright"], ["twin", "🥢", "twin"]] },
    { id: "tracks", name: "Footprints", tip: "Who walked across your page?", w: [18, 26, 36, 50], kinds: [["paw", "🐾", "paws"], ["bird", "🐦", "bird"], ["feet", "🦶", "feet"], ["dino", "🦖", "dinosaur"]] },
    { id: "stitches", name: "Sewing", tip: "Stitch your picture together", w: [16, 24, 36, 52], kinds: [["run", "🧵", "stitches"], ["cross", "❌", "crosses"], ["zip", "🤐", "zip"], ["button", "🔘", "buttons"]] },
    { id: "road", name: "Roads", tip: "Lay a road for the cars", w: [18, 28, 42, 60], kinds: [["road", "🚗", "road"], ["rails", "🚂", "railway"], ["river", "🛶", "river"], ["rope", "🪢", "rope"]] },
    { id: "loops", name: "Loop-the-loop", tip: "Your line does tricks", w: [14, 22, 34, 50], kinds: [["loop", "➰", "loops"], ["coil", "🌀", "coils"], ["wave", "🌊", "waves"], ["zigzag", "⚡", "zigzags"]] },
    { id: "fireworks", name: "Fireworks", tip: "Tap the sky for a bang", w: [14, 22, 34, 48], kinds: [["burst", "🎇", "burst"], ["ring", "⭕", "ring"], ["willow", "🌴", "willow"], ["stars", "✨", "stars"]] },
    { id: "weather", name: "Weather", tip: "Make it snow, rain or night", w: [16, 26, 40, 58], kinds: [["snow", "❄️", "snow"], ["rain", "☔", "rain"], ["cloud", "☁️", "clouds"], ["moons", "🌙", "moons"]] },
    { id: "sparkle", name: "Sparkle", tip: "A trail of little stars", w: [20, 34, 52, 76] },
    { id: "rainbow", name: "Rainbow", tip: "Your colours in one stroke", w: [24, 42, 64, 96] }
  ];
})();
