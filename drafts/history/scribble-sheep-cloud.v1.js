// Scribble Sheep Cloud. A sheep so woolly she floats. Half her wool is curled; the rest is a plain white cloud.
module.exports = {
  rc: { cat: "K", type: 98, level: 1, title: "Scribble Sheep Cloud", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const H = { soft: false };
    const inside = (p, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
    // a cloud outline: round bumps between points on a ring
    const cloud = (pts, bulge) => { let o = []; pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); for (let j = 0; j < 10; j++) { const t = j / 10, h = Math.sqrt(Math.max(0, 1 - (2 * t - 1) ** 2)) * l * bulge; o.push([a[0] + dx * t + dy / l * h, a[1] + dy * t - dx / l * h]); } }); return o; };
    // one curl of wool
    const curl = (x, y, r = 15, turn = 0) => { const p = []; for (let i = 0; i <= 26; i++) { const t = i / 26, a = turn + t * Math.PI * 3.3, q = r * (1 - t * 0.72); p.push([x + q * Math.cos(a), y + q * Math.sin(a)]); } return L(p, WT.small); };

    // ---------- sky ----------
    s += S(k.circ(122, 250, 36), WT.bold);
    for (let a = 0; a < 360; a += 45) { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); s += L([[122 + c * 45, 250 + n * 45], [122 + c * 60, 250 + n * 60]], WT.part); }
    const bird = (x, y) => L(k.earc(x - 12, y, 12, 9, 190, 350, 8), WT.part) + L(k.earc(x + 12, y, 12, 9, 190, 350, 8), WT.part);
    s += bird(300, 228) + bird(352, 206) + bird(84, 660);

    // ---------- the land far below ----------
    s += S([[50, 880], [150, 832], [260, 856], [360, 900], [420, 940], [420, 1018], [50, 1018]], WT.part);
    s += S([[250, 1018], [330, 960], [430, 892], [560, 862], [690, 884], [800, 850], [800, 1018]], WT.bold);
    // a gear windmill
    s += S([[118, 848], [134, 760], [170, 760], [188, 844]], WT.bold, H) + S([[110, 762], [152, 724], [194, 762]], WT.bold, H) + S([[140, 846], [140, 818], [152, 806], [164, 818], [164, 846]], WT.part);
    for (let a = 20; a < 360; a += 90) { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180), P = (u, v) => [152 + c * u - n * v, 774 + n * u + c * v]; s += S([P(16, -3), P(78, -3), P(78, 18), P(26, 18)], WT.part, H) + L([P(44, -3), P(44, 18)], WT.fine) + L([P(61, -3), P(61, 18)], WT.fine); }
    s += S(k.gearPts(152, 774, 18, 10), WT.part, H) + S(k.circ(152, 774, 7), WT.small);
    // fence and flowers
    [236, 270, 304].forEach(x => { s += S([[x, 930], [x, 892], [x + 6, 884], [x + 12, 892], [x + 12, 930]], WT.part, H); });
    s += L([[224, 902], [328, 902]], WT.part) + L([[224, 918], [328, 918]], WT.part);
    [[90, 960], [190, 988], [380, 990], [760, 940]].forEach(([x, y]) => { s += L([[x, y], [x, y + 22]], WT.small); for (let a = 0; a < 360; a += 72) { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); s += S(k.circ(x + c * 8, y + n * 8, 6), WT.small); } s += S(k.circ(x, y, 5), WT.small); });

    // ---------- rain from the woolly half ----------
    [[190, 668], [262, 700], [334, 676], [228, 750], [306, 772], [370, 736]].forEach(([x, y]) => { s += S([[x, y - 18], [x + 7, y - 2], [x + 9, y + 6], [x, y + 13], [x - 9, y + 6], [x - 7, y - 2]], WT.part); });

    // ---------- dangling legs ----------
    [[250, 590, -14], [330, 620, 4], [480, 620, -4], [560, 596, 16]].forEach(([x, y, d]) => {
      s += S(k.ribbon([[x, y - 20], [x + d * 0.4, y + 34], [x + d, y + 70]], [15, 12, 10]), WT.bold);
      s += S([[x + d - 14, y + 64], [x + d + 14, y + 64], [x + d + 17, y + 90], [x + d + 3, y + 90], [x + d, y + 78], [x + d - 3, y + 90], [x + d - 17, y + 90]], WT.bold, H);
    });

    // ---------- the wool: one big cloud ----------
    const ring = [[120, 520], [100, 420], [168, 340], [270, 296], [390, 282], [510, 300], [604, 360], [640, 450], [620, 550], [530, 608], [420, 628], [300, 624], [200, 600]];
    const wool = cloud(ring, 0.3);
    s += S(wool, WT.edge);
    const core = cloud(ring, 0.1);
    for (let y = 290, row = 0; y < 630; y += 42, row++) for (let x = 100 + (row % 2) * 22; x < 390; x += 44) {
      const r = 18, ok = [[x - r, y], [x + r, y], [x, y - r], [x, y + r]].every(p => inside(p, core));
      if (ok && x + (y - 450) * 0.12 < 372) s += curl(x, y, r, (row + x) % 7);
    }
    s += curl(410, 374, 18, 4) + curl(420, 420, 18, 2);
    // tail
    s += S(cloud([[82, 470], [106, 448], [124, 478], [100, 500]], 0.36), WT.bold) + curl(103, 474, 13);

    // ---------- the head ----------
    const hx = 640, hy = 440;
    [-1, 1].forEach(d => { s += S([[hx + d * 56, hy - 36], [hx + d * 100, hy - 50], [hx + d * 140, hy - 26], [hx + d * 110, hy - 4], [hx + d * 66, hy - 8]], WT.bold) + L([[hx + d * 74, hy - 24], [hx + d * 100, hy - 30], [hx + d * 122, hy - 24]], WT.small); });
    s += S([[hx - 70, hy - 40], [hx - 40, hy - 82], [hx, hy - 90], [hx + 40, hy - 82], [hx + 70, hy - 40], [hx + 66, hy + 24], [hx + 44, hy + 74], [hx, hy + 92], [hx - 44, hy + 74], [hx - 66, hy + 24]], WT.edge);
    s += S(cloud([[hx - 56, hy - 58], [hx - 34, hy - 100], [hx + 4, hy - 112], [hx + 42, hy - 96], [hx + 56, hy - 58], [hx, hy - 52]], 0.3), WT.bold) + curl(hx - 22, hy - 80, 15) + curl(hx + 20, hy - 82, 15, 2);
    [-1, 1].forEach(d => { s += S(k.earc(hx + d * 30, hy - 14, 19, 22, 0, 360), WT.part) + k.dot(hx + d * 28, hy - 9, 11, k.INK) + k.dot(hx + d * 28 - 4, hy - 14, 4, "#fff") + L([[hx + d * 46, hy - 32], [hx + d * 58, hy - 40]], WT.small); });
    s += S([[hx - 12, hy + 34], [hx + 12, hy + 34], [hx, hy + 48]], WT.bold) + L([[hx, hy + 48], [hx, hy + 60]], WT.part) + L([[hx - 24, hy + 56], [hx - 12, hy + 66], [hx, hy + 60], [hx + 12, hy + 66], [hx + 24, hy + 56]], WT.part);

    // ---------- her lamb, hardly curled at all ----------
    const lx = 628, ly = 776;
    [-34, -10, 16, 40].forEach(a => { s += S(k.ribbon([[lx + a, ly + 30], [lx + a, ly + 84]], [6, 5]), WT.part) + L([[lx + a - 8, ly + 88], [lx + a + 8, ly + 88]], WT.edge); });
    s += S(cloud([[lx - 76, ly + 10], [lx - 56, ly - 40], [lx, ly - 54], [lx + 52, ly - 34], [lx + 66, ly + 18], [lx + 26, ly + 48], [lx - 40, ly + 46]], 0.26), WT.edge);
    s += curl(lx - 48, ly - 8, 14) + curl(lx - 46, ly + 24, 14, 2) + curl(lx - 14, ly - 26, 14, 4);
    const fx = lx + 72, fy = ly - 40;
    [-1, 1].forEach(d => { s += S([[fx + d * 24, fy - 16], [fx + d * 48, fy - 22], [fx + d * 58, fy - 6], [fx + d * 30, fy - 2]], WT.part); });
    s += S(k.earc(fx, fy, 34, 40, 0, 360), WT.bold) + k.dot(fx - 13, fy - 8, 6, k.INK) + k.dot(fx + 13, fy - 8, 6, k.INK) + S([[fx - 6, fy + 10], [fx + 6, fy + 10], [fx, fy + 17]], WT.part) + L([[fx - 10, fy + 24], [fx, fy + 28], [fx + 10, fy + 24]], WT.small);

    // ---------- a small cloud, waiting for wool ----------
    s += S(cloud([[636, 244], [666, 214], [716, 212], [756, 244], [712, 258], [668, 258]], 0.28), WT.bold) + curl(674, 236, 13);
    return s;
  }
};
