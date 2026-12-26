// The Oasis (rough). Seen from above: green near the water.
module.exports = {
  rc: { cat: "K", type: 234, level: 2, title: "The Oasis", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { line, solid, dot, dotted, circ, earc, ribbon, smooth, text, WT, INK } = k;
    let s = "";
    const cx = 425, cy = 600;
    s += solid(smooth([[340, 570], [390, 520], [470, 535], [515, 590], [490, 660], [420, 685], [350, 650], [340, 570]]), { w: WT.edge });
    [[380, 585], [430, 630]].forEach(p => s += line(smooth([p, [p[0] + 22, p[1] - 8], [p[0] + 46, p[1]]]), { w: WT.small }));
    const palm = (x, y, R, turn) => { let o = ""; for (let i = 0; i < 7; i++) { const a = turn + i * 2 * Math.PI / 7, p = (r, t) => [x + r * Math.cos(a + t), y + r * Math.sin(a + t)];
        o += solid(smooth([[x, y], p(R * 0.6, -0.3), p(R, 0.12), p(R * 0.55, 0.28), [x, y]]), { w: WT.bold }); } return o + solid(circ(x, y, R * 0.16, 14), { w: WT.part }); };
    [-150, -95, -40, 180].forEach((a, i) => { const R = a * Math.PI / 180; s += palm(cx + 160 * Math.cos(R), cy + 160 * Math.sin(R), 62, i); });
    [20, 75, 130].forEach(a => { const R = a * Math.PI / 180; s += dotted(circ(cx + 160 * Math.cos(R), cy + 160 * Math.sin(R), 40, 24), 15, 2.4); });
    // the next ring, faint
    s += dotted(circ(cx, cy, 260, 90), 24, 2);
    // two tents from above and a path out
    const tent = (x, y, w, h) => solid([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y]], { w: WT.bold, soft: false }) + line([[x, y], [x + w * 0.28, y + h / 2], [x, y + h]], { w: WT.part, soft: false }) + line([[x + w, y], [x + w * 0.72, y + h / 2], [x + w, y + h]], { w: WT.part, soft: false }) + line([[x + w * 0.28, y + h / 2], [x + w * 0.72, y + h / 2]], { w: WT.part, soft: false });
    s += tent(90, 260, 110, 76) + tent(220, 222, 84, 60);
    s += line(smooth([[215, 345], [250, 400], [300, 420], [320, 470]]), { w: WT.part, dash: "8 10" });
    // a llama walking in to drink
    [[628, 930], [658, 934], [712, 934], [742, 930]].forEach(p => s += solid(ribbon([[p[0], 900], [p[0] - 2, p[1] + 30], [p[0] - 6, p[1] + 66]], [12, 9, 8]), { w: WT.bold }));
    s += solid(smooth([[612, 900], [630, 866], [690, 858], [750, 868], [768, 905], [745, 940], [680, 946], [626, 936], [612, 900]]), { w: WT.edge });
    s += solid(smooth([[618, 900], [590, 840], [584, 780], [620, 775], [630, 840], [660, 872]]), { w: WT.edge });
    s += solid(smooth([[592, 752], [590, 712], [604, 694], [610, 750]]), { w: WT.bold }) + solid(smooth([[612, 750], [626, 704], [642, 696], [632, 760]]), { w: WT.bold });
    s += solid(smooth([[628, 760], [604, 744], [578, 756], [544, 778], [546, 798], [580, 800], [622, 794], [628, 760]]), { w: WT.edge });
    s += dot(590, 766, 5, INK) + line([[548, 790], [566, 786]], { w: WT.part });
    // dune ripples at the edges
    [[70, 900], [110, 960], [690, 250], [640, 290]].forEach(p => s += line(smooth([p, [p[0] + 40, p[1] - 16], [p[0] + 90, p[1]]]), { w: WT.part }));
    return s;
  }
};
