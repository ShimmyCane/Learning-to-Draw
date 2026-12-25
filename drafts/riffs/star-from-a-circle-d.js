// Gear Duel (rough sketch, riff).
module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "Gear Duel", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    // two-player game: take turns joining pegs on a giant gear; a closed triangle is yours
    const cx = 425, cy = 552;
    s += S(k.gearPts(cx, cy, 284, 22), WT.edge, hard);
    s += S(k.circ(cx, cy, 242), WT.bold);
    const p = [];
    for (let i = 0; i < 10; i++) { const a = (-90 + i * 36) * Math.PI / 180; p.push([cx + 200 * Math.cos(a), cy + 200 * Math.sin(a)]); }
    // an example triangle, won and marked
    const t = [p[0], p[2], p[9]];
    s += L(t, WT.bold, { soft: false, close: true });
    const m = [(t[0][0] + t[1][0] + t[2][0]) / 3, (t[0][1] + t[1][1] + t[2][1]) / 3];
    s += S(k.starPts(m[0], m[1], 30, 13), WT.part, hard);
    for (const [x, y] of p) s += S(k.circ(x, y, 15), WT.bold) + k.dot(x, y, 6, k.INK);
    // each player's shield collects marks
    const shield = x => S([[x - 130, 920], [x + 130, 920], [x + 120, 975], [x, 1018], [x - 120, 975]], WT.edge, hard);
    s += shield(215) + shield(635);
    s += S(k.starPts(130, 955, 24, 11), WT.part, hard) + S(k.circ(550, 955, 22), WT.bold);
    return s;
  }
};
