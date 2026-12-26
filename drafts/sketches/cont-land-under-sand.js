// Under the Sand (rough). Roots and burrows: desert life hides below.
module.exports = {
  rc: { cat: "K", type: 233, level: 2, title: "Under the Sand", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { line, solid, dot, dotted, circ, earc, ribbon, smooth, text, WT, INK } = k;
    let s = "";
    s += line([[55, 452], [180, 436], [330, 450], [500, 440], [650, 454], [795, 440]], { w: WT.edge });
    // sun
    s += solid(circ(130, 270, 46, 36), { w: WT.bold });
    for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; s += line([[130 + 60 * Math.cos(a), 270 + 60 * Math.sin(a)], [130 + 78 * Math.cos(a), 270 + 78 * Math.sin(a)]], { w: WT.part }); }
    // saguaro
    s += solid(ribbon([[590, 350], [530, 345], [518, 300], [518, 262]], [20, 22, 22, 20]), { w: WT.edge });
    s += solid(ribbon([[590, 390], [660, 384], [676, 340], [676, 300]], [20, 22, 22, 20]), { w: WT.edge });
    s += solid(smooth([[556, 446], [556, 300], [562, 220], [592, 196], [622, 220], [628, 300], [628, 446]]), { w: WT.edge });
    s += line([[580, 220], [578, 440]], { w: WT.small }) + line([[606, 220], [608, 440]], { w: WT.small });
    // roots: wide and shallow, one long, with starts
    [[[580, 450], [520, 490], [420, 482], [340, 510]], [[605, 450], [680, 495], [720, 485], [785, 515]], [[592, 450], [600, 560], [570, 660], [600, 760]]].forEach(p => s += line(p, { w: WT.bold }));
    s += dotted(smooth([[600, 760], [585, 850], [615, 930]]), 15, 2.4) + dotted(smooth([[592, 580], [660, 620], [700, 690]]), 15, 2.4);
    // water far down
    s += line(smooth([[420, 960], [500, 945], [580, 962], [660, 945], [740, 962], [795, 950]]), { w: WT.bold });
    s += line(smooth([[460, 992], [540, 978], [620, 994], [700, 978], [770, 992]]), { w: WT.part });
    // burrow with a tunnel
    s += solid(smooth([[90, 446], [150, 500], [130, 580], [170, 630], [90, 680], [84, 790], [190, 850], [360, 835], [430, 750], [380, 650], [270, 620], [198, 612], [172, 560], [188, 500], [140, 442]]), { w: WT.edge });
    // fox curled asleep
    s += solid(earc(255, 750, 130, 78, 0, 360, 50), { w: WT.edge });
    s += solid(smooth([[370, 760], [330, 820], [230, 830], [160, 800], [200, 780], [270, 794], [330, 760], [370, 760]]), { w: WT.bold });
    s += solid([[140, 718], [130, 640], [190, 692]], { w: WT.bold, soft: false }) + solid([[206, 690], [256, 642], [248, 722]], { w: WT.bold, soft: false });
    s += solid(smooth([[140, 715], [195, 690], [250, 712], [240, 760], [180, 790], [130, 796], [132, 760], [140, 715]]), { w: WT.edge });
    s += line(earc(170, 735, 13, 8, 15, 165, 10), { w: WT.bold }) + line(earc(215, 727, 13, 8, 15, 165, 10), { w: WT.bold }) + dot(136, 788, 6, INK);
    // the next room, begun
    s += dotted(smooth([[410, 700], [470, 670], [500, 700]]), 15, 2.4) + dotted(earc(500, 760, 55, 45, -100, 170, 30), 15, 2.4);
    return s;
  }
};
