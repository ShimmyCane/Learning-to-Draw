module.exports = function (c) {
  const { PREV, L, C, at, specks, k, scallop, mussel, limpet, star5, crest, wave } = c;
  return {
    rc: { level: 1, title: "The Sea Steps Back", how: "Draw the waves", inspired: "Katsushika Hokusai", about: "Hokusai drew waves with curling claws. When the tide goes out, more beach appears." },
    draw() {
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
    }
  };
};
