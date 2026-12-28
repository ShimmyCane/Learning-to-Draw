/* The hermit crab and the shorebird. */
module.exports = function (c) {
  const { INK, L, S, C, Ov, at, k, turban } = c;
  const crab = (x, y, s, house = true) => {
    let o = house ? turban(x + 18 * s, y - 14 * s, s * 1.1) : "";
    for (const [a, b] of [[-30, 36], [-14, 42], [6, 44]]) o += S(k.ribbon([[x - 14 * s, y + 10 * s], [x + a * s - 6 * s, y + 22 * s], [x + a * s - 12 * s, y + b * s]], [5 * s, 4 * s, 1.5 * s]), "part");
    o += Ov(x - 24 * s, y + 6 * s, 20 * s, 15 * s, "bold");
    for (const d of [0, 14]) o += L([[x - (34 - d) * s, y - 6 * s], [x - (38 - d) * s, y - 26 * s]], "part") + C(x - (38 - d) * s, y - 29 * s, 5 * s, "part") + k.dot(x - (39 - d) * s, y - 29 * s, 2 * s, INK);
    return o + S(at([[0, 0], [-14, -10], [-30, -6], [-32, 2], [-18, 0], [-28, 8], [-14, 14], [0, 10]], x - 38 * s, y + 16 * s, s), "bold");
  };
  const bird = (x, y, s) => S(at([[-42, -4], [-20, -18], [2, -20], [8, -36], [22, -40], [32, -32], [30, -22], [24, -16], [24, -2], [8, 12], [-16, 12]], x, y, s), "bold") + L(at([[32, -32], [66, -24]], x, y, s), "bold") + C(x + 21 * s, y - 31 * s, 2.5 * s, "small") + L(at([[-24, -8], [-4, -4], [12, -8]], x, y, s), "small") + L(at([[-6, 12], [-10, 40], [-2, 40]], x, y, s), "part") + L(at([[6, 11], [10, 38], [18, 38]], x, y, s), "part");
  return { crab, bird };
};
