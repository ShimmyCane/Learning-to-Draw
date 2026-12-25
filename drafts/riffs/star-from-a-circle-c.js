// Star Castle From Above (rough sketch, riff).
module.exports = {
  rc: { cat: "K", type: 92, level: 3, title: "Star Castle From Above", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    // a star fort seen from a bird's eye: half the wall is built
    const cx = 425, cy = 610;
    const at = (i, R) => { const a = (-90 + i * 36) * Math.PI / 180; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; };
    // moat
    s += k.line(k.circ(cx, cy, 370, 100), { w: WT.small, c: k.GUIDE, soft: false });
    const out = [], inn = [];
    for (let i = 0; i < 10; i++) { out.push(at(i, i % 2 ? 205 : 340)); inn.push(at(i, i % 2 ? 165 : 275)); }
    s += k.line(out, { w: WT.small, c: k.GUIDE, dash: "8 10", soft: false, close: true });
    // built part
    const built = [7, 8, 9, 0, 1, 2, 3];
    s += L(built.map(i => out[i % 10]), WT.edge, hard);
    s += L(built.map(i => inn[i % 10]), WT.bold, hard);
    // round towers on the built points, seen from the top
    for (const i of [8, 0, 2]) { const [x, y] = at(i, 320); s += S(k.circ(x, y, 42), WT.edge) + S(k.circ(x, y, 24), WT.part) + k.dot(x, y, 5, k.INK); }
    for (const i of [4, 6]) { const [x, y] = at(i, 320); s += k.line(k.circ(x, y, 42), { w: WT.small, c: k.GUIDE, soft: false }); }
    // the heart gear in the courtyard
    s += S(k.gearPts(cx, cy, 36, 10), WT.bold, hard) + S(k.circ(cx, cy, 12));
    return s;
  }
};
