/* Half a Machine (rough sketch). Left half finished, right half only an axle and its shadow. */
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "Half a Machine", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, circ, earc, gearPts, INK, PREV, WT } = k;
    let s = "";

    // the shadow of the missing half, on the ground (dashed)
    s += line(earc(560, 792, 200, 18, 0, 360, 40), { w: WT.small, c: PREV, dash: "10 9", close: true, soft: false });

    // ground
    s += line([[60, 790], [760, 790]], { w: WT.bold, soft: false });

    // the finished left half: body, then the big wheel
    s += solid([[110, 420], [430, 420], [430, 540], [110, 540]], { w: WT.edge, soft: false });
    s += solid([[130, 540], [150, 790], [190, 790], [200, 540]], { w: WT.part, soft: false });
    // the wheel moved in from the left margin (the teeth reach 1.25 r)
    const hx = 300;
    s += solid(gearPts(hx, 600, 160, 12), { w: WT.edge });
    s += solid(circ(hx, 600, 60), { w: WT.bold });
    for (let a = 0; a < 360; a += 90) {
      const r = a * Math.PI / 180;
      s += line([[hx + 60 * Math.cos(r), 600 + 60 * Math.sin(r)], [hx + 140 * Math.cos(r), 600 + 140 * Math.sin(r)]], { w: WT.part, soft: false });
    }
    for (let i = 0; i < 8; i++) {
      const r = (22.5 + 45 * i) * Math.PI / 180;
      s += solid(circ(hx + 110 * Math.cos(r), 600 + 110 * Math.sin(r), 9, 16), { w: WT.small });
    }

    // the right half: only the axle, running out into the empty space
    s += line([[hx, 600], [700, 600]], { w: WT.edge, soft: false });
    s += solid(circ(690, 600, 16), { w: WT.part });

    return s;
  }
};
