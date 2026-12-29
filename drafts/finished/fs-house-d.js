/* Small, Bigger, Huge (50%). One house, drawn once in squares and shown at 1, 2 and 3 times:
   whole, then half with the other half dotted, then only its corners. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Small, Bigger, Huge", how: "", inspired: "Learning to Draw: House" },
  draw(k) {
    const { WT, PREV, INK } = k;
    const L = (p, w, o) => k.line(p, Object.assign({ w, soft: false }, o || {}));
    // the house in units: 4 wide, 5 high; (0,0) is the middle of its floor
    const roof = [[-2, -3], [0, -5], [2, -3]];
    const eaves = [[-2, -3], [2, -3]];
    const walls = [[-1.6, -3], [-1.6, 0], [1.6, 0], [1.6, -3]];
    const chimney = [[0.8, -4.2], [0.8, -4.8], [1.4, -4.8], [1.4, -3.6]];
    const door = [[-1.1, 0], [-1.1, -1.4], ...k.earc(-0.6, -1.4, 0.5, 0.5, 180, 360, 24), [-0.1, 0]];
    const win = [[0.4, -2.2], [1.2, -2.2], [1.2, -1.4], [0.4, -1.4], [0.4, -2.2]];
    const bars = [[[0.8, -2.2], [0.8, -1.4]], [[0.4, -1.8], [1.2, -1.8]]];
    const loft = k.earc(0, -3.8, 0.4, 0.4, 0, 360, 40);
    const T = (p, x, y, u) => p.map(q => [x + q[0] * u, y + q[1] * u]);
    const shutters = [[[0.4, -2.2], [0.15, -2.2], [0.15, -1.4], [0.4, -1.4]], [[1.2, -2.2], [1.45, -2.2], [1.45, -1.4], [1.2, -1.4]]];
    const box = [[0.3, -1.4], [1.3, -1.4], [1.2, -1.15], [0.4, -1.15], [0.3, -1.4]];
    const blooms = [0.45, 0.8, 1.15].map(x => k.earc(x, -1.52, 0.11, 0.11, 0, 360, 16));
    const tiles = [-4.4, -3.8, -3.2].flatMap(y => { const w = (y + 5) - 0.25, o = []; for (let x = -w; x <= w - 0.4; x += 0.45) { if (Math.hypot(x + 0.22, y + 3.8) > 0.6 && !(x > 0.45 && x < 1.3 && y < -3.5)) o.push(k.earc(x + 0.22, y, 0.22, 0.17, 0, 180, 12)); } return o; });
    const smoke = k.smooth([[1.1, -4.9], [0.9, -5.2], [1.25, -5.45], [1.05, -5.75]], 8);
    const bush = k.smooth([[-2.25, 0], [-2.3, -0.5], [-2.0, -0.75], [-1.75, -0.55], [-1.6, -0.75], [-1.3, -0.45], [-1.35, 0]], 8);
    const path = [[[-1.0, 0], [-1.3, 0.55]], [[-0.2, 0], [0.1, 0.55]]];
    const ground = (x, y, u) => L([[x - 2.3 * u, y], [x + 2.3 * u, y]], WT.part);
    let s = "";

    // 1: finished
    const a = [135, 390, 30];
    s += ground(...a);
    [roof, eaves, walls, chimney].forEach(p => s += L(T(p, ...a), WT.edge));
    [door, win, ...bars, loft].forEach(p => s += L(T(p, ...a), WT.part));
    s += k.dot(a[0] - 0.3 * 30, a[1] - 0.8 * 30, 2.6, INK);
    [...shutters, box, ...blooms, ...tiles, smoke, bush, ...path].forEach(p => s += L(T(p, ...a), WT.fine));

    // 2: left half drawn, the right half dotted
    const b = [430, 560, 56], u = b[2];
    s += ground(...b);
    const left = [[[-2, -3], [0, -5]], [[-2, -3], [0, -3]], [[-1.6, -3], [-1.6, 0], [0, 0]], door];
    left.forEach((p, i) => s += L(T(p, ...b), i < 3 ? WT.edge : WT.part));
    s += L(T(k.earc(0, -3.8, 0.4, 0.4, 90, 270, 24), ...b), WT.part);
    s += k.dot(b[0] - 0.3 * u, b[1] - 0.8 * u, 3.4, INK);
    const rest = [[[0, -5], [2, -3], [0, -3]], [[0, 0], [1.6, 0], [1.6, -3]], chimney, win, ...bars, k.earc(0, -3.8, 0.4, 0.4, -90, 90, 24)];
    rest.forEach(p => s += k.dotted(T(p, ...b), 11, 1.9));
    s += L(T(shutters[0], ...b), WT.part) + k.dotted(T(shutters[1], ...b), 10, 1.7) + k.dotted(T(box, ...b), 10, 1.7);

    // 3: only the big shapes. The floor and one wall are drawn; the roof and the other wall are there to trace.
    const h = [590, 1005, 82];
    s += ground(...h) + L(T([[-1.6, -3], [-1.6, 0]], ...h), WT.edge);
    s += k.dotted(T([[-2, -3], [0, -5], [2, -3], [-2, -3]], ...h), 13, 2.6) + k.dotted(T([[1.6, -3], [1.6, 0]], ...h), 13, 2.6);

    // from one size to the next
    const arrow = p => {
      const c = k.smooth(p), [ex, ey] = c[c.length - 1], [px, py] = c[c.length - 3], t = Math.atan2(ey - py, ex - px);
      const barb = d => [ex - 15 * Math.cos(t + d), ey - 15 * Math.sin(t + d)];
      return L(c, WT.part) + L([barb(0.5), [ex, ey], barb(-0.5)], WT.part);
    };
    s += arrow([[225, 270], [285, 252], [335, 278]]);
    s += arrow([[575, 400], [640, 430], [662, 505]]);
    return s;
  }
};
