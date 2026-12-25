module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "Armour for a Snail", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const hard = { soft: false };
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const R = (x, y, X, Y, wt = WT.part) => S([[x, y], [X, y], [X, Y], [x, Y]], wt, hard);
    const C = (x, y, r, wt = WT.part) => S(k.circ(x, y, r), wt);
    const E = (x, y, rx, ry, wt = WT.part) => S(k.earc(x, y, rx, ry, -90, 270), wt);

    s += L([[60, 990], [790, 990]], WT.bold, hard);
    // the body: long foot, raised neck and head
    s += S([[60, 985], [200, 930], [480, 920], [560, 830], [575, 700], [640, 640], [725, 665], [750, 760], [730, 900], [680, 985]], WT.edge);
    // eye stalks
    for (const [a, b] of [[[625, 660], [590, 530]], [[695, 660], [740, 525]]]) s += S(k.ribbon([a, b], [13, 10]), WT.part, hard) + C(b[0], b[1], 30, WT.edge) + k.dot(b[0] + 6, b[1], 11, k.INK);
    s += L([[650, 750], [670, 770], [695, 776], [728, 752]], WT.bold);
    // the big shell
    s += C(320, 690, 240, WT.edge);
    const sp = []; for (let i = 0; i <= 26; i++) { const t = i / 26 * Math.PI * 3.4, r = 185 - 160 * i / 26; sp.push([320 + r * Math.cos(t + 1.2), 690 + r * Math.sin(t + 1.2)]); }
    s += L(sp, WT.bold);

    return s;
  }
};
