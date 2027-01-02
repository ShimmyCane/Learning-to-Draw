// What Will It Grow? (rough).
module.exports = {
  rc: { cat: "K", type: 301, level: 1, title: "What Will It Grow?", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    // the branch nursery: three big pots cut open, seeds just waking
    const pot = x => solid([[x - 108, 760], [x + 108, 760], [x + 84, 940], [x - 84, 940]], { w: WT.edge, soft: false }) + solid([[x - 120, 730], [x + 120, 730], [x + 120, 760], [x - 120, 760]], { w: WT.edge, soft: false }) + solid(smooth([[x - 18, 820], [x, 800], [x + 20, 818], [x + 14, 848], [x - 14, 848], [x - 18, 820]]), { w: WT.bold });
    s += solid(smooth([[55, 945], [300, 938], [560, 950], [798, 940]]).concat(smooth([[798, 985], [560, 998], [300, 986], [55, 996]]), [[55, 945]]), { w: WT.edge });
    s += pot(180) + pot(425) + pot(670);
    // roots: short, longer, longest
    s += line(smooth([[180, 848], [176, 872], [188, 890]]), { w: WT.bold });
    s += line(smooth([[425, 848], [418, 880], [436, 904], [428, 928]]), { w: WT.bold }) + line(smooth([[420, 880], [392, 900]]), { w: WT.part }) + line(smooth([[425, 800], [430, 770], [418, 740], [424, 700]]), { w: WT.bold }) + solid(smooth([[424, 702], [384, 678], [396, 660], [424, 702]]), { w: WT.bold }) + solid(smooth([[424, 702], [462, 672], [452, 656], [424, 702]]), { w: WT.bold });
    s += line(smooth([[670, 848], [650, 884], [612, 900], [598, 926]]), { w: WT.bold }) + line(smooth([[670, 848], [690, 890], [730, 904], [742, 928]]), { w: WT.bold }) + line(smooth([[670, 850], [668, 930]]), { w: WT.bold });
    s += dotted(smooth([[670, 800], [660, 700], [690, 620], [670, 520]]), 17, 2.3) + dotted([[180, 800], [180, 700]], 17, 2.3);
    // a woodpecker keeps watch on the trunk
    s += solid([[55, 190], [140, 190], [146, 560], [55, 560]], { w: WT.edge, soft: false });
    s += solid(smooth([[150, 380], [206, 346], [232, 400], [206, 470], [150, 500], [146, 430], [150, 380]]), { w: WT.edge });
    s += solid(circ(206, 318, 42), { w: WT.edge }) + solid([[244, 306], [312, 318], [244, 334]], { w: WT.bold, soft: false }) + dot(218, 308, 6, INK);
    s += solid([[178, 286], [196, 236], [220, 278]], { w: WT.bold, soft: false }) + solid([[154, 480], [120, 556], [184, 500]], { w: WT.bold, soft: false });
    s += line([[196, 466], [150, 478]], { w: WT.edge, soft: false }) + line([[188, 440], [146, 446]], { w: WT.edge, soft: false });
    return s;
  }
};
