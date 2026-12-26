// Llama Mountain (rough). A llama lies down and is a mountain: jungle, pines, snow.
module.exports = {
  rc: { cat: "K", type: 230, level: 2, title: "Llama Mountain", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { line, solid, dot, dotted, circ, earc, ribbon, smooth, text, WT, INK } = k;
    let s = "";
    // body and neck: one mountain
    s += solid(smooth([[90, 940], [112, 800], [180, 690], [300, 640], [420, 650], [500, 600], [540, 500], [552, 390], [580, 320], [660, 310], [690, 380], [680, 500], [700, 640], [750, 780], [785, 940]], 8), { w: WT.edge });
    // ears and head
    s += solid(smooth([[578, 322], [556, 262], [562, 208], [596, 250], [608, 312]]), { w: WT.edge });
    s += solid(smooth([[636, 310], [652, 248], [688, 212], [690, 268], [668, 326]]), { w: WT.edge });
    s += solid(smooth([[560, 340], [584, 302], [640, 296], [690, 326], [756, 368], [770, 412], [740, 440], [680, 434], [610, 420], [566, 392], [560, 340]]), { w: WT.edge });
    s += line(earc(634, 356, 18, 11, 15, 165, 12), { w: WT.bold }) + dot(748, 388, 5, INK) + line([[726, 420], [746, 414], [764, 418]], { w: WT.part });
    // snow cap on the head and neck
    s += line([[556, 452], [578, 432], [600, 468], [628, 440], [652, 478], [684, 456]], { w: WT.bold, soft: false });
    // folded legs
    s += line(smooth([[180, 935], [200, 870], [280, 850], [390, 880], [470, 935]]), { w: WT.bold });
    s += solid(earc(470, 930, 46, 20, 0, 360, 30), { w: WT.bold });
    // pines, a few, then dotted starts
    const pine = (x, y, h) => solid([[x, y - h], [x + h * 0.34, y - h * 0.42], [x + h * 0.16, y - h * 0.45], [x + h * 0.44, y], [x - h * 0.44, y], [x - h * 0.16, y - h * 0.45], [x - h * 0.34, y - h * 0.42], [x, y - h]], { w: WT.part, soft: false });
    s += pine(300, 735, 76) + pine(356, 722, 60) + pine(250, 760, 54);
    [[430, 725], [505, 700], [590, 660]].forEach(p => s += dotted([[p[0] - 24, p[1]], [p[0], p[1] - 62], [p[0] + 24, p[1]]], 13, 2.2));
    // jungle leaves at her feet
    const leaf = (x, y, a, L) => { const R = a * Math.PI / 180, p = (u, v) => [x + u * Math.cos(R) - v * Math.sin(R), y + u * Math.sin(R) + v * Math.cos(R)];
      return solid(smooth([p(0, 0), p(L * 0.4, -L * 0.24), p(L, 0), p(L * 0.4, L * 0.24), p(0, 0)]), { w: WT.bold }) + line([p(0, 0), p(L * 0.8, 0)], { w: WT.small }); };
    [[140, 990, -150, 78], [140, 990, -112, 150], [140, 990, -74, 176], [140, 990, -36, 124], [700, 990, -144, 120], [700, 990, -106, 170], [700, 990, -68, 140], [700, 990, -30, 80]].forEach(a => s += leaf(...a));
    s += line([[55, 992], [795, 992]], { w: WT.part, soft: false });
    return s;
  }
};
