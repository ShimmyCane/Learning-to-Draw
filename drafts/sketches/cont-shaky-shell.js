/* How Did the Shell Get Up There? (rough). Sea floor at the start, mountain top at the end; the child draws 2 and 3. */
module.exports = {
  rc: { cat: "K", type: 222, level: 2, title: "A Shell on a Mountain?", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, dotted, dot, text, INK, WT } = k;
    let s = "";
    const panel = (x, y, n) => line([[x, y], [x + 362, y], [x + 362, y + 400], [x, y + 400]], { w: WT.bold, close: true, soft: false }) +
      text(x + 16, y + 34, String(n), { size: 30, font: "gear", weight: 700 });
    s += panel(56, 198, 1) + panel(432, 198, 2) + panel(56, 612, 3) + panel(432, 612, 4);
    const shell = (cx, cy, r) => {
      const sp = [];
      for (let a = 0; a <= 900; a += 30) { const q = r * (1 - a / 1000), t = a * Math.PI / 180; sp.push([cx + q * Math.cos(t), cy + q * Math.sin(t)]); }
      let o = solid(circ(cx, cy, r, 36), { w: WT.bold }) + line(sp, { w: WT.part });
      for (let a = 0; a < 360; a += 45) { const t = a * Math.PI / 180; o += line([[cx + r * 0.72 * Math.cos(t), cy + r * 0.72 * Math.sin(t)], [cx + r * Math.cos(t), cy + r * Math.sin(t)]], { w: WT.small }); }
      return o;
    };
    const fox = (x, y, z) => {
      const P = a => a.map(([u, v]) => [x + u * z, y + v * z]);
      let o = solid(P([[-52, -6], [-58, -66], [-22, -40], [0, -44], [22, -40], [58, -66], [52, -6], [30, 28], [0, 52], [-30, 28]]), { w: WT.edge, soft: false });
      o += line(P([[-46, -18], [-46, -48], [-30, -36]]), { w: WT.small, soft: false }) + line(P([[46, -18], [46, -48], [30, -36]]), { w: WT.small, soft: false });
      o += line(P([[-52, -2], [-22, 8], [0, 30], [22, 8], [52, -2]]), { w: WT.part });
      o += dot(x - 18 * z, y - 10 * z, 5 * z, INK) + dot(x + 18 * z, y - 10 * z, 5 * z, INK) + solid(circ(x, y + 42 * z, 9 * z, 16), { w: WT.bold });
      return o;
    };
    // 1: under the sea
    const sea = (y) => smooth([[60, y], [105, y - 16], [150, y], [195, y - 16], [240, y], [285, y - 16], [330, y], [375, y - 16], [414, y]]);
    s += line(sea(268), { w: WT.part });
    s += line([[56, 545], [150, 530], [260, 548], [418, 530]], { w: WT.bold });
    s += solid(smooth([[175, 425], [140, 470], [95, 478], [72, 435], [80, 400], [105, 432], [140, 430], [165, 405]]), { w: WT.bold }) + line([[76, 428], [92, 420], [96, 436]], { w: WT.small, soft: false });
    s += fox(190, 385, 1.05);
    s += solid(circ(172, 373, 19, 24), { w: WT.part }) + solid(circ(210, 373, 19, 24), { w: WT.part }) + dot(172, 374, 5, INK) + dot(210, 374, 5, INK);
    s += shell(316, 500, 42);
    [[255, 390, 8], [272, 355, 11], [258, 318, 6]].forEach(([x, y, r]) => s += line(circ(x, y, r, 14), { w: WT.small, close: true }));
    // 2 and 3: only a start
    s += line([[432, 545], [520, 532], [610, 545]], { w: WT.bold }) + shell(652, 520, 26) + line([[694, 535], [794, 530]], { w: WT.bold });
    s += dotted(smooth([[570, 560], [650, 500], [730, 560]]), 16, 2.2);
    s += dotted(smooth([[90, 990], [160, 900], [237, 820], [320, 900], [384, 990]]), 20, 2.4);
    // 4: on the peak
    s += solid([[436, 1010], [520, 930], [575, 860], [612, 850], [650, 862], [720, 940], [790, 1010]], { w: WT.edge, soft: false });
    s += line([[548, 896], [575, 915], [600, 898], [628, 920], [660, 898], [682, 902]], { w: WT.small, soft: false });
        s += solid(smooth([[560, 830], [530, 856], [490, 850], [470, 805], [480, 770], [500, 815], [528, 818], [556, 798]]), { w: WT.bold });
    s += solid(smooth([[545, 855], [552, 790], [590, 775], [622, 795], [622, 852], [545, 855]]), { w: WT.bold });
    s += fox(590, 735, 0.95);
    s += shell(668, 790, 40);
    s += solid(ribbon([[608, 800], [626, 822], [650, 818]], [12, 10, 10]), { w: WT.part });
    return s;
  }
};
