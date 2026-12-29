/* Who Lives in the Rocket?: developed to 50% from riffs/fs-rocket-c. */
module.exports = {
  rc: { cat: "K", type: 94, level: 2, title: "Who Lives in the Rocket?", how: "", inspired: "Learning to Draw: Dot-to-dot rocket" },
  draw(k) {
    const { WT, INK, GUIDE, PREV } = k;
    const cr = (p, closed, n = 12) => {                       // smooth curve through the points
      const g = i => closed ? p[(i + p.length) % p.length] : p[Math.max(0, Math.min(p.length - 1, i))], o = [];
      for (let i = 0; i < (closed ? p.length : p.length - 1); i++) for (let j = 0; j < n; j++) {
        const t = j / n, a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2);
        o.push([0, 1].map(q => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t)));
      }
      o.push(closed ? o[0] : p[p.length - 1]);
      return o;
    };
    const raw = (p, o) => k.line(p, Object.assign({ soft: false }, o));
    const L = (p, w = WT.part, o = {}) => raw(p.length > 2 ? cr(p, false) : p, Object.assign({ w }, o));
    const S = (p, w = WT.edge) => raw(cr(p, true), { w, close: true, fill: "#fff" });
    const P = (p, w = WT.edge) => raw(p, { w, close: true, fill: "#fff" });
    const E = (x, y, rx, ry, w = WT.edge) => P(k.earc(x, y, rx, ry, 0, 360, 64), w);
    const C = (x, y, r, w = WT.edge) => E(x, y, r, r, w);
    let s = "";

    const X = 425, mir = p => p.map(q => [2 * X - q[0], q[1]]);
    // flames and fins first
    for (const [x, len] of [[340, 80], [425, 108], [510, 80]]) {
      s += S([[x - 24, 900], [x - 36, 940], [x - 16, 968], [x, 905 + len], [x + 16, 968], [x + 36, 940], [x + 24, 900]], WT.bold);
      s += L([[x - 12, 915], [x - 14, 940], [x, 862 + len], [x + 14, 940], [x + 12, 915]], WT.small);
    }
    const fin = [[252, 760], [190, 810], [140, 880], [125, 985], [185, 930], [240, 912], [300, 900]];
    s += S(fin, WT.edge) + S(mir(fin), WT.edge);
    // the hull: straight from the shoulders, drawing in to the tail
    const wall = cr([[245, 520], [245, 620], [246, 720], [253, 820], [275, 900]], false, 20);
    s += P(wall.concat(mir(wall).reverse()));
    const wx = y => wall.reduce((b, p) => Math.abs(p[1] - y) < Math.abs(b[1] - y) ? p : b)[0];
    // two floors, each with a ladder hatch, and a ladder up into the nose
    for (const y of [650, 790]) for (const d of [0, 10]) {
      s += raw([[wx(y + d), y + d], [312, y + d]], { w: WT.bold }) + raw([[378, y + d], [850 - wx(y + d), y + d]], { w: WT.bold });
    }
    for (const x of [325, 365]) s += raw([[x, 520], [x, 848]], { w: WT.part });
    for (let y = 534; y < 848; y += 24) s += raw([[325, y], [365, y]], { w: WT.part });
    // top room: a porthole to look out of, the rest is empty
    s += C(520, 582, 40, WT.bold) + C(520, 582, 30, WT.part);
    for (let a = 0; a < 8; a++) s += k.dot(520 + 35 * Math.cos(a * Math.PI / 4), 582 + 35 * Math.sin(a * Math.PI / 4), 2.2, INK);
    // middle room: the one who lives here, an octopus having cocoa
    const dx = p => p.map(q => [q[0] - 20, q[1]]);
    const arm = p => { const q = dx(p), e = q[q.length - 1]; return raw(k.ribbon(q, [12, 9, 7, 5]), { w: WT.bold, close: true, fill: "#fff" }) + C(e[0], e[1], 5.5, WT.bold) + k.dot(e[0], e[1], 4.4, "#fff"); };
    s += arm([[462, 752], [430, 778], [398, 782], [392, 762]]) + arm([[470, 762], [462, 785], [435, 787], [425, 775]]) + arm([[520, 762], [530, 785], [556, 786], [566, 774]]) + arm([[530, 752], [560, 772], [586, 774], [588, 754]]) + arm([[488, 764], [484, 782], [494, 788], [506, 780]]);
    s += S(dx([[455, 752], [445, 715], [457, 678], [497, 664], [537, 678], [549, 715], [538, 752], [497, 766]]), WT.edge);
    for (const x of [458, 496]) s += C(x, 712, 13, WT.part) + k.dot(x + 2, 714, 6, INK);
    s += L(dx([[484, 737], [497, 746], [510, 737]]), WT.bold);
    // arm holding the mug
    s += arm([[538, 740], [566, 744], [578, 728], [584, 718]]);
    s += P(dx([[570, 697], [600, 697], [597, 728], [573, 728]]), WT.bold) + L(dx([[600, 703], [612, 708], [598, 719]]), WT.part) + L(dx([[579, 690], [584, 680], [578, 672]]), WT.small) + L(dx([[591, 690], [596, 681], [591, 674]]), WT.small);
    // bottom room: fuel tank and a dial
    s += S([[462, 812], [520, 808], [578, 812], [590, 844], [578, 878], [520, 882], [462, 878], [450, 844]], WT.bold);
    for (const x of [482, 558]) s += L([[x, 810], [x + 5, 845], [x, 880]], WT.small);
    s += C(520, 845, 20, WT.part) + raw([[520, 845], [532, 833]], { w: WT.part }) + k.dot(520, 845, 3, INK);
    // the missing nose: an exact pointed dome, the same on both sides
    const R = 340, ox = 245 + R, top = Math.atan2(-300, X - ox) + 2 * Math.PI, left = [];
    for (let i = 0; i <= 6; i++) { const a = Math.PI + (top - Math.PI) * i / 6; left.push([ox + R * Math.cos(a), 520 + R * Math.sin(a)]); }
    const dots = left.concat(mir(left.slice(0, 6)).reverse());
    dots.forEach(([x, y], i) => {
      const side = i < 6 ? -1 : i > 6 ? 1 : 0;
      s += k.dot(x, y, 2.8, INK) + k.text(x + side * 18, y + (side ? 4 : -12), String(i + 1), { size: 15, anchor: "middle", font: "ui", weight: 600 });
    });
    return s;
  }
};
