module.exports = function (c) {
  const { L, S, C, k, INK, log, specks, scallop, limpet } = c;
  return {
    rc: { level: 2, title: "Driftwood Creatures", how: "Wake them up", inspired: "a beach find", about: "Driftwood has floated in the sea. Waves and sand rub it smooth. What does it look like?" },
    draw() {
      // the first one is awake
      let s = "";
      for (const [x, b] of [[190, 395], [260, 405], [420, 405], [500, 398]]) s += S(k.ribbon([[x, b - 40], [x - 8, b - 8], [x + 6, b + 16]], [11, 8, 5]), "bold");
      s += log(130, 330, 520, 90);
      for (const x of [590, 632]) s += C(x, 304, 17, "bold") + k.dot(x + 4, 306, 7, INK);
      s += L([[585, 340], [612, 356], [642, 340]], "bold") + S([[130, 300], [70, 268], [88, 310], [58, 340], [128, 345]], "bold");
      s += log(110, 590, 600, 100, -5) + log(150, 850, 480, 130, 4);
      s += specks(60, 940, 800, 1010, 90) + scallop(720, 970, 28, 20) + limpet(100, 975, 0.6);
      return s;
    }
  };
};
