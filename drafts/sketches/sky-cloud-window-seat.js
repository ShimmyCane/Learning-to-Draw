/* Window Seat (rough). Out of an aeroplane window the clouds are a country, and our own shadow rides on them inside a ring of light. */
module.exports = {
  rc: { cat: "K", type: 255, level: 1, title: 'Window Seat', how: "", inspired: "Generate Clouds" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, gearPts, starPts, heartPts, dotted, dot, text, INK, PREV, WT } = k;
    let s = "";
    // a cloud edge: a bump between each pair of points (go clockwise); b = how round each bump is
    const puff = (p, b = 0.32, flat = []) => { const o = []; p.forEach((a, i) => { const z = p[(i + 1) % p.length], dx = z[0] - a[0], dy = z[1] - a[1], q = flat.includes(i) ? 0 : b;
      const cx = (a[0] + z[0]) / 2 + dy * q * 2, cy = (a[1] + z[1]) / 2 - dx * q * 2;
      for (let j = 0; j < 12; j++) { const t = j / 12, u = 1 - t; o.push([u * u * a[0] + 2 * u * t * cx + t * t * z[0], u * u * a[1] + 2 * u * t * cy + t * t * z[1]]); } }); o.push(o[0]); return o; };
    const win = (x0, y0, x1, y1, r) => [...earc(x0 + r, y0 + r, r, r, 180, 270, 20), ...earc(x1 - r, y0 + r, r, r, 270, 360, 20), ...earc(x1 - r, y1 - r, r, r, 0, 90, 20), ...earc(x0 + r, y1 - r, r, r, 90, 180, 20), [x0, y0 + r]];
    s += line(win(55, 192, 795, 1018, 260), { w: WT.edge }) + line(win(90, 228, 760, 982, 230), { w: WT.bold });
    // far cloud horizon
    s += line(puff([[91, 480], [170, 462], [260, 478], [330, 466], [420, 482]], 0.2).slice(0, -13), { w: WT.part });
    // a tower of cloud
    s += line(puff([[520, 640], [540, 545], [505, 480], [560, 430], [550, 360], [630, 330], [690, 380], [680, 450], [735, 510], [720, 590], [759, 640]], 0.28).slice(0, -13), { w: WT.edge });
    // the near cloud land
    s += line(puff([[91, 690], [160, 640], [260, 665], [350, 620], [450, 660], [540, 630], [650, 670], [759, 625]], 0.22).slice(0, -13), { w: WT.edge });
    s += line(puff([[140, 910], [230, 870], [320, 895], [400, 860]], 0.22).slice(0, -13), { w: WT.bold });
    // our shadow, ringed
    [82, 64].forEach(r => s += line(earc(555, 800, r * 1.35, r, 0, 360, 60), { w: WT.part }));
    s += solid(smooth([[500, 815], [545, 795], [540, 760], [556, 758], [575, 790], [610, 788], [614, 802], [575, 808], [560, 840], [546, 838], [548, 812], [505, 826], [500, 815]]), { w: WT.bold });
    // one tent on the cloud, a ladder begun
    s += solid([[190, 648], [235, 575], [285, 660]], { w: WT.bold, soft: false }) + line([[235, 575], [235, 653]], { w: WT.part, soft: false }) + line([[235, 575], [235, 550], [262, 560], [235, 570]], { w: WT.part, soft: false });
    s += dotted([[355, 622], [355, 500]], 15, 2.4) + dotted([[395, 638], [395, 500]], 15, 2.4) + line([[355, 600], [395, 606]], { w: WT.part });
    return s;
  }
};
