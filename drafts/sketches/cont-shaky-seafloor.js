/* New Sea Floor (rough). Floor is born at the middle crack and moves both ways; the child makes the left match the right. */
module.exports = {
  rc: { cat: "K", type: 223, level: 2, title: "New Sea Floor", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, dotted, dot, INK, WT } = k;
    let s = "";
    const C = 425;
    const edge = x => smooth([[x, 510], [x + 14, 610], [x - 12, 720], [x + 14, 830], [x - 10, 930], [x + 4, 1000]]);
    // stripes, mirrored, newest at the middle
    [-350, -255, -160, -60, 60, 160, 255, 350].forEach(d => s += line(edge(C + d), { w: WT.bold }));
    s += line([[C - 350, 510], [C - 60, 510]], { w: WT.bold, soft: false }) + line([[C + 60, 510], [C + 350, 510]], { w: WT.bold, soft: false });
    s += line([[C - 346, 1000], [C + 354, 1000]], { w: WT.bold, soft: false });
    // hot rock rising in the crack
    s += solid(edge(C - 28).concat(edge(C + 28).reverse()), { w: WT.edge });
    [[C, 560, 14], [C - 6, 640, 18], [C + 6, 735, 12], [C - 2, 815, 19], [C + 4, 900, 14], [C, 965, 10]].forEach(([x, y, r]) => s += line(circ(x, y, r, 20), { w: WT.part, close: true }));
    // right side: three patterns. left side: only the first begun
    for (let y = 550; y < 960; y += 62) {
      s += line([[C + 90, y], [C + 110, y - 14], [C + 130, y]], { w: WT.part });             // humps, stripe 1
      s += line(circ(C + 208, y + 8, 17, 18), { w: WT.part, close: true }) + dot(C + 208, y + 8, 4, INK);   // rings, stripe 2
      s += line(smooth([[C + 282, y], [C + 302, y - 12], [C + 320, y], [C + 302, y + 12], [C + 282, y]]), { w: WT.part }) + line([[C + 282, y], [C + 270, y - 10], [C + 270, y + 10], [C + 282, y]], { w: WT.part, soft: false }); // fish
    }
    for (let y = 550; y < 700; y += 62) s += line([[C - 130, y], [C - 110, y - 14], [C - 90, y]], { w: WT.part });
    s += dotted([[C - 130, 736], [C - 110, 722], [C - 90, 736]], 9, 2) + dotted(circ(C - 208, 558, 17, 18), 10, 2);
    // water, and a penguin in a diving bell
    s += line(smooth([[55, 215], [120, 200], [185, 215], [250, 200], [315, 215]]), { w: WT.part }) + line(smooth([[545, 215], [610, 200], [675, 215], [740, 200], [795, 215]]), { w: WT.part });
    s += line([[C, 190], [C, 236]], { w: WT.bold, soft: false });
    s += solid(smooth([[318, 455], [310, 340], [355, 255], [425, 235], [495, 255], [540, 340], [532, 455]], 10), { w: WT.edge });
    s += solid([[300, 448], [550, 448], [550, 474], [300, 474]], { w: WT.bold, soft: false });
    s += line(circ(C, 350, 88, 50), { w: WT.bold, close: true });
    // penguin
    s += solid(ribbon([[382, 362], [360, 390], [356, 412]], [10, 10, 3]), { w: WT.part }) + solid(ribbon([[468, 362], [492, 340], [502, 318]], [10, 10, 3]), { w: WT.part });
    s += solid(earc(C, 362, 50, 68, 0, 360, 40), { w: WT.bold });
    s += line(smooth([[425, 326], [405, 306], [388, 330], [392, 390], [425, 424], [458, 390], [462, 330], [445, 306], [425, 326]]), { w: WT.part });
    s += dot(408, 334, 5.5, INK) + dot(442, 334, 5.5, INK);
    s += solid([[411, 350], [439, 350], [425, 372]], { w: WT.bold, soft: false });
    [[575, 390, 9], [596, 350, 13], [580, 305, 7]].forEach(([x, y, r]) => s += line(circ(x, y, r, 14), { w: WT.small, close: true }));
    return s;
  }
};
