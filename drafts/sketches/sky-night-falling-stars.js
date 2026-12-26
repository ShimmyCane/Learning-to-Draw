/* Night of Falling Stars (rough sketch). A meteor shower: every streak flies away from one spot. The child adds more. */
module.exports = {
  rc: { cat: "K", type: 265, level: 1, title: "Night of Falling Stars", how: "", inspired: "Generate Clouds" },
  draw(k) {
    const { line, solid, ribbon, circ, earc, starPts, dot, dotted, WT, INK } = k;
    let s = "";
    const O = [610, 300];
    const at = (a, d) => [O[0] + d * Math.cos(a * Math.PI / 180), O[1] + d * Math.sin(a * Math.PI / 180)];
    // meteors: angle, start, end, size
    for (const [a, d0, d1, q] of [[168, 180, 450, 24], [137, 120, 330, 20], [108, 190, 390, 17], [189, 250, 390, 13], [55, 90, 230, 15]]) {
      s += solid(ribbon([at(a, d0), at(a, (d0 + d1) / 2), at(a, d1)], [1, q * .35, q * .6]), { w: WT.bold });
      s += solid(starPts(...at(a, d1), q * 1.35, q * .6), { w: WT.edge, soft: false });
    }
    // begun for the child: a short dotted way out
    for (const [a, d0, d1] of [[152, 270, 430], [122, 260, 420], [183, 110, 220], [82, 120, 280], [15, 50, 160]]) s += dotted([at(a, d0), at(a, d1)], 18, 2.2) + solid(starPts(...at(a, d0), 8, 3.5), { w: WT.part, soft: false });
    s += line(circ(O[0], O[1], 16), { w: WT.small, dash: "4 6" });
    for (const [x, y, r] of [[90, 240, 11], [300, 215, 8], [760, 230, 9], [770, 480, 12], [80, 720, 9], [640, 640, 8]]) s += solid(starPts(x, y, r, r * .45), { w: WT.part, soft: false });

    // the hill, and two sleepers looking up from under one blanket
    s += solid([[50, 910], [200, 830], [390, 790], [590, 820], [800, 900], [800, 1020], [50, 1020]], { w: WT.edge });
    const head = (x, y) => solid(circ(x, y, 46), { w: WT.edge }) + dot(x - 8, y - 14, 5, INK) + dot(x + 22, y - 12, 5, INK) + line(earc(x + 8, y + 6, 14, 10, 20, 160, 12), { w: WT.bold });
    s += head(265, 850) + head(385, 835);
    for (const [x, y] of [[265, 804], [385, 789]]) for (const d of [-1, 0, 1]) s += line([[x + d * 10, y + 2], [x + d * 17, y - 12], [x + d * 30, y - 16]], { w: WT.bold });
    s += solid([[190, 920], [245, 888], [330, 902], [405, 876], [500, 900], [620, 890], [690, 955], [640, 990], [420, 975], [250, 995], [190, 920]], { w: WT.edge });
    s += line([[210, 932], [330, 920], [420, 900], [510, 915]], { w: WT.part }) + line([[330, 905], [345, 982]], { w: WT.part }) + line([[475, 900], [490, 976]], { w: WT.part });
    return s;
  }
};
