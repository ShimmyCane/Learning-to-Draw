module.exports = function (c) {
  const { L, S, C, Ov, specks, wave, dash, num } = c;
  return {
    rc: { level: 2, title: "Run! A Wave!", how: "Draw yourself running", inspired: "Winslow Homer", about: "Homer painted the sea for years. Watch a wave: it rushes up, stops, then slides back." },
    draw() {
      let s = wave(200, 520, 2.5) + wave(130, 400, 1.2);
      s += L([[50, 570], [200, 590], [320, 660], [380, 780], [430, 900], [440, 1015]], "bold");
      for (const [x, y] of [[330, 640], [368, 700], [392, 790], [425, 860], [445, 960], [345, 610]]) s += C(x, y, 7, "small");
      for (let i = 0; i < 7; i++) s += Ov(430 + i * 46, 930 - i * 26 + (i % 2) * 24, 9, 16, "part", 62);
      // one runner to show how: a stick-and-shape child, running away
      const x = 668, y = 270;
      s += C(x, y, 26, "bold") + L([[x - 20, y - 16], [x - 44, y - 24]], "part") + L([[x - 24, y - 4], [x - 50, y - 6]], "part");
      s += S([[x - 12, y + 24], [x + 14, y + 28], [x + 8, y + 84], [x - 26, y + 78]], "bold");
      s += L([[x - 12, y + 80], [x - 34, y + 112], [x - 62, y + 112]], "edge") + L([[x + 4, y + 84], [x + 36, y + 104], [x + 40, y + 136]], "edge");
      s += L([[x - 6, y + 40], [x - 38, y + 52], [x - 46, y + 32]], "bold") + L([[x + 6, y + 40], [x + 38, y + 44], [x + 52, y + 20]], "bold");
      s += C(x + 10, y - 4, 3, "small") + L([[x + 6, y + 10], [x + 16, y + 14], [x + 22, y + 6]], "small");
      return s + specks(470, 940, 800, 1015, 50);
    }
  };
};
