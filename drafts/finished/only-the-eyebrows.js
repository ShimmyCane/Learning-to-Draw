// Only the Eyebrows. A portrait gallery: four identical sitters, only their eyebrows still to be painted.
module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "Only the Eyebrows", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(T(p), Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(T(p), Object.assign({ w }, o));
    const hard = { soft: false };
    const C = (x, y, r, w = WT.small) => S(k.circ(x, y, r), w);
    const E = (x, y, rx, ry, w = WT.small, a0 = 0, a1 = 360) => S(k.earc(x, y, rx, ry, a0, a1), w);
    const R = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
    const at = (cx, cy) => pts => pts.map(p => [cx + p[0], cy + p[1]]);
    const both = half => half.concat(half.slice(1, -1).reverse().map(p => [-p[0], p[1]]));   // mirror a right half

    // T maps the face and floor drawings to a bigger or smaller size without changing line weights
    let T = p => p;
    const zoom = (cx, cy, z) => p => p.map(([x, y]) => [cx + (x - cx) * z, cy + (y - cy) * z]);
    const dot = (x, y, r, c) => { const [p] = T([[x, y]]); return k.dot(p[0], p[1], r, c); };

    // ---- one sitter: always exactly the same ----
    const face = (cx, ey) => {
      const P = at(cx, ey);
      let o = "";
      // shoulders and collar
      o += S(P([[-66, 92], [-62, 74], [-44, 62], [-20, 58], [20, 58], [44, 62], [62, 74], [66, 92]]), WT.part);
      o += S(P([[-13, 40], [13, 40], [15, 66], [-15, 66]]), WT.part, hard);
      // ruffled collar
      const ruff = [];
      for (let i = 0; i <= 8; i++) { const x = -40 + i * 10, y = 66 + 9 * Math.sin(i / 8 * Math.PI); ruff.push([x, y]); if (i < 8) ruff.push([x + 5, y + 8]); }
      o += S(P([[-34, 58], [0, 62], [34, 58]].concat(ruff.reverse())), WT.small);
      // the hair behind: a full, soft bob down past the ears
      o += S(P(both([[0, -76], [28, -73], [48, -61], [55, -38], [57, -10], [62, 14], [60, 30], [66, 40], [52, 40], [40, 30], [30, 0]])), WT.part);
      // ears
      [-1, 1].forEach(d => { o += E(cx + d * 48, ey + 7, 9, 13, WT.part) + L(P([[d * 49, 0], [d * 53, 6], [d * 49, 13]]), WT.fine); });
      // head
      o += S(P(both([[0, -68], [26, -65], [43, -50], [49, -24], [47, 2], [41, 22], [28, 40], [13, 50], [0, 52]])), WT.bold);
      // hair: a side parting and two swept locks, kept high so the forehead stays free
      o += S(P([[-50, -18], [-55, -46], [-44, -68], [-22, -80], [4, -83], [30, -78], [48, -64], [56, -42], [51, -18], [46, -40], [36, -52], [22, -55], [30, -46], [12, -52], [-4, -60], [-12, -70], [-18, -58], [-30, -52], [-44, -42]]), WT.part);
      o += L(P([[-13, -70], [-26, -66], [-39, -52]]), WT.fine) + L(P([[-9, -76], [10, -68], [34, -62], [47, -44]]), WT.fine) + L(P([[0, -61], [16, -59], [30, -55]]), WT.fine) + L(P([[-20, -74], [-40, -62], [-48, -42]]), WT.fine);
      // eyes: lids, iris, a glint
      [-1, 1].forEach(d => {
        o += S(P([[d * 8, 1], [d * 14, -6], [d * 22, -7], [d * 30, -4], [d * 34, 2], [d * 28, 7], [d * 20, 9], [d * 12, 6], [d * 8, 1]]), WT.small);
        o += dot(cx + d * 20, ey + 1, 9, k.INK) + dot(cx + d * 20 - 1.8, ey - 1.2, 2.8, "#fff");
      });
      // nose, mouth, chin, cheeks
      o += L(P([[-1, 6], [-3, 15], [-7, 21], [-3, 25], [3, 24]]), WT.small);
      o += L(P([[-13, 35], [-6, 37.5], [6, 37.5], [13, 35]]), WT.part) + L(P([[-5, 43], [0, 44], [5, 43]]), WT.fine);
      [-1, 1].forEach(d => [0, 5, 10].forEach(i => { o += L(P([[d * (25 + i), 19], [d * (22 + i), 24]]), WT.fine, { c: k.PREV }); }));
      return o;
    };

    const FW = 369, FH = 328;

    // ---- four kinds of frame, each with a brass plate to name the sitter ----
    const frame = (x, y, type) => {
      const w = FW, h = FH, cx = x + w / 2;
      let o = "";
      const shape = g => {
        const a = x + g, b = x + w - g, t = y + g, u = y + h - g;
        if (type === 0) return [[a, t], [b, t], [b, u], [a, u]];
        if (type === 1) return [[a, u], [a, t + 78]].concat(k.earc(cx, t + 78, w / 2 - g, 78, 180, 360), [[b, t + 78], [b, u]]);
        const c = 30 - g * 0.4; return [[a + c, t], [b - c, t], [b, t + c], [b, u - c], [b - c, u], [a + c, u], [a, u - c], [a, t + c]];
      };
      o += S(shape(0), WT.bold, hard) + L(shape(5), WT.fine, { close: true, soft: false }) + S(shape(12), WT.part, hard);
      if (type === 0) [[8, 8], [w - 8, 8], [8, h - 8], [w - 8, h - 8]].forEach(([a, b]) => { o += C(x + a, y + b, 9) + dot(x + a, y + b, 2.5, k.INK); });
      if (type === 1) o += C(cx, y + 8, 9, WT.part) + dot(cx, y + 8, 2.5, k.INK);
      if (type === 2) [[14, 14], [w - 14, 14], [14, h - 14], [w - 14, h - 14]].forEach(([a, b]) => { o += S(k.gearPts(x + a, y + b, 9, 8), WT.small, hard) + C(x + a, y + b, 3.5, WT.fine); });
      return o;
    };
    const plate = (x, y) => {
      const cx = x + FW / 2, b = y + FH;
      return S([[cx - 58, b - 16], [cx + 58, b - 16], [cx + 66, b - 6], [cx + 58, b + 4], [cx - 58, b + 4], [cx - 66, b - 6]], WT.part, hard) + dot(cx - 54, b - 6, 2.5, k.INK) + dot(cx + 54, b - 6, 2.5, k.INK);
    };

    // ---- the brows: two painted, one to trace ----
    const brows = (cx, ey, kind) => {
      const P = at(cx, ey);
      let o = "";
      [-1, 1].forEach(d => {
        const M = pts => P(pts.map(p => [d * p[0], p[1]]));
        if (kind === "worried") o += S(M([[6, -34], [14, -32], [24, -24], [36, -20], [39, -15], [26, -17], [14, -23], [5, -28], [6, -34]]), WT.bold) + L(M([[10, -30], [20, -23], [32, -18]]), WT.fine);
        if (kind === "cross") {
          o += S(M([[5, -13], [11, -23], [18, -22], [22, -30], [28, -27], [35, -36], [37, -29], [44, -30], [40, -20], [26, -15], [5, -9]]), WT.bold);
          [[13, -17], [23, -20], [32, -24]].forEach(([a, b]) => { o += L(M([[a, b], [a + 6, b - 4]]), WT.fine); });
        }
        if (kind === "trace") o += L(M([[8, -24], [14, -33], [23, -37], [32, -33], [39, -24]]), WT.edge, { c: k.TRACE, dash: "10 9" });
      });
      return o;
    };

    // four big portraits: one painted, one to trace, one with dots, one all yours
    const types = [0, 1, 2, 0];
    for (let i = 0; i < 4; i++) {
      const x = 52 + (i % 2) * (FW + 8), y = 194 + Math.floor(i / 2) * (FH + 12), cx = x + FW / 2, ey = y + 157;
      s += frame(x, y, types[i]);
      T = zoom(cx, ey, 1.66);
      s += face(cx, ey);
      if (i === 0) s += brows(cx, ey, "cross");
      if (i === 1) s += brows(cx, ey, "trace");
      if (i === 2) [-38, -23, -9, 9, 23, 38].forEach(dx => { s += dot(cx + dx, ey - (Math.abs(dx) === 23 ? 33 : 24), 3.5, k.TRACE); });
      T = p => p;
      s += plate(x, y);
    }

    // ---- the gallery floor ----
    const FL = 988;
    s += L([[50, FL], [800, FL]], WT.part, hard);
    [90, 250, 420, 590, 750].forEach(x => { s += L([[x, FL], [x + (x - 425) * 0.06, 1018]], WT.fine, { soft: false, c: k.PREV }); });
    T = zoom(425, 1014, 0.68);

    // a gear lift that raises the painter
    const lx = 130, ly = 954;
    s += S(R(lx - 66, 990, 140, 14), WT.part, hard);
    s += L([[lx - 46, 990], [lx + 46, ly]], WT.bold) + L([[lx + 46, 990], [lx - 46, ly]], WT.bold) + C(lx, 972, 5);
    s += S(R(lx - 60, ly - 10, 120, 12), WT.part, hard);
    s += S(k.gearPts(lx + 66, 984, 17, 10), WT.part, hard) + C(lx + 66, 984, 7) + L([[lx + 66, 984], [lx + 86, 966], [lx + 98, 966]], WT.bold, hard) + C(lx + 99, 966, 5);
    s += C(lx - 50, 1008, 9, WT.part) + C(lx + 56, 1008, 9, WT.part);

    // the painter mouse: smock, beret, long brush up to the frames
    const M = at(lx - 6, ly - 10);
    s += L(M([[-18, -10], [-42, -6], [-54, -22], [-46, -36], [-38, -30]]), WT.bold);                    // tail
    s += S(M([[-15, -12], [-6, -12], [-4, -4], [6, -1], [4, 1], [-17, 1]]), WT.part) + S(M([[5, -12], [15, -12], [18, -5], [28, -2], [26, 1], [6, 1]]), WT.part);
    s += S(M([[-12, -62], [10, -62], [19, -40], [25, -10], [0, -7], [-24, -10], [-19, -40]]), WT.bold);  // smock
    s += L(M([[-22, -20], [0, -17], [23, -20]]), WT.fine) + dot(lx - 6, ly - 56, 2, k.INK) + dot(lx - 6, ly - 45, 2, k.INK) + dot(lx - 6, ly - 34, 2, k.INK);
    // the brush, held in the raised paw
    s += S(k.ribbon(M([[32, -38], [50, -72], [68, -108]]), [3, 3, 3]), WT.small);
    s += S(M([[63, -104], [72, -100], [76, -108], [68, -113]]), WT.small, hard) + S(M([[68, -113], [76, -108], [82, -118], [82, -131], [74, -124]]), WT.part);
    s += S(k.ribbon(M([[10, -54], [26, -45], [40, -54]]), [7, 6, 4.5]), WT.part) + C(lx + 34, ly - 65, 6, WT.part);
    // palette in the other paw
    s += S(k.ribbon(M([[-12, -52], [-24, -38], [-30, -30]]), [7, 6, 4.5]), WT.part);
    s += E(lx - 46, ly - 38, 23, 16, WT.part) + C(lx - 36, ly - 33, 4, WT.fine) + [[-58, -42], [-50, -48], [-39, -47], [-56, -32]].map(([a, b]) => C(lx + a, ly + b, 3.5, WT.fine)).join("") + C(lx - 31, ly - 40, 5.5);
    // head
    s += C(lx - 27, ly - 100, 15, WT.part) + C(lx - 27, ly - 100, 8, WT.fine) + C(lx + 13, ly - 104, 15, WT.part) + C(lx + 13, ly - 104, 8, WT.fine);
    s += S(M([[-18, -96], [-2, -101], [12, -94], [22, -82], [36, -76], [30, -68], [14, -62], [-4, -60], [-18, -68], [-23, -84]]), WT.bold);
    s += dot(lx + 30, ly - 86 - 0, 4.5, k.INK) + dot(lx + 4, ly - 90, 3.4, k.INK) + L(M([[7, -102], [14, -104], [19, -99]]), WT.bold);
    s += L(M([[18, -71], [24, -69], [29, -71]]), WT.small) + L(M([[25, -74], [46, -70]]), WT.fine) + L(M([[24, -72], [42, -62]]), WT.fine);
    s += S(M([[-24, -96], [-20, -108], [-6, -112], [8, -106], [8, -100], [-8, -100]]), WT.part) + L(M([[-9, -112], [-8, -118]]), WT.part);

    // a table with a tray of spare eyebrows
    const tx = 396;
    s += S(R(tx - 96, 962, 12, 46), WT.part, hard) + S(R(tx + 84, 962, 12, 46), WT.part, hard);
    s += S([[tx - 112, 952], [tx + 112, 952], [tx + 112, 966], [tx - 112, 966]], WT.bold, hard);
    s += S([[tx - 90, 874], [tx + 90, 874], [tx + 104, 950], [tx - 104, 950]], WT.bold, hard) + L([[tx - 82, 882], [tx + 82, 882], [tx + 93, 942], [tx - 93, 942], [tx - 82, 882]], WT.fine, hard);
    const pair = (x, y, fn) => [-1, 1].map(d => fn(pts => pts.map(p => [x + d * p[0], y + p[1]]))).join("");
    s += pair(tx - 45, 900, Q => S(Q([[4, 4], [14, -7], [28, -3], [34, 6], [25, 2], [14, 1]]), WT.part));
    s += pair(tx + 45, 900, Q => L(Q([[4, 3], [10, -5], [17, 2], [24, -6], [32, 2]]), WT.bold, hard));
    s += pair(tx - 45, 924, Q => L(Q([[4, 2], [12, -3], [20, 3], [28, -2], [34, 1]]), WT.bold));
    s += pair(tx + 45, 924, Q => S(Q([[4, 0], [9, -7], [13, -3], [19, -9], [23, -3], [30, -7], [34, 2], [22, 5], [10, 5]]), WT.part));
    s += L([[tx, 884], [tx, 940]], WT.fine, hard);

    // jar of brushes
    const jx = 548;
    [[-14, -70, -7], [2, -84, 1], [15, -66, 6]].forEach(([dx, dy, a]) => { s += L([[jx + a, 970], [jx + dx, 996 + dy]], WT.part) + S([[jx + dx - 4, 996 + dy], [jx + dx - 2, 982 + dy], [jx + dx + 2, 976 + dy], [jx + dx + 5, 987 + dy], [jx + dx + 3, 996 + dy]], WT.small); });
    s += S([[jx - 19, 962], [jx + 19, 962], [jx + 17, 1002], [jx - 17, 1002]], WT.part, hard) + E(jx, 962, 19, 5) + L([[jx - 18, 978], [jx, 982], [jx + 18, 978]], WT.fine);

    // a cat on a stool who has its own opinion
    const kx = 680;
    s += S(R(kx - 54, 988, 10, 22), WT.part, hard) + S(R(kx + 44, 988, 10, 22), WT.part, hard) + S(R(kx - 66, 974, 132, 16), WT.bold, hard);
    const Q = at(kx, 974);
    s += S(k.ribbon(Q([[28, -10], [56, -8], [80, -22], [84, -48], [72, -60]]), [10, 9, 8, 7, 5]), WT.part);
    s += S(Q([[-32, 0], [-40, -20], [-30, -46], [-18, -62], [18, -62], [32, -46], [44, -22], [36, 0]]), WT.bold);
    s += L(Q([[18, -2], [14, -22], [30, -34], [40, -26]]), WT.part);
    [-12, 12].forEach(dx => { s += S(Q([[dx - 6, -34], [dx + 6, -34], [dx + 6, -10], [dx + 10, -4], [dx + 7, 1], [dx - 7, 1], [dx - 10, -4], [dx - 6, -10]]), WT.part) + L(Q([[dx - 3, 0], [dx - 3, -5]]), WT.fine) + L(Q([[dx + 3, 0], [dx + 3, -5]]), WT.fine); });
    [-1, 1].forEach(d => { s += S(Q([[d * 34, -94], [d * 33, -128], [d * 8, -108]]), WT.bold, hard) + L(Q([[d * 29, -103], [d * 29, -118], [d * 17, -108]]), WT.fine, hard); });
    s += S(Q([[-30, -100], [-17, -109], [0, -111], [17, -109], [30, -100], [35, -86], [38, -73], [30, -70], [33, -63], [20, -60], [0, -55], [-20, -60], [-33, -63], [-30, -70], [-38, -73], [-35, -86]]), WT.bold);
    s += L(Q([[-5, -109], [-3, -101]]), WT.small) + L(Q([[3, -110], [3, -100]]), WT.small);
    [-1, 1].forEach(d => { s += E(kx + d * 13, 974 - 84, 8, 7) + dot(kx + d * 13, 974 - 87, 4, k.INK); [0, 1, 2].forEach(i => { s += L(Q([[d * 16, -72 + i * 4], [d * 50, -78 + i * 9]]), WT.fine); }); });
    s += L(Q([[-22, -99], [-13, -100], [-5, -96]]), WT.bold) + L(Q([[5, -103], [13, -109], [22, -105]]), WT.bold);      // one brow up
    s += S(Q([[-5, -75], [5, -75], [0, -69]]), WT.small, hard) + L(Q([[-9, -64], [-4, -62], [0, -68], [4, -62], [9, -64]]), WT.small);
    return s;
  }
};
