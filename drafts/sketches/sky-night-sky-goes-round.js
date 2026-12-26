/* The Sky Goes Round (rough sketch). Real northern stars turn about the Pole Star above a lighthouse; the child sweeps each one's arc. */
/* Star positions: Generate Clouds js/skyview/catalog.js (from d3-celestial, BSD-3, Olaf Frohn). */
module.exports = {
  rc: { cat: "K", type: 264, level: 2, title: "The Sky Goes Round", how: "", inspired: "Generate Clouds" },
  draw(k) {
    const { line, solid, circ, earc, starPts, dot, dotted, WT, INK } = k;
    let s = "";
    const cx = 425, cy = 478, S = 7.2;
    // [RA, Dec]: the Dipper, then Cassiopeia, then Kochab
    const dip = [[206.89, 49.31], [200.98, 54.93], [193.51, 55.96], [183.86, 57.03], [178.46, 53.69], [165.46, 56.38], [165.93, 61.75]];
    const cas = [[28.6, 63.67], [21.45, 60.24], [14.18, 60.72], [10.13, 56.54], [2.29, 59.15]];
    const extra = [[222.68, 74.16]];
    const pos = ([ra, dec]) => { const r = (90 - dec) * S, a = (95 - ra); return { r, a, p: [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)] }; };
    const arc = (st, sweep) => { const o = []; for (let i = 0; i <= 40; i++) { const a = (st.a + sweep * i / 40) * Math.PI / 180; o.push([cx + st.r * Math.cos(a), cy - st.r * Math.sin(a)]); } return o; };

    const all = dip.concat(cas, extra).map(pos);
    all.forEach((st, i) => {
      const done = i === 0 || i === 6 || i === 9 || i === 12;
      s += line(arc(st, done ? 80 : 14), { w: done ? WT.bold : WT.part });
      if (!done) { const q = arc(st, 80); s += dot(q[40][0], q[40][1], 3.5, INK); }
    });
    for (const g of [dip, cas]) s += line(g.map(x => pos(x).p), { w: WT.small, soft: false, dash: "3 9" });
    all.forEach(st => { s += solid(starPts(st.p[0], st.p[1], 13, 5.5), { w: WT.bold, soft: false }); });
    s += line(circ(cx, cy, 30), { w: WT.part }) + solid(starPts(cx, cy, 24, 7, 8), { w: WT.edge, soft: false });

    // the sea and a lighthouse under the still star
    s += line([[50, 935], [130, 920], [210, 937], [290, 922], [350, 936]], { w: WT.bold });
    s += line([[500, 936], [570, 920], [650, 937], [730, 922], [800, 934]], { w: WT.bold });
    for (const [x, y] of [[90, 975], [230, 995], [590, 980], [720, 1000]]) s += line([[x - 36, y], [x - 12, y - 10], [x + 12, y], [x + 36, y - 10]], { w: WT.part });
    s += solid([[375, 1012], [398, 870], [452, 870], [475, 1012]], { w: WT.edge, soft: false });
    s += line([[388, 932], [462, 932]], { w: WT.part, soft: false });
    s += solid([[388, 870], [462, 870], [462, 858], [388, 858]], { w: WT.bold, soft: false });
    s += solid([[402, 858], [402, 825], [448, 825], [448, 858]], { w: WT.bold, soft: false }) + line([[425, 825], [425, 858]], { w: WT.part, soft: false });
    s += solid([[394, 825], [425, 796], [456, 825]], { w: WT.bold, soft: false });
    s += solid(earc(425, 985, 14, 27, 180, 360, 16).concat([[439, 1012], [411, 1012]]), { w: WT.part, soft: false });
    return s;
  }
};
