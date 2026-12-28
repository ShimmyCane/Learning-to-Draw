module.exports = function (c) {
  const { L, S, C, Ov, umbrella, football, scallop, wave, specks, glider } = c;
  return {
    rc: { level: 2, title: "Who Is at the Beach?", how: "Fill it with people", inspired: "Joaquín Sorolla", about: "Sorolla painted sunny beaches full of children, moving fast to catch the bright light." },
    draw() {
      let s = L([[50, 300], [800, 300]], "part") + glider(640, 240, 0.7) + C(110, 240, 28, "bold");
      s += wave(150, 345, 0.8) + wave(420, 345, 0.8) + wave(690, 345, 0.8);
      s += L([[50, 420], [200, 400], [400, 428], [600, 402], [800, 420]], "bold");
      const towel = (x, y) => { let o = L([[x, y], [x + 190, y - 8], [x + 215, y + 66], [x + 22, y + 76]], "bold", { close: true, fill: "#fff", soft: false }); for (const u of [30, 55, 140, 165]) o += L([[x + u, y - 1], [x + u + 23, y + 72]], "small"); return o; };
      // one person resting, to show how
      s += umbrella(164, 620, 90, -10) + towel(110, 640) + C(150, 668, 20, "bold") + S([[168, 658], [250, 660], [252, 686], [170, 684]], "bold") + L([[250, 666], [300, 672]], "edge") + L([[250, 682], [298, 690]], "edge") + C(144, 664, 3, "small") + L([[140, 674], [150, 680], [160, 674]], "small");
      s += umbrella(690, 600, 80, 12) + towel(530, 640) + towel(120, 850) + umbrella(600, 900, 70, -6);
      s += football(420, 760, 0.6, 20) + scallop(360, 960, 24) + specks(60, 980, 800, 1015, 60);
      return s;
    }
  };
};
