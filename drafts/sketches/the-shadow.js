module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "The Shadow", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    let s = "";
    const W = k.WT;
    const inside = (poly, x, y) => {                 // ray casting: is (x, y) inside the polygon?
      let c = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const [xi, yi] = poly[i], [xj, yj] = poly[j];
        if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
      }
      return c;
    };
    // the tiny champion, bottom left, lifting a lantern
    s += k.line([[50, 960], [800, 960]], { w: W.part, soft: false });
    const hero = [
      k.earc(150, 738, 26, 26, 0, 360, 24),                          // head
      k.ribbon([[150, 772], [150, 890]], [24, 20]),                  // body
      k.ribbon([[140, 884], [132, 956]], [10, 8]),                   // legs
      k.ribbon([[160, 884], [168, 956]], [10, 8]),
      k.ribbon([[138, 800], [118, 850], [112, 880]], [9, 7, 6]),     // low arm
      k.ribbon([[162, 800], [188, 760], [204, 706]], [10, 8, 7])     // lifted arm
    ];
    hero.forEach(p => { s += k.solid(p, { w: W.bold }); });
    s += k.solid([[190, 664], [232, 664], [238, 712], [184, 712]], { w: W.bold });   // lantern
    s += k.dot(211, 688, 7, k.INK);
    [[250, 640, 300, 600], [254, 690, 318, 690], [246, 738, 300, 778]].forEach(([x1, y1, x2, y2]) => {
      s += k.line([[x1, y1], [x2, y2]], { w: W.part, dash: "6 12", soft: false });
    });
    // the huge polite shadow, offering a flower. Its outline is drawn, and its inside is toned with dots
    const head = k.earc(560, 330, 80, 80, 0, 360, 40);
    const body = k.ribbon([[545, 420], [540, 580], [520, 780]], [46, 66, 80]);
    const arm = k.ribbon([[520, 470], [430, 500], [340, 520]], [30, 24, 16]);
    const legA = k.ribbon([[515, 770], [500, 900], [492, 960]], [40, 30, 24]);
    const legB = k.ribbon([[560, 770], [600, 900], [616, 960]], [40, 30, 24]);
    const shade = [head, body, arm, legA, legB];
    shade.forEach(p => { s += k.line(p, { w: W.edge, close: true, fill: "none" }); });
    for (let y = 250, row = 0; y < 960; y += 24, row++) {
      for (let x = 300 + (row % 2) * 12; x < 800; x += 24) {
        if (shade.some(p => inside(p, x, y))) s += k.dot(x, y, 4, k.INK);
      }
    }
    // the flower held out to the champion
    const fx = 262, fy = 452;
    s += k.line([[340, 520], [fx, fy + 12], [fx - 6, fy + 60]], { w: W.part, soft: false });
    for (let i = 0; i < 5; i++) {
      const a = (-90 + i * 72) * Math.PI / 180;
      s += k.solid(k.circ(fx + 22 * Math.cos(a), fy + 22 * Math.sin(a), 16, 24), { w: W.part });
    }
    s += k.solid(k.circ(fx, fy, 9, 20), { w: W.part });
    return s;
  }
};
