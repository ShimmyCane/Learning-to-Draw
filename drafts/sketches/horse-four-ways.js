module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "Horse, Four Ways", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    let s = "";
    const W = k.WT;
    const STAND = { fl: [[128,128],[126,172],[122,206]], fl2: [[140,126],[146,170],[156,204]], hl: [[74,128],[70,172],[68,206]], hl2: [[60,126],[50,170],[42,200]] };
    const JUMP = { fl: [[130,126],[156,140],[180,122]], fl2: [[142,124],[168,128],[192,110]], hl: [[74,128],[50,146],[26,148]], hl2: [[62,124],[38,116],[20,124]] };
    // one horse at (cx, cy), scale sc, turned by rot degrees about its middle (100, 110)
    const place = (cx, cy, sc, rot, pose) => {
      const a = rot * Math.PI / 180;
      const T = ([x, y]) => { const dx = x - 100, dy = y - 110; return [cx + sc * (dx * Math.cos(a) - dy * Math.sin(a)), cy + sc * (dx * Math.sin(a) + dy * Math.cos(a))]; };
      const E = (x, y, rx, ry) => k.earc(x, y, rx, ry, 0, 360, 40).map(T);
      const R = (keys, widths) => k.ribbon(keys.map(T), widths.map(v => v * sc));
      const shapes = [
        ["tail", R([[42,102],[24,124],[14,152]], [7,5,2])],
        ["hl2", R(pose.hl2, [9,7,5])], ["fl2", R(pose.fl2, [9,7,5])],
        ["body", E(100, 110, 62, 30)],
        ["hl", R(pose.hl, [10,8,6])], ["fl", R(pose.fl, [10,8,6])],
        ["neck", R([[132,100],[150,72],[166,40]], [20,13,9])],
        ["head", E(176, 34, 20, 13)]
      ];
      return { T, shapes, sc };
    };
    // 1 three circles, 2 stick frame, 3 silhouette, 4 finished
    const rows = [300, 490, 680, 860];
    const circ = place(230, rows[0], 0.85, 0, STAND);
    s += k.line(k.circ(...circ.T([100, 110]), 42 * 0.85), { w: W.edge });
    s += k.line(k.circ(...circ.T([146, 90]), 24 * 0.85), { w: W.edge });
    s += k.line(k.circ(...circ.T([176, 34]), 16 * 0.85), { w: W.edge });
    const st = place(230, rows[1], 0.85, 0, STAND);
    s += k.line([st.T([60,110]), st.T([100,110]), st.T([146,92])], { w: W.edge, soft: false });
    s += k.line([st.T([146,92]), st.T([176,34])], { w: W.edge, soft: false });
    [STAND.fl, STAND.fl2, STAND.hl, STAND.hl2].forEach(leg => { s += k.line(leg.map(st.T), { w: W.edge, soft: false }); });
    s += k.line([st.T([42,102]), st.T([14,152])], { w: W.edge, soft: false });
    const sil = place(230, rows[2], 0.85, 0, STAND);
    sil.shapes.forEach(([, pts]) => { s += k.solid(pts, { w: W.edge }); });
    const fin = place(230, rows[3], 0.85, 0, STAND);
    fin.shapes.forEach(([, pts]) => { s += k.solid(pts, { w: W.edge }); });
    s += k.dot(...fin.T([184, 30]), 4, k.INK);
    s += k.line([fin.T([132,96]), fin.T([150,70]), fin.T([168,44])], { w: W.part, soft: false });
    [STAND.fl, STAND.hl].forEach(leg => { s += k.dot(...fin.T(leg[2]), 5, k.INK); });
    [1, 2, 3, 4].forEach((n, i) => { s += k.text(64, rows[i] + 10, String(n), { size: 40, anchor: "middle", font: "gear", weight: 700 }); });
    // the next horse, jumping: a dashed outline to draw over
    const jump = place(600, 560, 1.7, -12, JUMP);
    jump.shapes.forEach(([, pts]) => { s += k.trace(pts); });
    s += k.dot(...jump.T([100, 110]), 6, k.TRACE);
    return s;
  }
};
