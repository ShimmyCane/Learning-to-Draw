/* A day at the tide pools: fourteen sheets. Built by tools/build_coast.js (kit: tools/make-sheet/INSTRUCTIONS.md).
   Each entry: { rc, draw(k) }. Big finished examples, then room for the child. */
module.exports = function (k) {
  const { WT, INK, PREV } = k;
  const W = (w) => ({ w: WT[w] });
  const L = (p, w = "part", o = {}) => k.line(p, Object.assign(W(w), o));
  const S = (p, w = "part") => k.solid(p, W(w));                       // white shape, hides what is behind
  const C = (x, y, r, w = "part") => k.line(k.circ(x, y, r), { w: WT[w], close: true, fill: "#fff" });
  const Ov = (x, y, rx, ry, w = "part", a = 0) => S(rot(k.earc(x, y, rx, ry, 0, 360, 36).slice(0, -1), x, y, a), w);
  const dash = (p, w = "small") => k.line(p, { w: WT[w], c: PREV, dash: "7 8" });
  const rot = (p, x, y, a) => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return p.map(([u, v]) => [x + (u - x) * c - (v - y) * s, y + (u - x) * s + (v - y) * c]); };
  const at = (p, x, y, s = 1, a = 0) => rot(p.map(([u, v]) => [x + u * s, y + v * s]), x, y, a);
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const num = (x, y, n) => C(x, y, 17, "part") + k.text(x, y + 7, String(n), { size: 20, anchor: "middle", font: "gear", weight: 700 });
  const word = (x, y, t, size = 24) => k.text(x, y, t, { size, anchor: "middle", font: "gear" });
  const specks = (x0, y0, x1, y1, n) => { let s = ""; for (let i = 0; i < n; i++) s += k.dot(x0 + rnd() * (x1 - x0), y0 + rnd() * (y1 - y0), 1.1, PREV); return s; };

  // ---------- sea things ----------
  const rock = (x, y, w, h, wt = "bold") => {
    const p = [[x + w * 0.06, y + h], [x, y + h * 0.72], [x + w * 0.09, y + h * 0.56], [x + w * 0.07, y + h * 0.36], [x + w * 0.22, y + h * 0.16], [x + w * 0.36, y + h * 0.2], [x + w * 0.46, y], [x + w * 0.62, y + h * 0.04], [x + w * 0.72, y + h * 0.22], [x + w * 0.88, y + h * 0.26], [x + w * 0.93, y + h * 0.5], [x + w, y + h * 0.74], [x + w * 0.92, y + h], [x + w * 0.66, y + h * 0.94], [x + w * 0.4, y + h]];
    return S(p, wt) + L([[x + w * 0.46, y], [x + w * 0.52, y + h * 0.2], [x + w * 0.64, y + h * 0.3]], "fine") + L([[x + w * 0.2, y + h * 0.5], [x + w * 0.3, y + h * 0.34], [x + w * 0.46, y + h * 0.3]], "fine") + L([[x + w * 0.68, y + h * 0.4], [x + w * 0.8, y + h * 0.6]], "fine");
  };
  // scallop: hinge at the bottom
  const scallop = (x, y, r, a = 0) => {
    const rim = []; for (let i = 0; i <= 8; i++) { const t = (200 + i * 17.5) * Math.PI / 180; rim.push([x + r * Math.cos(t), y + r * Math.sin(t)]); if (i < 8) { const m = (208.75 + i * 17.5) * Math.PI / 180; rim.push([x + r * 1.1 * Math.cos(m), y + r * 1.1 * Math.sin(m)]); } }
    let s = S(rot([[x - r * 0.18, y + r * 0.02], ...rim, [x + r * 0.18, y + r * 0.02]], x, y, a), "bold");
    for (let i = 1; i < 8; i++) { const t = (200 + i * 17.5) * Math.PI / 180; s += L(rot([[x, y - r * 0.08], [x + r * 0.55 * Math.cos(t), y + r * 0.55 * Math.sin(t)], [x + r * 0.96 * Math.cos(t), y + r * 0.96 * Math.sin(t)]], x, y, a), "fine"); }
    return s + S(rot([[x - r * 0.36, y], [x + r * 0.36, y], [x + r * 0.22, y + r * 0.18], [x - r * 0.22, y + r * 0.18]], x, y, a), "small");
  };
  const mussel = (x, y, s, a = 0) => S(at([[-50, 0], [-30, -16], [5, -24], [36, -17], [50, 0], [36, 13], [0, 15], [-30, 9]], x, y, s, a), "bold") + [0.78, 0.55].map(q => L(at([[-50 * q + 8, 0], [-10 * q, -20 * q], [34 * q, -13 * q], [46 * q, 0]], x, y, s, a), "fine")).join("");
  const limpet = (x, y, s) => { let o = S(at([[-40, 14], [-22, -10], [-5, -27], [6, -27], [24, -8], [42, 14], [0, 22]], x, y, s), "bold"); for (const d of [-28, -12, 6, 24]) o += L(at([[2, -24], [d * 0.6, -4], [d, 16]], x, y, s), "fine"); return o + L(at(k.earc(0, -26, 7, 4, 0, 360, 14), x, y, s), "small"); };
  const turban = (x, y, s) => S(at([[-38, 20], [-40, -4], [-24, -22], [-20, -34], [-6, -38], [2, -50], [12, -42], [10, -34], [28, -22], [40, 0], [34, 22], [0, 30]], x, y, s), "bold") + L(at([[-24, -20], [0, -16], [28, -22]], x, y, s), "small") + L(at([[-38, -2], [-4, 4], [38, -4]], x, y, s), "small") + Ov(x + 6 * s, y + 16 * s, 17 * s, 11 * s, "small", -12);
  const cone = (x, y, s, a = 0) => { let o = S(at([[-44, 0], [-10, -20], [14, -20], [22, -26], [34, -14], [44, -2], [34, 10], [22, 22], [14, 18], [-10, 17]], x, y, s, a), "bold"); o += L(at([[14, -20], [22, 0], [14, 18]], x, y, s, a), "small") + L(at([[28, -18], [34, -2], [28, 14]], x, y, s, a), "fine"); for (const u of [-24, -8, 6]) o += L(at([[u, -10], [u + 4, 0], [u, 10]], x, y, s, a), "fine"); return o; };
  const star5 = (x, y, r, a = 0) => { const p = []; for (let i = 0; i < 5; i++) { const t = -90 + i * 72 + a, P = (d, q) => [x + q * Math.cos((t + d) * Math.PI / 180), y + q * Math.sin((t + d) * Math.PI / 180)]; p.push(P(-20, r * 0.42), P(-9, r * 0.8), P(0, r), P(9, r * 0.8), P(20, r * 0.42)); } let s = S(p, "bold"); for (let i = 0; i < 5; i++) { const t = (-90 + i * 72 + a) * Math.PI / 180; for (const q of [0.28, 0.45, 0.62, 0.78]) s += C(x + r * q * Math.cos(t), y + r * q * Math.sin(t), r * 0.035, "fine"); } return s + C(x, y, r * 0.08, "small"); };
  const barnacle = (x, y, r) => S([[x - r, y + r * 0.6], [x - r * 0.7, y - r * 0.2], [x - r * 0.35, y - r * 0.6], [x, y - r * 0.35], [x + r * 0.35, y - r * 0.65], [x + r * 0.75, y - r * 0.15], [x + r, y + r * 0.6]], "small") + L([[x - r * 0.3, y - r * 0.1], [x, y + r * 0.2], [x + r * 0.3, y - r * 0.1]], "fine");
  // anemone seen from the side: column + tentacles
  const tent = (x0, y0, x1, y1, w, bend = 0.18) => { const dx = x1 - x0, dy = y1 - y0; return S(k.ribbon([[x0, y0], [x0 + dx * 0.55 - dy * bend, y0 + dy * 0.55 + dx * bend], [x1, y1]], [w, w * 0.75, w * 0.45]), "part") + C(x1, y1, w * 0.45, "small"); };
  const column = (x, y, w, h) => { let s = S([[x - w * 0.62, y + h], [x - w * 0.45, y + h * 0.65], [x - w * 0.42, y + h * 0.3], [x - w * 0.55, y], [x, y - w * 0.14], [x + w * 0.55, y], [x + w * 0.42, y + h * 0.3], [x + w * 0.45, y + h * 0.65], [x + w * 0.62, y + h]], "edge"); for (let i = 0; i < 14; i++) s += C(x - w * 0.3 + rnd() * w * 0.6, y + h * 0.18 + rnd() * h * 0.66, 3 + rnd() * 3, "fine"); return s; };
  const anemone = (x, y, w, h, n = 17, len = 1) => {
    let s = "";
    const tip = (i, m, back) => { const t = (i / (m - 1)) * 210 - 195, r = w * (back ? 1.02 : 0.9) * len; return [x + r * Math.cos(t * Math.PI / 180), y + r * 0.72 * Math.sin(t * Math.PI / 180)]; };
    for (let i = 0; i < n - 4; i++) { const t = tip(i, n - 4, true); s += tent(x + (t[0] - x) * 0.3, y - w * 0.06, t[0], t[1], w * 0.065, i % 2 ? 0.16 : -0.16); }
    s += column(x, y, w, h) + Ov(x, y, w * 0.55, w * 0.17, "bold") + Ov(x, y, w * 0.13, w * 0.045, "small") + L([[x - w * 0.07, y], [x, y + w * 0.012], [x + w * 0.07, y]], "fine");
    for (let i = 0; i < n; i++) { const a = (i / (n - 1)) * 150 + 15, bx = x + w * 0.46 * Math.cos(a * Math.PI / 180), by = y + w * 0.13 * Math.sin(a * Math.PI / 180); s += tent(bx, by, x + (bx - x) * 1.75, by + w * 0.24 + (i % 2) * w * 0.09, w * 0.05, i < n / 2 ? -0.22 : 0.22); }
    return s;
  };
  const shy = (x, y, r) => {
    let s = S([[x - r, y], [x - r * 1.04, y - r * 0.28], [x - r * 0.8, y - r * 0.6], [x - r * 0.42, y - r * 0.8], [x - r * 0.12, y - r * 0.78], [x, y - r * 0.66], [x + r * 0.12, y - r * 0.78], [x + r * 0.42, y - r * 0.8], [x + r * 0.8, y - r * 0.6], [x + r * 1.04, y - r * 0.28], [x + r, y]], "edge");
    for (const d of [-0.55, -0.22, 0.22, 0.55]) s += L([[x + d * r * 0.25, y - r * 0.66], [x + d * r * 0.8, y - r * 0.5], [x + d * r, y - r * 0.34]], "fine");
    s += scallop(x - r * 0.55, y - r * 0.12, r * 0.22, -30) + cone(x + r * 0.1, y - r * 0.28, r * 0.0042, 25) + scallop(x + r * 0.62, y - r * 0.18, r * 0.18, 35);
    for (const [u, v] of [[-0.3, -0.45], [0.45, -0.52], [-0.1, -0.12], [0.3, -0.08], [-0.72, -0.38], [0.8, -0.38]]) s += Ov(x + u * r, y + v * r, r * 0.08, r * 0.055, "small", u * 40);
    return s;
  };
  const crab = (x, y, s, house = true) => {
    let o = house ? turban(x + 18 * s, y - 14 * s, s * 1.1) : "";
    for (const [a, b] of [[-30, 36], [-14, 42], [6, 44]]) o += S(k.ribbon([[x - 14 * s, y + 10 * s], [x + a * s - 6 * s, y + 22 * s], [x + a * s - 12 * s, y + b * s]], [5 * s, 4 * s, 1.5 * s]), "part");
    o += Ov(x - 24 * s, y + 6 * s, 20 * s, 15 * s, "bold");
    for (const d of [0, 14]) o += L([[x - (34 - d) * s, y - 6 * s], [x - (38 - d) * s, y - 26 * s]], "part") + C(x - (38 - d) * s, y - 29 * s, 5 * s, "part") + k.dot(x - (39 - d) * s, y - 29 * s, 2 * s, INK);
    return o + S(at([[0, 0], [-14, -10], [-30, -6], [-32, 2], [-18, 0], [-28, 8], [-14, 14], [0, 10]], x - 38 * s, y + 16 * s, s), "bold");
  };
  // one sagebrush sprig: a stem with thread leaves in little forks
  const leaves = (x, y, a, len) => { let s = ""; for (const d of [-22, 0, 24]) { const t = (a + d) * Math.PI / 180, l = len * (d ? 0.75 : 1); s += L([[x, y], [x + l * 0.55 * Math.cos(t - 0.12), y + l * 0.55 * Math.sin(t - 0.12)], [x + l * Math.cos(t + 0.08), y + l * Math.sin(t + 0.08)]], "small"); } return s; };
  const sprig = (pts, len, step, leafy = true) => {
    const sp = k.smooth(pts, 14); let s = S(k.ribbon(pts, pts.map((_, i) => 6 - i * 4.2 / (pts.length - 1))), "part");
    if (!leafy) return s;
    for (let i = step, n = 0; i < sp.length - 1; i += step, n++) { const a = Math.atan2(sp[i + 1][1] - sp[i][1], sp[i + 1][0] - sp[i][0]) * 180 / Math.PI; s += leaves(...sp[i], a + (n % 2 ? 48 : -48), len * (1 - i / sp.length * 0.3)); }
    const e = sp[sp.length - 1], b = sp[sp.length - 3]; return s + leaves(...e, Math.atan2(e[1] - b[1], e[0] - b[0]) * 180 / Math.PI, len * 0.8);
  };
  const crest = [[-60, 20], [-42, 4], [-24, -12], [-6, -23], [12, -28], [28, -25], [40, -15], [45, -2], [40, 9], [31, 12], [22, 8], [19, 0], [23, -7], [30, -7]];
  const wave = (x, y, s) => L(at(crest, x, y, s), "bold") + L(at([[-44, 20], [-28, 6], [-12, -7], [4, -15], [20, -16], [30, -10]], x, y, s), "fine") + L(at([[-10, 20], [12, 8], [30, 20], [60, 14]], x, y, s), "part");
  const bird = (x, y, s) => S(at([[-42, -4], [-20, -18], [2, -20], [8, -36], [22, -40], [32, -32], [30, -22], [24, -16], [24, -2], [8, 12], [-16, 12]], x, y, s), "bold") + L(at([[32, -32], [66, -24]], x, y, s), "bold") + C(x + 21 * s, y - 31 * s, 2.5 * s, "small") + L(at([[-24, -8], [-4, -4], [12, -8]], x, y, s), "small") + L(at([[-6, 12], [-10, 40], [-2, 40]], x, y, s), "part") + L(at([[6, 11], [10, 38], [18, 38]], x, y, s), "part");

  const sheets = [];
  const add = (title, how, level, inspired, about, draw) => sheets.push({ rc: { cat: "K", type: "T" + (sheets.length + 1), level, title, how, inspired, about }, draw: () => { seed = 11 + sheets.length * 37; return draw(); } });

  // 1 ---------------------------------------------------------------- sagebrush
  add("The Silver Bush", "Give it leaves", 1, "Maria Sibylla Merian", "Merian drew plants with their small animals. Coastal sagebrush has leaves thin as thread.", () => {
    let s = rock(50, 925, 750, 95);
    s += sprig([[190, 940], [165, 780], [200, 620], [150, 470], [170, 330]], 54, 2) + sprig([[190, 940], [240, 800], [320, 720], [330, 610]], 50, 3) + sprig([[175, 770], [100, 700], [95, 600]], 48, 3);
    // the bare ones: a few leaves to start, the rest is the child's
    for (const p of [[[520, 940], [500, 780], [540, 620], [500, 450], [520, 280]], [[520, 940], [610, 800], [680, 700], [690, 560], [750, 470]], [[510, 800], [420, 700], [420, 560], [380, 480]], [[640, 768], [720, 800], [760, 740]]]) s += sprig(p, 0, 9, false);
    s += leaves(500, 780, -150, 44) + leaves(540, 620, -30, 44) + leaves(500, 450, -140, 40);
    // a lizard on the rock
    for (const [a, b] of [[[452, 958], [478, 930]], [[446, 970], [470, 996]], [[388, 956], [368, 930]], [[386, 966], [368, 994]]]) s += S(k.ribbon([a, [(a[0] + b[0]) / 2 + 5, (a[1] + b[1]) / 2], b], [6, 4.5, 3]), "part") + [-7, 0, 7].map(d => L([b, [b[0] + d, b[1] + (b[1] < 960 ? -9 : 9)]], "small")).join("");
    s += S(k.ribbon([[480, 960], [440, 966], [400, 958], [365, 964], [325, 988], [285, 985], [268, 968]], [10, 17, 14, 8, 5, 3, 1]), "bold") + Ov(490, 958, 20, 13, "bold", -8) + C(496, 953, 3.5, "small") + k.dot(497, 953, 2, INK) + L([[494, 965], [508, 960]], "fine");
    for (const u of [384, 402, 420, 438]) s += L([[u, 956], [u + 6, 963], [u, 970]], "fine");
    return s + Ov(700, 942, 9, 7) + Ov(712, 942, 7, 5, "small") + L([[716, 938], [722, 928]], "small");
  });

  // 2 ---------------------------------------------------------------- anemones
  add("Hello, Anemone", "Draw the arms", 1, "Ernst Haeckel", "Haeckel drew sea anemones like flowers, but they are animals. Their arms catch food.", () => {
    let s = L([[50, 232], [140, 220], [230, 236], [330, 222], [430, 236], [540, 220], [650, 236], [800, 224]], "part") + L([[90, 252], [170, 244], [240, 254]], "fine");
    s += rock(50, 520, 420, 160) + anemone(255, 420, 185, 190, 19, 0.96);
    s += rock(470, 560, 330, 120) + column(640, 420, 150, 170) + Ov(640, 420, 82, 26, "bold") + Ov(640, 420, 20, 7, "small") + tent(575, 434, 525, 488, 9, -0.2) + tent(600, 442, 580, 510, 9, -0.2);
    s += rock(90, 900, 300, 120) + column(230, 790, 130, 150) + Ov(230, 790, 72, 23, "bold") + Ov(230, 790, 18, 6, "small");
    s += rock(420, 930, 380, 90) + column(590, 820, 190, 150) + Ov(590, 820, 104, 32, "bold") + Ov(590, 820, 26, 9, "small");
    // a small fish swims by
    s += Ov(700, 290, 44, 22, "bold") + S([[742, 290], [776, 268], [768, 292], [776, 312]], "bold") + C(678, 284, 5, "small") + k.dot(677, 284, 2.5, INK) + L([[692, 272], [700, 290], [692, 308]], "small") + C(640, 262, 6, "fine") + C(626, 244, 4, "fine");
    return s + star5(415, 960, 40, 12) + barnacle(120, 935, 16) + barnacle(150, 945, 12) + barnacle(760, 970, 14) + specks(60, 990, 800, 1018, 60);
  });

  // 3 ---------------------------------------------------------------- tide in / tide out
  add("Open, Then Shut", "What happens next?", 2, "a tide pool", "When the tide goes out, anemones fold in and stick on bits of shell to stay damp.", () => {
    let s = "";
    const panel = (x, y, n) => L([[x, y], [x + 360, y], [x + 360, y + 395], [x, y + 395]], "part", { close: true, soft: false }) + num(x + 30, y + 30, n);
    s += panel(50, 200, 1) + panel(440, 200, 2) + panel(50, 615, 3) + panel(440, 615, 4);
    s += L([[62, 285], [130, 272], [200, 288], [270, 272], [340, 286], [400, 276]], "small") + rock(80, 500, 300, 85) + anemone(230, 420, 135, 120, 15) + Ov(345, 260, 20, 10, "small") + S([[363, 260], [380, 250], [378, 270]], "small");
    s += L([[452, 470], [520, 458], [590, 474], [660, 458], [730, 472], [790, 462]], "small") + rock(470, 500, 300, 85) + shy(620, 505, 82);
    s += rock(80, 915, 300, 85);
    s += rock(470, 915, 300, 85);
    return s;
  });

  // 4 ---------------------------------------------------------------- shell collection
  add("The Shell Museum", "Draw what you found", 1, "the old cabinets of shells", "Every shell was once a home. Look for lines, bumps and swirls before you draw.", () => {
    let s = L([[60, 200], [790, 200], [790, 1015], [60, 1015]], "edge", { close: true, soft: false }) + L([[72, 212], [778, 212], [778, 1003], [72, 1003]], "small", { close: true, soft: false });
    for (const x of [307, 542]) s += L([[x, 212], [x, 1003]], "part");
    for (const y of [475, 738]) s += L([[72, y], [778, y]], "part");
    const label = (x, y) => L([[x - 58, y], [x + 58, y], [x + 58, y + 26], [x - 58, y + 26]], "small", { close: true, soft: false });
    s += scallop(190, 400, 92) + mussel(424, 340, 1.8, -25) + limpet(660, 345, 1.8) + turban(190, 610, 1.7) + cone(424, 610, 1.8, -20) + star5(660, 598, 85, 8);
    for (const y of [437, 700]) for (const x of [190, 424, 660]) s += label(x, y);
    for (const x of [190, 424, 660]) s += label(x, 965);
    s += dash(k.circ(190, 850, 60)) ;
    return s;
  });

  // 5 ---------------------------------------------------------------- half shells
  add("The Other Half", "Make it match", 2, "Anna Atkins", "Atkins made a whole book of sea plants and their shapes, way back in 1843.", () => {
    const clip = (id, x, y, w, h, body) => `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath><g clip-path="url(#${id})">${body}</g>`;
    const fold = (x, y0, y1) => k.line([[x, y0], [x, y1]], { w: WT.small, c: PREV, dash: "4 7" });
    let s = clip("h1", 50, 195, 375, 320, scallop(425, 455, 225)) + fold(425, 200, 515);
    const bigLimp = limpet(425, 690, 4.1); s += clip("h2", 50, 540, 375, 240, bigLimp) + fold(425, 545, 780);
    s += clip("h3", 50, 790, 375, 230, star5(425, 915, 115, 0)) + fold(425, 795, 1015);
    return s;
  });

  // 6 ---------------------------------------------------------------- hermit crab
  add("House Hunting", "Build it a home", 1, "a hermit crab", "A hermit crab borrows an empty shell. When it grows, it moves to a bigger one.", () => {
    let s = crab(360, 620, 3.4, false);
    s += dash([[335, 560], [370, 420], [450, 330], [580, 300], [700, 360], [745, 480], [720, 600], [620, 665], [450, 675], [340, 640]], "part");
    s += L([[50, 800], [200, 786], [380, 800], [560, 788], [800, 802]], "part") + specks(60, 810, 800, 850, 70);
    // ideas he has seen
    s += turban(130, 920, 1.5) + cone(290, 935, 1.4, -15) + limpet(440, 935, 1.3);
    s += L([[545, 900], [552, 975], [610, 975], [618, 900]], "bold") + Ov(581, 900, 37, 10, "part") + L([[548, 925], [581, 933], [615, 925]], "small");
    s += S([[680, 975], [682, 930], [700, 900], [735, 892], [770, 905], [782, 940], [780, 975]], "bold") + Ov(732, 955, 22, 20, "part") + L([[690, 925], [730, 915], [775, 928]], "small");
    return s;
  });

  // 7 ---------------------------------------------------------------- tide pool scene
  add("The Pool Between the Rocks", "Fill the pool", 2, "Ernst Haeckel", "A tide pool is a little sea left behind in the rocks when the water goes out.", () => {
    const pool = [[150, 390], [280, 330], [420, 360], [560, 315], [690, 400], [725, 540], [660, 640], [715, 770], [610, 875], [450, 850], [310, 900], [170, 830], [135, 700], [200, 600], [120, 500]];
    let s = rock(50, 200, 260, 190) + rock(250, 215, 250, 130) + rock(550, 195, 250, 210) + rock(50, 420, 90, 260) + rock(720, 440, 80, 300) + rock(50, 830, 240, 190) + rock(240, 915, 300, 105) + rock(520, 885, 280, 135);
    s += L(pool, "edge", { close: true }) + L(pool.map(([x, y]) => [425 + (x - 425) * 0.93, 610 + (y - 610) * 0.93]), "fine", { close: true });
    s += anemone(230, 760, 80, 70, 13) + star5(590, 800, 52, 20) + shy(600, 420, 34) + shy(655, 455, 24) + crab(330, 420, 0.8);
    for (const [x, y, r] of [[90, 300, 15], [118, 318, 11], [760, 320, 16], [738, 345, 10], [130, 930, 17], [700, 960, 14], [400, 970, 12], [420, 978, 9]]) s += barnacle(x, y, r);
    return s + mussel(330, 270, 0.7, -60) + mussel(358, 278, 0.7, -75) + mussel(386, 280, 0.7, -95) + limpet(660, 260, 0.8);
  });

  // 8 ---------------------------------------------------------------- finding game
  add("Rock Scramble", "Find, then hide more", 1, "a day of looking closely", "Look slowly. Tide pool animals hide by looking like the rocks around them.", () => {
    let s = "";
    for (const [x, y, w, h] of [[50, 210, 330, 180], [360, 240, 280, 150], [600, 205, 200, 210], [120, 370, 300, 170], [400, 380, 320, 170], [50, 480, 180, 190], [650, 420, 150, 220], [200, 530, 290, 160], [470, 540, 260, 170], [50, 660, 280, 160], [320, 670, 260, 150], [560, 660, 240, 180]]) s += rock(x, y, w, h);
    s += star5(215, 335, 30, 30) + limpet(520, 300, 0.7) + crab(690, 365, 0.55) + mussel(250, 490, 0.55, -30) + shy(580, 505, 24) + barnacle(100, 610, 13) + barnacle(122, 618, 10) + scallop(380, 660, 30, -25) + turban(610, 640, 0.55) + cone(160, 780, 0.55, 30) + anemone(440, 765, 34, 26, 9) + limpet(690, 790, 0.6);
    s += L([[50, 850], [800, 850]], "part") + word(130, 888, "find:");
    s += star5(220, 940, 30) + limpet(320, 942, 0.7) + crab(440, 940, 0.55) + scallop(545, 965, 34) + turban(640, 945, 0.55) + anemone(740, 932, 34, 28, 9);
    for (const x of [220, 320, 430, 545, 640, 740]) s += C(x, 1000, 13, "part");
    return s;
  });

  // 9 ---------------------------------------------------------------- sandcastle
  add("The Sand Kingdom", "Keep building", 1, "Felix Gear Wars", "Wet sand sticks because a little water holds the grains together.", () => {
    let s = L([[50, 860], [200, 848], [380, 862], [560, 846], [800, 858]], "part");
    const tower = (x, y, w, h) => { let o = S([[x, y + h], [x + 6, y], [x + w - 6, y], [x + w, y + h]], "bold"); const b = (w - 4) / 5; const top = [[x + 2, y]]; for (let i = 0; i < 5; i++) { const u = x + 2 + i * b, v = i % 2 ? y - 8 : y - 26; top.push([u, v], [u + b, v]); } top.push([x + w - 2, y]); o += L(top, "bold", { close: true, fill: "#fff", soft: false }); return o + S([[x + w * 0.4, y + 60], [x + w * 0.4, y + 40], [x + w * 0.5, y + 30], [x + w * 0.6, y + 40], [x + w * 0.6, y + 60]], "part"); };
    s += tower(80, 620, 110, 240) + S([[190, 720], [300, 720], [300, 860], [190, 860]], "bold") + tower(300, 660, 90, 200) + S([[222, 860], [222, 800], [245, 780], [268, 800], [268, 860]], "part");
    s += L([[135, 594], [135, 520]], "part") + S([[135, 522], [185, 536], [135, 556]], "part") + scallop(245, 752, 22) + limpet(105, 790, 0.45) + star5(345, 770, 18, 10);
    s += dash([[440, 852], [447, 700], [533, 700], [540, 852]], "part") + L([[440, 852], [443, 790]], "bold") + L([[540, 852], [537, 805]], "bold");
    // bucket and spade
    s += S([[612, 900], [712, 900], [698, 990], [626, 990]], "bold") + Ov(662, 900, 50, 12, "part") + L([[614, 898], [662, 850], [710, 898]], "part") + L([[622, 940], [702, 940]], "small");
    s += S(k.ribbon([[500, 905], [535, 945]], [7, 7]), "part") + S([[482, 896], [492, 884], [522, 894], [508, 912]], "part") + S([[524, 944], [548, 930], [586, 958], [594, 992], [560, 996], [528, 972]], "bold") + L([[540, 950], [578, 980]], "fine");
    s += specks(60, 875, 480, 1010, 160) + specks(730, 875, 800, 1010, 30);
    return s;
  });

  // 10 --------------------------------------------------------------- sunset
  add("Goodbye, Sun", "Finish the sunset", 2, "Claude Monet", "Monet painted one view again and again, because the light kept changing.", () => {
    let s = "";
    const panel = (y, h) => L([[50, y], [800, y], [800, y + h], [50, y + h]], "bold", { close: true, soft: false });
    // three little ones that follow on: high, lower, half gone
    [[50, 0], [305, 1], [560, 2]].forEach(([x, i]) => {
      s += L([[x, 200], [x + 240, 200], [x + 240, 380], [x, 380]], "part", { close: true, soft: false }) + L([[x, 320], [x + 240, 320]], "part");
      const y = [245, 285, 320][i];
      s += i < 2 ? C(x + 120, y, 30, "bold") : L(k.earc(x + 120, 320, 30, 30, 180, 360), "bold");
      for (const [dx, dy] of [[0, 338], [-20, 352], [15, 366]]) if (i) s += L([[x + 95 + dx, dy], [x + 145 + dx, dy]], "small");
      s += num(x + 24, 224, i + 1);
    });
    s += panel(410, 605) + L([[50, 700], [800, 700]], "bold") + L(k.earc(425, 700, 105, 105, 180, 360), "bold");
    s += L([[50, 700], [95, 665], [140, 668], [185, 640], [215, 700]], "bold") + L([[96, 665], [120, 684]], "small");
    for (const [x, y, w] of [[370, 726, 110], [395, 750, 60], [360, 776, 130]]) s += L([[x, y], [x + w / 2, y - 3], [x + w, y]], "small");
    s += L([[150, 500], [175, 486], [200, 500], [225, 486], [250, 500]], "part") + L([[262, 528], [278, 518], [294, 528], [310, 518], [326, 528]], "part");
    s += L([[560, 520], [600, 505], [650, 515], [700, 500], [730, 520], [690, 535], [620, 532], [560, 520]], "small");
    s += L([[50, 900], [180, 885], [330, 915], [480, 890], [640, 925], [800, 905]], "part") + L([[50, 925], [200, 912], [340, 938], [500, 915], [640, 945], [800, 930]], "fine") + specks(60, 955, 800, 1008, 90);
    return s;
  });

  // 11 --------------------------------------------------------------- waves
  add("The Sea Steps Back", "Draw the waves", 1, "Katsushika Hokusai", "Hokusai drew waves with curling claws. When the tide goes out, more beach appears.", () => {
    let s = "";
    const row = y => L([[50, y], [800, y]], "fine", { c: PREV });
    s += wave(120, 260, 1.15) + wave(260, 260, 1.15) + wave(400, 260, 1.15);
    for (const x of [540, 680]) s += k.dotted(at(crest, x, 260, 1.15), 11, 2);
    s += row(290) + wave(148, 430, 1.5) + k.dotted(at(crest, 348, 430, 1.5), 12, 2) + row(470);
    s += wave(198, 660, 2.4) + C(130, 590, 5, "small") + C(158, 570, 3, "small") + C(113, 615, 3, "small") + row(720);
    // what the sea left behind
    s += L([[50, 850], [180, 832], [320, 858], [470, 835], [620, 862], [800, 845]], "part") + L([[50, 872], [180, 856], [320, 880], [470, 860], [620, 884], [800, 868]], "fine");
    s += scallop(120, 968, 34, 15) + mussel(330, 955, 0.8, 25) + star5(560, 950, 38, 25) + limpet(720, 965, 0.8) + specks(60, 895, 800, 1015, 110);
    return s;
  });

  // 12 --------------------------------------------------------------- footprints
  add("Who Walked Here?", "Follow, then make tracks", 2, "a walk on the wet sand", "Every animal leaves its own track. Shorebirds print little forks with their toes.", () => {
    const print = (x, y, a, s = 1) => Ov(x, y, 9 * s, 15 * s, "part", a) + [-9, -3, 3, 9].map((d, i) => { const [u, v] = at([[d, -23 - (i === 1 || i === 2 ? 3 : 0)]], x, y, s, a)[0]; return C(u, v, 3.2 * s, "small"); }).join("");
    const fork = (x, y, a) => L(at([[-11, -9], [0, 2], [11, -9]], x, y, 1, a), "part") + L(at([[0, -14], [0, 11]], x, y, 1, a), "part");
    const crabT = (x, y) => [-14, 14].map(d => [-10, 0, 10].map(u => L([[x + u, y + d], [x + u + 6, y + d + (d > 0 ? 6 : -6)]], "part")).join("")).join("");
    let s = "";
    for (let i = 0; i < 6; i++) s += print(95 + i * 68, 300 + (i % 2) * 42 - i * 6, 80);
    s += dash([[500, 270], [590, 262], [650, 266]]);
    // a dog, sitting
    s += S(k.ribbon([[762, 340], [785, 325], [786, 298]], [8, 6, 3]), "bold") + S([[706, 262], [700, 300], [712, 345], [752, 350], [772, 325], [760, 290], [744, 262]], "bold") + Ov(748, 330, 20, 22, "part");
    for (const x of [706, 728]) s += S([[x, 298], [x + 12, 298], [x + 11, 346], [x + 16, 354], [x - 4, 354], [x + 1, 346]], "bold");
    s += S([[690, 246], [694, 216], [718, 200], [744, 206], [754, 232], [746, 258], [722, 268], [706, 260], [678, 258], [672, 244]], "edge") + Ov(744, 236, 12, 28, "bold", -18) + C(710, 228, 4.5, "small") + k.dot(709, 228, 2.5, INK) + Ov(674, 243, 6, 5, "part") + L([[678, 254], [692, 256], [700, 250]], "part");
    for (let i = 0; i < 8; i++) s += fork(95 + i * 52, 520 + (i % 2) * 26 + Math.sin(i) * 14, 95);
    s += dash([[500, 540], [600, 530], [660, 530]]) + bird(725, 525, 0.95);
    for (let i = 0; i < 7; i++) s += crabT(90 + i * 56, 745 - i * 5);
    s += dash([[480, 712], [580, 720], [645, 712]]);
    // a shore crab
    for (const d of [-1, 1]) { for (const [a, b] of [[58, 4], [62, 22], [52, 38]]) s += L([[720 + d * 36, 722 + b * 0.4], [720 + d * a, 714 + b * 0.6], [720 + d * (a + 8), 730 + b]], "bold"); s += S([[720 + d * 34, 704], [720 + d * 56, 694], [720 + d * 54, 676], [720 + d * 68, 660], [720 + d * 76, 678], [720 + d * 62, 682], [720 + d * 78, 690], [720 + d * 66, 708], [720 + d * 42, 718]], "bold") + L([[720 + d * 12, 698], [720 + d * 17, 678]], "part") + C(720 + d * 18, 673, 7, "part") + k.dot(720 + d * 18, 673, 3, INK); }
    s += Ov(720, 720, 46, 26, "edge") + L([[706, 730], [720, 735], [734, 730]], "part");
    s += L([[50, 850], [800, 850]], "part") + specks(60, 862, 800, 1012, 130) + print(110, 940, 80, 1.3) + print(190, 970, 80, 1.3);
    return s;
  });

  // 13 --------------------------------------------------------------- game
  add("Low Tide Race", "Two players. Join two dots.", 1, "Felix Gear Wars", "The sea comes in and goes out about twice a day. The moon pulls on it.", () => {
    let s = word(425, 222, "Close a square: it is yours, go again. Most squares wins!", 26);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) s += k.dot(150 + c * 110, 310 + r * 110, 4.5, INK);
    // a finished square to show how
    s += L([[150, 310], [260, 310], [260, 420], [150, 420]], "bold", { close: true, soft: false }) + scallop(205, 388, 30);
    s += word(215, 850, "Player 1", 26) + word(635, 850, "Player 2", 26) + limpet(215, 892, 0.8) + star5(635, 890, 30);
    s += L([[90, 925], [340, 925], [340, 1010], [90, 1010]], "part", { close: true, soft: false }) + L([[510, 925], [760, 925], [760, 1010], [510, 1010]], "part", { close: true, soft: false });
    s += anemone(425, 915, 60, 60, 11);
    s += wave(100, 252, 0.6) + wave(745, 252, 0.6);
    return s;
  });

  // 14 --------------------------------------------------------------- postcard
  add("Our Day by the Sea", "Draw your best part", 3, "the whole day", "First, next, last: draw three things, then one big memory to keep.", () => {
    let s = L([[50, 200], [800, 200], [800, 760], [50, 760]], "edge", { close: true, soft: false }) + L([[64, 214], [786, 214], [786, 746], [64, 746]], "fine", { close: true, soft: false });
    s += scallop(100, 735, 30, -20) + star5(752, 250, 28, 14) + sprig([[68, 320], [90, 270], [140, 232], [200, 226]], 22, 5) + mussel(742, 722, 0.55, -20);
    [50, 305, 560].forEach((x, i) => { s += L([[x, 790], [x + 240, 790], [x + 240, 1015], [x, 1015]], "part", { close: true, soft: false }) + num(x + 26, 816, i + 1); });
    return s;
  });

  return sheets;
};
