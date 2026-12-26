/* Wet Side, Dry Side (rough). Cloud climbs one side and pours; the far side is dry. The child plants both. */
module.exports = {
  rc: { cat: "K", type: 244, level: 2, title: "Wet Side, Dry Side", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, dotted, dot, INK, WT } = k;
    let s = "";
    // sun over the dry side
    for (let a = 0; a < 360; a += 45) { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); s += line([[705 + 52 * c, 265 + 52 * n], [705 + 70 * c, 265 + 70 * n]], { w: WT.bold }); }
    s += solid(circ(705, 265, 40, 36), { w: WT.edge });
    // mountain
    s += solid([[60, 900], [150, 820], [240, 690], [320, 530], [385, 385], [425, 340], [462, 392], [505, 470], [545, 500], [600, 640], [690, 760], [790, 860], [790, 900]], { w: WT.edge, soft: false });
    s += line([[370, 418], [396, 440], [418, 418], [442, 446], [478, 420]], { w: WT.part, soft: false });
    // sea
    [[60, 950], [95, 990]].forEach(([x, y]) => s += line(smooth([[x, y], [x + 30, y - 14], [x + 60, y], [x + 90, y - 14], [x + 120, y], [x + 150, y - 14], [x + 180, y]]), { w: WT.part }));
    s += line([[260, 900], [276, 940], [262, 1010]], { w: WT.part }) + line([[60, 900], [790, 900]], { w: WT.bold, soft: false });
    // wind arrow of curls, up the slope
    s += line(smooth([[55, 560], [110, 545], [160, 500], [150, 468], [122, 478], [128, 500]], 10), { w: WT.bold });
    s += line(smooth([[60, 610], [150, 590], [215, 540], [250, 478]], 10), { w: WT.part });
    // rain cloud against the slope
    [[125, 300, 55], [192, 260, 68], [272, 288, 60], [320, 328, 40], [190, 325, 62]].forEach(([x, y, r]) => s += solid(circ(x, y, r, 40), { w: WT.bold }));
    s += solid(smooth([[80, 330], [100, 290], [200, 280], [320, 300], [355, 345], [300, 370], [180, 375], [100, 368], [80, 330]]), { w: WT.bold });
    const drop = (x, y) => solid(smooth([[x + 6, y - 20], [x + 7, y - 2], [x, y + 6], [x - 8, y - 2], [x + 6, y - 20]]), { w: WT.part });
    [[108, 410], [165, 420], [225, 408], [285, 418], [130, 475], [200, 482], [262, 470], [105, 690], [160, 660], [95, 750], [200, 620], [262, 540]].forEach(([x, y]) => s += drop(x, y));
    // wet side: one big leaf and one flower
    const leaf = (x, y, dx, dy) => solid(smooth([[x, y], [x + dx * 0.3 - dy * 0.25, y + dy * 0.3 + dx * 0.25], [x + dx, y + dy], [x + dx * 0.6 + dy * 0.25, y + dy * 0.6 - dx * 0.25], [x, y]]), { w: WT.part }) + line([[x, y], [x + dx * 0.8, y + dy * 0.8]], { w: WT.small });
    s += leaf(190, 830, -70, -55) + leaf(190, 830, -10, -95) + leaf(190, 830, 70, -45);
    s += line(smooth([[280, 760], [284, 725], [276, 695]]), { w: WT.part }) + solid(circ(276, 678, 18, 20), { w: WT.bold });
    // dry side: one small cactus, cracks
    s += solid(smooth([[718, 862], [716, 800], [724, 782], [738, 782], [746, 800], [744, 862]]), { w: WT.bold });
    s += solid(smooth([[716, 836], [694, 828], [692, 800], [704, 798], [707, 817], [718, 819]]), { w: WT.part });
    s += line([[520, 930], [545, 950], [535, 975], [560, 995]], { w: WT.part, soft: false }) + line([[545, 950], [580, 945]], { w: WT.part, soft: false }) + line([[690, 935], [672, 960], [700, 990]], { w: WT.part, soft: false });
    // kangaroo sitting on the dry slope
    const x = 600, y = 860;
    s += solid(ribbon([[x - 10, y - 30], [x - 70, y - 5], [x - 140, y + 10]], [20, 14, 6]), { w: WT.bold });
    s += solid(smooth([[x - 30, y - 10], [x - 34, y - 90], [x + 6, y - 148], [x + 46, y - 140], [x + 50, y - 70], [x + 40, y - 10], [x - 30, y - 10]]), { w: WT.edge });
    s += solid(earc(x - 2, y - 46, 38, 44, 0, 360, 30), { w: WT.bold });
    s += solid(smooth([[x - 14, y - 12], [x + 30, y - 14], [x + 76, y + 8], [x + 20, y + 14], [x - 14, y - 12]]), { w: WT.bold });
    s += solid(ribbon([[x + 30, y - 100], [x + 58, y - 76], [x + 62, y - 56]], [9, 7, 6]), { w: WT.part });
    s += solid(smooth([[x + 8, y - 180], [x - 10, y - 240], [x + 6, y - 244], [x + 30, y - 188]]), { w: WT.bold }) + solid(smooth([[x + 32, y - 188], [x + 44, y - 242], [x + 60, y - 236], [x + 52, y - 180]]), { w: WT.bold });
    s += solid(smooth([[x + 4, y - 150], [x + 14, y - 188], [x + 48, y - 190], [x + 92, y - 160], [x + 86, y - 140], [x + 46, y - 134], [x + 4, y - 150]]), { w: WT.edge });
    s += dot(x + 40, y - 168, 5, INK) + dot(x + 88, y - 153, 6, INK);
    return s;
  }
};
