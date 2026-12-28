module.exports = function (c) {
  const { L, dash, k, scallop, mussel, limpet, turban, cone, star5 } = c;
  return {
    rc: { level: 1, title: "The Shell Museum", how: "Draw what you found", inspired: "the old cabinets of shells", about: "Every shell was once a home. Look for lines, bumps and swirls before you draw." },
    draw() {
    let s = L([[60, 200], [790, 200], [790, 1015], [60, 1015]], "edge", { close: true, soft: false }) + L([[72, 212], [778, 212], [778, 1003], [72, 1003]], "small", { close: true, soft: false });
    for (const x of [307, 542]) s += L([[x, 212], [x, 1003]], "part");
    for (const y of [475, 738]) s += L([[72, y], [778, y]], "part");
    const label = (x, y) => L([[x - 58, y], [x + 58, y], [x + 58, y + 26], [x - 58, y + 26]], "small", { close: true, soft: false });
    s += scallop(190, 400, 92) + mussel(424, 340, 1.8, -25) + limpet(660, 345, 1.8) + turban(190, 610, 1.7) + cone(424, 610, 1.8, -20) + star5(660, 598, 85, 8);
    for (const y of [437, 700]) for (const x of [190, 424, 660]) s += label(x, y);
    for (const x of [190, 424, 660]) s += label(x, 965);
    s += dash(k.circ(190, 850, 60)) ;
    return s;
    }
  };
};
