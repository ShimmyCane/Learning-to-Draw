// Ears Like a Bow (rough). An archer shoots with its own ears. The child draws where the arrow lands.
module.exports = {
  rc: { cat: "K", type: 282, level: 1, title: "Ears Like a Bow", how: "", inspired: "Expansion Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, starPts, gearPts, WT, INK } = k;
    let s = "";
    const A = 32 * Math.PI / 180, C = [300, 640], R = (x, y) => [C[0] + x * Math.cos(A) - y * Math.sin(A), C[1] + x * Math.sin(A) + y * Math.cos(A)], M = a => a.map(p => R(...p));
    // the arrow goes behind the head
    s += line(M([[0, 180], [0, -176]]), { w: WT.edge, soft: false }) + solid(M([[-15, -170], [0, -212], [15, -170]]), { w: WT.bold, soft: false });
    // body, tail, feet
    s += solid(smooth([[130, 915], [140, 880], [174, 878], [188, 910], [168, 940], [138, 940], [130, 915]]), { w: WT.bold });
    s += solid(smooth([[180, 985], [164, 900], [190, 800], [260, 740], [350, 770], [404, 870], [400, 985]]).concat([[180, 985]]), { w: WT.edge });
    for (const x of [220, 358]) s += solid(smooth([[x - 62, 984], [x - 58, 948], [x, 934], [x + 64, 950], [x + 68, 984]]).concat([[x - 62, 984]]), { w: WT.edge });
    // the string, drawn back from ear tip to ear tip, with the feathered end of the arrow
    s += line(M([[0, 92], [0, 180]]), { w: WT.edge, soft: false });
    s += line(M([[-206, 36], [0, 180], [206, 36]]), { w: WT.bold, soft: false });
    for (const y of [176, 160, 144]) s += line(M([[-13, y + 12], [0, y], [13, y + 12]]), { w: WT.part, soft: false });
    // the ears are the bow
    for (const i of [-1, 1]) s += solid(M(ribbon([[i * 24, -60], [i * 90, -142], [i * 176, -96], [i * 208, 44]], [22, 32, 27, 3])), { w: WT.edge }) + line(M(smooth([[i * 52, -96], [i * 98, -140], [i * 170, -94], [i * 196, -20]])), { w: WT.part });
    // head, looking along the arrow
    s += solid(M(smooth([[-98, 20], [-84, -50], [0, -82], [84, -50], [98, 20], [64, 84], [0, 100], [-64, 84], [-98, 20]])), { w: WT.edge });
    for (const x of [-42, 42]) { const e = R(x, -6), q = R(x, -17); s += solid(circ(e[0], e[1], 21), { w: WT.bold }) + dot(q[0], q[1], 8, INK); }
    s += solid(M(smooth([[-14, 26], [14, 26], [0, 42], [-14, 26]])), { w: WT.bold }) + line(M(smooth([[-26, 54], [-10, 62], [0, 42]])), { w: WT.bold }) + line(M(smooth([[0, 42], [10, 62], [26, 54]])), { w: WT.bold });
    for (const i of [-1, 1]) for (const d of [0, 16]) s += line(M([[i * 50, 38 + d], [i * 90, 32 + d * 1.5]]), { w: WT.small });
    // the arm that pulls
    const n = R(0, 176);
    s += solid(ribbon([[330, 820], [300, 866], [240, 850], [n[0] + 8, n[1] + 10]], [22, 23, 20, 15]), { w: WT.edge, close: false }) + solid(circ(n[0], n[1], 20), { w: WT.edge });
    // the flight, to an open place
    s += dotted(smooth([R(0, -236), [510, 320], [610, 300], [690, 390], [728, 540], [736, 700]]), 20, 2.6);
    s += line(smooth([[440, 986], [520, 940], [610, 950], [700, 900], [798, 920]]), { w: WT.bold }) + line([[55, 988], [440, 988]], { w: WT.part });
    return s;
  }
};
