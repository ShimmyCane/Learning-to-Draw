/* The Big Lunch (rough D). A very full snake, cut open like a window: three big lumps, empty inside.
   Crumbs of evidence below. The child draws what he swallowed. */
module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "The Big Lunch", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK } = k, H = { soft: false };
    let s = "";
    const S = (p, w = WT.edge, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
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
    return s;
  }
};
