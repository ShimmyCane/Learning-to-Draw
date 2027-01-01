// The Hill That Snores (rough). Highmoor is built on a sleeping bison. The child builds the town on its back.
module.exports = {
  rc: { cat: "K", type: 280, level: 2, title: "The Hill That Snores", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    // far legs and tail
    s += line(smooth([[752, 690], [782, 740], [778, 820], [790, 870]]), { w: WT.bold });
    s += solid(smooth([[778, 850], [764, 900], [782, 930], [798, 896], [790, 860]]), { w: WT.part });
    // the body: high shoulder, long back
    s += solid(smooth([[150, 960], [140, 800], [170, 640], [240, 520], [340, 480], [440, 520], [540, 590], [650, 610], [735, 660], [770, 770], [765, 880], [735, 960]]).concat([[150, 960]]), { w: WT.edge });
    // folded back leg and front leg
    s += line(smooth([[560, 955], [570, 850], [640, 800], [715, 830], [742, 900]]), { w: WT.bold });
    s += solid(smooth([[520, 962], [530, 930], [600, 922], [680, 930], [690, 962], [600, 972], [520, 962]]), { w: WT.bold });
    s += solid(smooth([[330, 965], [340, 926], [420, 918], [478, 936], [482, 965], [400, 974], [330, 965]]), { w: WT.bold });
    // the shaggy edge of the mane
    s += line(smooth([[420, 512], [440, 590], [410, 600], [436, 680], [398, 690], [420, 775], [378, 784], [392, 860], [350, 870]]), { w: WT.part });
    // head, resting
    s += solid(smooth([[312, 690], [350, 640], [352, 580], [330, 556], [326, 610], [286, 650]]), { w: WT.edge });
    s += solid(smooth([[108, 800], [120, 720], [170, 664], [250, 650], [312, 690], [330, 770], [300, 860], [240, 930], [160, 950], [90, 940], [66, 900], [76, 850], [108, 800]]), { w: WT.edge });
    s += solid(smooth([[150, 690], [110, 650], [104, 590], [124, 560], [134, 610], [188, 660]]), { w: WT.edge });
    s += solid(smooth([[306, 716], [350, 706], [380, 730], [350, 752], [314, 746]]), { w: WT.bold });
    s += line(smooth([[140, 690], [170, 720], [188, 690], [214, 728], [238, 684], [262, 716], [290, 690]]), { w: WT.part });
    s += line(earc(212, 786, 26, 15, 10, 170), { w: WT.bold }) + line(earc(104, 868, 11, 8, 120, 400), { w: WT.bold });
    s += line(smooth([[84, 916], [120, 926], [160, 912], [184, 888]]), { w: WT.part });
    for (const [x, y] of [[190, 945], [225, 936], [258, 912]]) s += line(smooth([[x, y], [x - 4, y + 26], [x + 8, y + 46]]), { w: WT.part });
    // one house on the hump, and the road goes on
    const house = (x, y, q, draw) => draw(smooth([[x - 18 * q, y], [x - 15 * q, y - 34 * q], [x + 15 * q, y - 34 * q], [x + 18 * q, y]])) + draw(smooth([[x - 42 * q, y - 32 * q], [x - 30 * q, y - 64 * q], [x, y - 80 * q], [x + 30 * q, y - 64 * q], [x + 42 * q, y - 32 * q], [x, y - 26 * q], [x - 42 * q, y - 32 * q]]));
    s += house(318, 486, 1.25, p => solid(p, { w: WT.bold, close: false })) + line(smooth([[309, 486], [309, 464], [318, 456], [327, 464], [327, 486]]), { w: WT.part });
    s += house(395, 500, 0.8, p => solid(p, { w: WT.part, close: false }));
    s += dotted(smooth([[440, 500], [444, 470], [474, 470], [480, 512]]), 12, 2) + dotted(smooth([[420, 472], [440, 436], [474, 436], [500, 474]]), 12, 2);
    s += line([[55, 976], [300, 980], [560, 976], [798, 980]], { w: WT.part });
    return s;
  }
};
