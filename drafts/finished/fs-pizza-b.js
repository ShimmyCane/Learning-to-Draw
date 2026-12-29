/* A Fair Share for Everyone (50%). Halves, quarters, sixths; each pizza's toppings divide exactly:
   6 among 2 (3 each), 8 among 4 (2 each), 12 among 6 (2 each). Cut, then draw each share on a plate. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "A Fair Share for Everyone", how: "", inspired: "Learning to Draw: Pattern pizza" },
  draw(k) {
    const { WT, INK, PREV, GUIDE } = k;
    const L = (p, w, o) => k.line(p, Object.assign({ w, soft: false }, o || {}));
    const at = (x, y, r, a) => [x + r * Math.cos(a * Math.PI / 180), y + r * Math.sin(a * Math.PI / 180)];
    const circle = (x, y, r, w, o) => L(k.earc(x, y, r, r, 0, 360, r > 60 ? 120 : 48), w, Object.assign({ close: true, fill: "#fff" }, o || {}));
    // toppings of one slice: [fraction of the radius, degrees from the middle of the slice]
    const SHARE = { 2: [[0.55, -50], [0.55, 0], [0.55, 50]], 4: [[0.4, 0], [0.68, 0]], 6: [[0.42, 0], [0.7, 0]] };
    const pie = (x, y, r, n, cut) => {
      let s = circle(x, y, r, WT.edge) + circle(x, y, r - 15, WT.part);
      const mid = i => -90 + (i + 0.5) * 360 / n;
      for (let i = 0; i < n; i++) SHARE[n].forEach(([f, d]) => { const [px, py] = at(x, y, f * r, mid(i) + d); s += circle(px, py, r * 0.085 + 2, WT.part); });
      for (let i = 0; i < n; i++) {
        const a = -90 + i * 360 / n;
        if (cut) s += L([[x, y], at(x, y, r - 15, a)], WT.bold);
        else s += k.dot(...at(x, y, r - 7.5, a), 3.2, PREV);
      }
      if (!cut) s += k.dot(x, y, 3.2, PREV);
      return s;
    };
    // one share lying on a plate
    const share = (x, y, R, n, dotted) => {
      const half = 180 / n, ay = n === 2 ? y - R * 0.45 : y - R * 0.5;
      const rim = k.earc(x, ay, R, R, 90 - half, 90 + half, 30);
      const shape = n === 2 ? rim.concat([rim[0]]) : [[x, ay], ...rim, [x, ay]];
      let s = dotted ? k.dotted(shape, 9, 1.5) : L(shape, WT.bold);
      SHARE[n].forEach(([f, d]) => { const [px, py] = at(x, ay, f * R, 90 + d); s += circle(px, py, 7, WT.part, dotted ? { c: PREV, fill: "none" } : {}); });
      return s;
    };
    const plate = (x, y, r) => circle(x, y, r, WT.part) + L(k.earc(x, y, r - 7, r - 7, 0, 360, 56), WT.fine, { c: PREV, close: true });
    // six different guests
    const eye = (x, y) => k.dot(x, y, 3.4, INK);
    const face = (x, y, t) => {
      const C = (p, w) => k.line(p.map(q => [x + q[0], y + q[1]]), { w: w || WT.bold });
      let s = "";
      if (t === 0) s += C([[-25, -10], [-27, -36], [-9, -26]]) + C([[25, -10], [27, -36], [9, -26]]);                 // cat
      if (t === 1) s += circle(x - 21, y - 23, 11, WT.bold) + circle(x + 21, y - 23, 11, WT.bold);                     // bear
      if (t === 2) s += [-1, 1].map(g => C([[g * 6, -26], [g * 8, -42], [g * 15, -50], [g * 21, -40], [g * 17, -21]])).join(""); // rabbit
      if (t === 3) s += circle(x - 27, y - 18, 16, WT.bold) + circle(x + 27, y - 18, 16, WT.bold);                     // mouse
      if (t === 4) s += [-1, 1].map(g => k.line(k.ribbon([[x + g * 17, y - 25], [x + g * 31, y - 20], [x + g * 36, y - 2], [x + g * 34, y + 17]], [5, 9, 12, 7]), { w: WT.bold, close: true, fill: "#fff" })).join("");   // dog
      s += t === 5 ? L(k.earc(x, y + 3, 34, 25, 0, 360, 48), WT.bold, { close: true, fill: "#fff" }) : circle(x, y, 30, WT.bold);        // frog is wide
      if (t === 5) s += circle(x - 16, y - 21, 12, WT.bold) + circle(x + 16, y - 21, 12, WT.bold) + eye(x - 16, y - 21) + eye(x + 16, y - 21) + C([[-18, 5], [-8, 13], [8, 13], [18, 5]], WT.part);
      else {
        s += eye(x - 11, y - 6) + eye(x + 11, y - 6) + C([[-10, 11], [-4, 16], [0, 11], [4, 16], [10, 11]], WT.part);
        s += k.line(k.earc(x, y + 4, 4.5, 3.2, 0, 360, 16), { w: WT.part, close: true, soft: false });
      }
      if (t === 0) s += [-1, 1].map(g => C([[g * 15, 5], [g * 38, 2]], WT.small) + C([[g * 15, 10], [g * 37, 13]], WT.small)).join("");
      return s;
    };
    let s = "";
    // halves
    s += pie(170, 300, 100, 2, true);
    [405, 545].forEach((x, i) => { s += face(x, 253, i) + plate(x, 352, 52); });
    s += share(405, 352, 42, 2, false);
    // quarters
    s += pie(170, 535, 112, 4, false);
    [358, 476, 594, 712].forEach((x, i) => { s += face(x, 490, i + 2) + plate(x, 591, 52); });
    s += share(358, 591, 62, 4, true);
    // sixths
    s += pie(225, 845, 165, 6, false);
    [470, 590, 710].forEach((x, i) => { s += face(x, 722, i) + plate(x, 800, 46) + face(x, 894, i + 3) + plate(x, 972, 46); });
    return s;
  }
};
