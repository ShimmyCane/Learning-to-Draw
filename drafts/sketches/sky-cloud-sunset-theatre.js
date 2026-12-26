/* The Sunset Theatre (rough). A paper theatre where a crank lowers the sun. The highest cloud still catches its light; the front of the stage waits for shapes. */
module.exports = {
  rc: { cat: "K", type: 256, level: 1, title: 'The Sunset Theatre', how: "", inspired: "Generate Clouds" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, gearPts, starPts, heartPts, dotted, dot, text, INK, PREV, WT } = k;
    let s = "";
    // a cloud edge: a bump between each pair of points (go clockwise); b = how round each bump is
    const puff = (p, b = 0.32, flat = []) => { const o = []; p.forEach((a, i) => { const z = p[(i + 1) % p.length], dx = z[0] - a[0], dy = z[1] - a[1], q = flat.includes(i) ? 0 : b;
      const cx = (a[0] + z[0]) / 2 + dy * q * 2, cy = (a[1] + z[1]) / 2 - dx * q * 2;
      for (let j = 0; j < 12; j++) { const t = j / 12, u = 1 - t; o.push([u * u * a[0] + 2 * u * t * cx + t * t * z[0], u * u * a[1] + 2 * u * t * cy + t * t * z[1]]); } }); o.push(o[0]); return o; };
    // the frame and curtains
    s += line([[60, 200], [790, 200], [790, 1018], [60, 1018]], { w: WT.edge, close: true, soft: false }) + line([[110, 260], [720, 260], [720, 900], [110, 900]], { w: WT.bold, close: true, soft: false });
    let v = [[60, 200]]; for (let x = 60; x < 790; x += 73) v.push(...earc(x + 36.5, 262, 36.5, 30, 180, 0, 12));
    v.push([790, 200]); s += solid(v, { w: WT.bold });
    // clouds on strings
    const strip = (x, y, w, h) => line([[x + 30, 290], [x + 30, y - h / 2]], { w: WT.small, soft: false }) + line([[x + w - 30, 290], [x + w - 30, y - h / 2]], { w: WT.small, soft: false }) +
      solid(puff([[x, y], [x + w * 0.22, y - h], [x + w * 0.5, y - h * 0.7], [x + w * 0.76, y - h], [x + w, y], [x + w * 0.66, y + 8], [x + w * 0.33, y + 8]], 0.18, [4, 5, 6]), { w: WT.bold });
    s += strip(160, 380, 230, 40) + strip(450, 440, 220, 38) + strip(210, 520, 190, 32);
    // the sun going under the sea, lighting the clouds from below
    s += line(earc(415, 720, 105, 105, 180, 360, 40), { w: WT.edge });
    [[205, 600, 250, 640], [285, 560, 325, 625], [415, 535, 415, 590], [525, 560, 500, 615], [610, 610, 560, 645]].forEach(([a, b, c, d]) => s += line([[c, d], [a, b]], { w: WT.part, soft: false }));
    [720, 752, 790].forEach((y, i) => s += line(smooth([[110, y], [200, y - 8 - i], [290, y], [380, y - 8], [470, y], [560, y - 8], [640, y], [720, y - 6]]), { w: i ? WT.part : WT.bold }));
    // the crank that lowers it
    s += line([[522, 718], [670, 835]], { w: WT.part, dash: "10 8", soft: false }) + solid(gearPts(720, 860, 56, 10), { w: WT.bold }) + solid(circ(720, 860, 12, 16), { w: WT.part });
    s += line([[720, 860], [752, 832], [775, 840]], { w: WT.edge, soft: false });
    // one actor already on the stage: a cat
    s += solid(smooth([[190, 900], [185, 845], [210, 810], [200, 760], [218, 775], [238, 773], [254, 757], [252, 805], [270, 850], [268, 900], [190, 900]]), { w: WT.edge });
    s += line(smooth([[266, 892], [305, 885], [312, 850], [298, 835]]), { w: WT.edge });
    s += dotted([[470, 900], [470, 835]], 15, 2.4);
    return s;
  }
};
