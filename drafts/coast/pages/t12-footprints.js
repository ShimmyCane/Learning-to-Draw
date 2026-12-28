module.exports = function (c) {
  const { INK, L, S, C, Ov, dash, at, specks, k, crab, bird } = c;
  return {
    rc: { level: 2, title: "Who Walked Here?", how: "Follow, then make tracks", inspired: "a walk on the wet sand", about: "Every animal leaves its own track. Shorebirds print little forks with their toes." },
    draw() {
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
    }
  };
};
