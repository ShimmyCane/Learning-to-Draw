module.exports = function (c) {
  const { INK, L, S, C, Ov, k, rock, leaves, sprig } = c;
  return {
    rc: { level: 1, title: "The Silver Bush", how: "Give it leaves", inspired: "Maria Sibylla Merian", about: "Merian drew plants with their small animals. Coastal sagebrush has leaves thin as thread." },
    draw() {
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
    }
  };
};
