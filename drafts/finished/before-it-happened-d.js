/* The Big Lunch (rough D). A very full snake, cut open like a window: three big lumps, empty inside.
   Crumbs of evidence below. The child draws what he swallowed. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "The Big Lunch", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK } = k, H = { soft: false };
    let s = "";
    const S = (p, w = WT.edge, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const F = (p, o = {}) => L(p, WT.fine, o), PV = { c: k.PREV };
    // jungle leaves behind him
    const leaf = (x, y, len, a) => { const c = Math.cos(a / 57.3), q = Math.sin(a / 57.3), T = (u, v) => [x + u * c - v * q, y + u * q + v * c];
      let o = L([T(0, 0), T(len * 0.3, -len * 0.2), T(len * 0.7, -len * 0.17), T(len, 0), T(len * 0.7, len * 0.17), T(len * 0.3, len * 0.2)], WT.fine, { close: true, c: k.PREV }) + F([T(0, 0), T(len * 0.95, 0)], PV);
      for (let t = 0.2; t < 0.8; t += 0.15) for (const d of [-1, 1]) o += F([T(len * t, 0), T(len * (t + 0.11), d * len * 0.12)], PV); return o; };
    for (const [x, y, len, a] of [[768, 300, 140, 150], [765, 315, 130, 100], [765, 640, 140, 195], [55, 470, 130, 20], [55, 480, 150, -35], [60, 760, 120, -15], [765, 700, 120, 110]]) s += leaf(x, y, len, a);
    // the body: one long S with three huge lumps
    const spine = [[75, 245], [140, 250], [240, 300], [400, 320], [545, 330], [640, 420], [610, 510], [455, 565], [300, 590], [190, 660], [210, 775], [350, 820], [500, 815], [600, 830], [655, 870]];
    const half = [3, 16, 45, 115, 50, 48, 50, 125, 55, 48, 52, 120, 55, 48, 52];
    s += S(k.ribbon(spine, half), WT.edge);
    // the windows into each lump
    s += L(k.earc(400, 320, 100, 88, 0, 360), WT.bold) + L(k.earc(300, 590, 108, 96, 0, 360), WT.bold) + L(k.earc(350, 820, 108, 92, 0, 360), WT.bold);
    // head, happy and full
    s += S(k.earc(690, 885, 92, 75, 0, 360));
    for (const x of [668, 722]) s += L(k.earc(x, 862, 17, 14, 200, 340), WT.edge);
    s += L([[645, 910], [690, 935], [745, 915]], WT.edge);
    s += L([[745, 918], [772, 955], [762, 990]], WT.bold) + L([[772, 955], [792, 978]], WT.bold);
    // left behind: a wheel, a crown, a boot
    s += S(k.circ(115, 945, 55)) + S(k.circ(115, 945, 14), WT.bold);
    for (let a = 0; a < 360; a += 60) s += L([[115 + 14 * Math.cos(a / 57.3), 945 + 14 * Math.sin(a / 57.3)], [115 + 55 * Math.cos(a / 57.3), 945 + 55 * Math.sin(a / 57.3)]], WT.bold, H);
    s += S([[235, 1005], [228, 940], [258, 967], [280, 925], [303, 967], [333, 940], [325, 1005]], WT.edge, H);
    s += S([[440, 930], [490, 930], [490, 970], [535, 982], [540, 1010], [440, 1010]], WT.edge, H) + L([[440, 950], [490, 950]], WT.bold, H);
    // scales along his back, outside the windows
    for (const [x, y] of [[150, 252], [180, 262], [210, 278], [520, 318], [548, 326], [578, 342], [622, 500], [598, 520], [570, 534], [208, 690], [200, 720], [200, 750], [520, 814], [548, 818], [578, 824]]) s += F(k.earc(x, y, 14, 12, 20, 160));
    // forked tail tip and rattle
    for (const [x, r] of [[66, 9], [54, 6]]) s += S(k.circ(x, 245, r), WT.small);
    // a napkin, and a bird who is worried
    s += S([[640, 945], [700, 962], [738, 944], [722, 992], [694, 1015], [662, 990]], WT.part) + F([[668, 975], [714, 978]]) + F([[680, 992], [708, 994]]);
    s += S([[672, 812], [660, 786], [674, 764], [700, 764], [710, 778], [732, 784], [708, 792], [700, 812]], WT.part) + S(k.circ(694, 776, 6), WT.small) + k.dot(695, 776, 3, INK) + L([[680, 812], [678, 822]], WT.small) + L([[694, 812], [696, 822]], WT.small) + F([[668, 790], [684, 800], [698, 793]]);
    for (const p of [[[718, 748], [728, 736]], [[726, 762], [742, 758]], [[702, 744], [704, 730]]]) s += F(p);
    return s;
  }
};
