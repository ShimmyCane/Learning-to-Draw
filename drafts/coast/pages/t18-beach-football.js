module.exports = function (c) {
  const { L, football, dash, specks, scallop, rock, wave, dotted, num, k } = c;
  return {
    rc: { level: 2, title: "The Big Catch", how: "Who threw? Who catches?", inspired: "a game on the sand", about: "A football that spins flies straighter. Draw the throw, the catch and the cheering." },
    draw() {
      let s = k.dotted(k.smooth([[170, 640], [270, 420], [420, 330], [560, 380], [640, 520]], 12), 26, 3);
      s += football(420, 330, 1.6, -5);
      s += L([[310, 300], [342, 304]], "part") + L([[300, 335], [336, 333]], "part") + L([[312, 370], [344, 360]], "part");
      s += L([[50, 880], [300, 866], [560, 884], [800, 872]], "bold");
      for (const x of [90, 760]) s += L([[x - 14, 940], [x, 900], [x + 14, 940]], "part", { close: true, fill: "#fff", soft: false });
      s += L([[50, 240], [800, 240]], "part") + wave(330, 225, 0.55) + wave(450, 225, 0.55) + wave(570, 225, 0.55);
      return s + specks(60, 950, 800, 1012, 80) + scallop(430, 975, 24, -20);
    }
  };
};
