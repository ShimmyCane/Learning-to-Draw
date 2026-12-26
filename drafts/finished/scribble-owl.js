// Scribble Owl. Wings wide over a night branch: one side is feathered, the other side is waiting.
module.exports = {
  rc: { cat: "K", type: 97, level: 2, title: "Scribble Owl", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const far = { c: k.PREV };
    const inside = (p, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const a = poly[i], b = poly[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
    const mir = p => p.map(([x, y]) => [850 - x, y]);
    // one body feather: a soft U
    const scal = (x, y, r = 10) => L([[x - r, y - r * 0.5], [x - r * 0.6, y + r * 0.35], [x, y + r * 0.7], [x + r * 0.6, y + r * 0.35], [x + r, y - r * 0.5]], WT.small);
    const fits = (poly, x, y, r) => [[x - r, y - r * 0.5], [x, y + r * 0.7], [x + r, y - r * 0.5]].every(p => inside(p, poly));
    const scallops = (poly, keep, r = 11) => {
      let o = "";
      for (let y = 200, row = 0; y < 900; y += r * 2.1, row++) for (let x = 60 + (row % 2) * r * 1.3; x < 800; x += r * 2.6) if (keep(x, y) && fits(poly, x, y, r)) o += scal(x, y, r);
      return o;
    };
    // one long flight feather with a round end; done = its quill and slanting flicks
    const flight = (root, mid, tip, w, done) => {
      const sp = k.smooth([root, mid, tip], 12), rib = k.ribbon([root, mid, tip], [w * 0.6, w, w * 0.72]), h = rib.length / 2;
      const q = sp[sp.length - 3], l0 = Math.hypot(tip[0] - q[0], tip[1] - q[1]), ux = (tip[0] - q[0]) / l0, uy = (tip[1] - q[1]) / l0, r = w * 0.72;
      const cap = [55, 20, -20, -55].map(a => { const c = Math.cos(a * Math.PI / 180), n = Math.sin(a * Math.PI / 180); return [tip[0] + (ux * c - uy * n) * r * 0.8, tip[1] + (uy * c + ux * n) * r * 0.8]; });
      // side 1 of the ribbon lies to the left of travel, so the cap runs from +90 to -90 degrees
      let o = S(rib.slice(0, h).concat(cap, rib.slice(h)), WT.bold);
      if (!done) return o;
      o += L(sp.slice(2, 23), WT.part);
      for (let i = 6; i < 23; i += 3) {
        const a = sp[i], b = sp[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), tx = (b[0] - a[0]) / l, ty = (b[1] - a[1]) / l;
        const half = w * (i < 12 ? 0.6 + 0.4 * i / 12 : 1 - (i - 12) / 45) * 0.7;
        [-1, 1].forEach(d => { o += L([a, [a[0] + tx * 17 - d * ty * half, a[1] + ty * 17 + d * tx * half]], WT.small); });
      }
      return o;
    };

    // ---------- night sky ----------
    s += S([...k.earc(648, 240, 36, 36, 45, 300, 30), [666, 222], [658, 242], [662, 258]], WT.bold);
    [[84, 226, 11], [190, 208, 7], [760, 210, 9], [66, 760, 8], [250, 250, 6]].forEach(([x, y, r]) => { s += S(k.starPts(x, y, r * 1.3, r * 0.55), WT.small, { soft: false }); });

    // ---------- wings: left one done, right one empty ----------
    const F = [ // root, mid, tip, half width  (left wing, outermost first)
      [[250, 440], [166, 326], [106, 242], 24], [[250, 470], [144, 392], [78, 340], 29], [[260, 500], [150, 462], [78, 442], 31],
      [[270, 530], [172, 540], [86, 550], 31], [[290, 560], [208, 608], [124, 646], 31], [[312, 585], [254, 650], [180, 718], 30]];
    F.forEach(([a, b, c, w], i) => { s += flight(a, b, c, w, true); });
    F.forEach(([a, b, c, w], i) => { const m = mir([a, b, c]); s += flight(m[0], m[1], m[2], w, false); });
    // two starts on the empty wing
    const st = mir(k.smooth([[312, 585], [254, 650], [180, 718]], 12));
    s += L(st.slice(2, 16), WT.part);
    [6, 9, 12].forEach(i => { const a = st[i]; s += L([a, [a[0] + 2, a[1] + 24]], WT.small) + L([a, [a[0] + 24, a[1] + 6]], WT.small); });
    // the soft top of each wing
    const cover = [[306, 430], [258, 398], [208, 380], [168, 394], [196, 446], [200, 500], [236, 540], [270, 590], [322, 600]];
    s += S(cover, WT.bold) + scallops(cover, (x, y) => true);
    s += S(mir(cover), WT.bold) + scal(580, 500) + scal(609, 500) + scal(594, 523);

    // ---------- body ----------
    const body = [[425, 420], [354, 450], [292, 530], [282, 640], [312, 734], [368, 790], [425, 804], [482, 790], [538, 734], [568, 640], [558, 530], [496, 450]];
    s += S(body, WT.edge) + scallops(body, (x, y) => x < 420 && y > 500);
    s += scal(436, 560) + scal(465, 560) + scal(450, 583);

    // ---------- head ----------
    const head = [[425, 262], [368, 266], [326, 248], [268, 210], [274, 270], [278, 320], [272, 388], [290, 450], [342, 494], [425, 510], [508, 494], [560, 450], [578, 388], [572, 320], [576, 270], [582, 210], [524, 248], [482, 266]];
    s += S(head, WT.edge);
    const disc = d => [[425, 334], [425 + d * 44, 298], [425 + d * 102, 302], [425 + d * 134, 352], [425 + d * 128, 420], [425 + d * 90, 460], [425 + d * 38, 464], [425, 440]];
    const inDisc = (x, y) => inside([x, y], disc(-1)) || inside([x, y], disc(1));
    for (let y = 270, row = 0; y < 505; y += 21, row++) for (let x = 282 + (row % 2) * 12; x < 424; x += 25) if (fits(head, x, y, 9) && !inDisc(x - 10, y) && !inDisc(x + 10, y) && !inDisc(x, y + 8) && !inDisc(x - 9, y - 5) && !inDisc(x + 9, y - 5)) s += scal(x, y, 9);
    s += L(disc(-1), WT.bold) + L(disc(1), WT.bold);
    [-1, 1].forEach(d => {
      const x = 425 + d * 66;
      s += S(k.circ(x, 376, 46), WT.bold) + S(k.circ(x, 376, 33), WT.small) + k.dot(x - d * 5, 379, 22, k.INK) + k.dot(x - d * 5 - 8, 370, 8, "#fff") + k.dot(x - d * 5 + 7, 388, 3, "#fff");
    });
    s += S([[425, 398], [447, 414], [438, 440], [425, 462], [412, 440], [403, 414]], WT.bold) + L([[411, 426], [425, 434], [439, 426]], WT.small);

    // ---------- the branch ----------
    const br = k.ribbon([[58, 852], [190, 830], [330, 812], [480, 822], [640, 800], [782, 774]], [26, 26, 24, 22, 17, 8]);
    s += S(k.ribbon([[190, 836], [150, 892], [88, 930]], [15, 9, 3]), WT.bold);
    s += S(k.ribbon([[440, 836], [520, 930], [590, 990], [700, 992], [782, 972]], [12, 10, 10, 9, 5]), WT.bold);
    s += S(br, WT.edge);
    [[[70, 846], [130, 842], [190, 828]], [[230, 838], [300, 828], [350, 830]], [[480, 830], [560, 822], [620, 812]], [[660, 794], [710, 788], [750, 780]]].forEach(p => { s += L(p, WT.fine); });
    s += S(k.earc(262, 824, 15, 9, 0, 360), WT.small) + L(k.earc(262, 824, 7, 4, 0, 320), WT.fine);
    const leaf = (x, y, a, len) => { const c = Math.cos(a), n = Math.sin(a), P = (u, v) => [x + c * u - n * v, y + n * u + c * v]; return S([P(0, 0), P(len * 0.3, -len * 0.26), P(len * 0.66, -len * 0.2), P(len, 0), P(len * 0.66, len * 0.2), P(len * 0.3, len * 0.26)], WT.part) + L([P(0, 0), P(len * 0.8, 0)], WT.fine); };
    s += leaf(92, 930, 2.5, 40) + leaf(92, 930, 1.5, 46) + leaf(730, 778, -1.2, 46) + leaf(770, 776, 0.9, 30);
    // talons over the branch
    [360, 490].forEach(x => {
      [-24, 24, 0].forEach(a => { s += S(k.ribbon([[x + a * 0.7, 794], [x + a, 818], [x + a, 836]], [11, 10, 8]), WT.bold) + S([[x + a - 7, 838], [x + a + 7, 838], [x + a + 1, 858]], WT.part, { soft: false }); });
    });

    // ---------- a little owl below, barely begun ----------
    const ox = 640, oy = 930;
    const baby = [[ox - 62, oy - 70], [ox - 34, oy - 50], [ox, oy - 58], [ox + 34, oy - 50], [ox + 62, oy - 70], [ox + 58, oy - 20], [ox + 66, oy + 18], [ox + 42, oy + 56], [ox, oy + 64], [ox - 42, oy + 56], [ox - 66, oy + 18], [ox - 58, oy - 20]];
    s += S(baby, WT.edge);
    [-1, 1].forEach(d => { s += S(k.circ(ox + d * 25, oy - 20, 21), WT.part) + k.dot(ox + d * 23, oy - 19, 11, k.INK) + k.dot(ox + d * 23 - 4, oy - 24, 4, "#fff"); });
    s += S([[ox - 8, oy - 4], [ox + 8, oy - 4], [ox, oy + 12]], WT.part);
    s += scal(ox - 36, oy + 16, 9) + scal(ox - 13, oy + 16, 9) + scal(ox - 25, oy + 35, 9);
    [-24, 24].forEach(a => [-9, 0, 9].forEach(b => { s += L([[ox + a + b * 0.6, oy + 60], [ox + a + b, oy + 72]], WT.bold); }));
    return s;
  }
};
