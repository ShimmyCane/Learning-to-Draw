module.exports = {
  rc: { cat: "K", type: 204, level: 2, title: "Round the Pole", how: "Four in a row", inspired: "Felix Continents" },
  draw(k) {
    const { line, solid, dot, dotted, circ, earc, ribbon, smooth, WT, INK } = k;
    let s = "";

    // our own animals, feet at 0,0 and growing upward; put(angle) stands one on the ball
    let T = p => p;
    const S = (pts, w) => solid(pts.map(T), { w: w || WT.edge });
    const L = (pts, w) => line(pts.map(T), { w: w || WT.part });
    const D = (x, y, r) => { const p = T([x, y]); return dot(p[0], p[1], r, INK); };
    const O = (cx, cy, rx, ry, w) => S(earc(cx, cy, rx, ry, 0, 360, 36), w);
    const lion = () => {
      let o = L([[34, -22], [66, -30], [70, -62], [60, -76]], WT.bold) + O(64, -84, 9, 12, WT.bold);
      o += S([[-34, 0], [-42, -42], [-24, -74], [24, -74], [44, -40], [36, 0]]);
      o += O(-22, -5, 17, 9, WT.bold) + O(16, -5, 17, 9, WT.bold);
      const mane = []; for (let i = 0; i <= 36; i++) { const a = i * Math.PI / 18, r = i % 2 ? 46 : 58; mane.push([-4 + r * Math.cos(a), -100 + r * Math.sin(a)]); }
      o += S(mane) + O(-4, -98, 32, 34) + D(-16, -106, 4.5) + D(8, -106, 4.5);
      o += S([[-12, -92], [4, -92], [-4, -83]], WT.part) + L([[-16, -74], [-4, -79], [-4, -83]]) + L([[-4, -79], [8, -74]]);
      return o; };
    const penguin = () => {
      let o = S([[-20, -8], [-40, -40], [-36, -92], [-20, -124], [2, -134], [24, -122], [38, -90], [42, -40], [22, -8], [0, -4], [-20, -8]]);
      o += L([[-18, -14], [-26, -48], [-20, -84], [-2, -96], [6, -96], [24, -82], [28, -46], [18, -14]]);
      o += S([[-36, -82], [-58, -52], [-56, -34], [-38, -52]], WT.bold) + S([[38, -82], [60, -52], [58, -34], [40, -52]], WT.bold);
      o += D(-10, -112, 4.5) + D(12, -112, 4.5) + S([[-8, -104], [10, -104], [1, -90]], WT.part);
      o += O(-16, -4, 15, 6, WT.bold) + O(18, -4, 15, 6, WT.bold);
      return o; };
    const fox = () => {
      let o = S([[14, -12], [50, -18], [74, -50], [72, -96], [56, -76], [34, -56], [18, -40]]) + L([[50, -74], [62, -68], [72, -78]]);
      o += S([[-26, 0], [-30, -38], [-12, -68], [14, -66], [30, -34], [24, 0]]) + L([[-12, -2], [-10, -34]]) + L([[8, -2], [6, -34]]);
      o += S([[-44, -96], [-42, -148], [-16, -122], [10, -124], [34, -150], [38, -98], [16, -70], [-4, -60], [-22, -70]]);
      o += L([[-44, -96], [-16, -84], [-4, -64], [8, -84], [38, -98]]) + D(-20, -102, 4.5) + D(14, -102, 4.5) + D(-4, -64, 6);
      return o; };
    const kangaroo = () => {
      let o = S([[6, -26], [44, -16], [84, -4], [44, -2], [4, -6]], WT.bold);
      o += S([[-14, -10], [-28, -48], [-22, -86], [-6, -110], [12, -100], [28, -62], [34, -28], [18, -8]]);
      o += O(12, -32, 22, 26, WT.bold) + S([[18, -10], [-30, -10], [-36, 0], [16, 0]], WT.bold);
      o += S([[-20, -150], [-22, -184], [-8, -156]], WT.bold) + S([[-2, -152], [10, -184], [10, -144]], WT.bold);
      o += S([[-8, -106], [-28, -116], [-52, -122], [-50, -138], [-24, -152], [4, -150], [14, -132], [8, -102]]);
      o += D(-16, -136, 4) + D(-49, -129, 4) + L([[-24, -82], [-42, -66], [-36, -56]], WT.bold) + L([[-22, -50], [-6, -40], [6, -52]]);
      return o; };

    const C = [425, 650], R = [78, 148, 218, 288];
    const at = (i, r) => [C[0] + r * Math.cos((i * 36 - 90) * Math.PI / 180), C[1] + r * Math.sin((i * 36 - 90) * Math.PI / 180)];
    R.forEach(r => { s += line(circ(C[0], C[1], r), { w: WT.part, close: true }); });
    for (let i = 0; i < 10; i++) s += line([at(i, R[0]), at(i, R[3])], { w: WT.part, soft: false });
    for (let i = 0; i < 10; i++) R.forEach(r => { s += solid(circ(...at(i, r), r > 100 ? 17 : 14, 30), { w: WT.small }); });
    // the pole: an ice star
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; s += line([C, [C[0] + 40 * Math.cos(a), C[1] + 40 * Math.sin(a)]], { w: WT.bold, soft: false }); }
    // the players' marks to copy into the rings
    T = p => [112 + p[0] * 0.8, 318 + p[1] * 0.8]; s += penguin();
    T = p => [730 + p[0] * 0.8, 318 + p[1] * 0.8]; s += fox();
    return s;
  }
};
