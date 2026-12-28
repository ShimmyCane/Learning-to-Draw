module.exports = function (c) {
  const { INK, L, S, C, Ov, specks, k, rock, star5, barnacle, tent, column, anemone } = c;
  return {
    rc: { level: 1, title: "Hello, Anemone", how: "Draw the arms", inspired: "Ernst Haeckel", about: "Haeckel drew sea anemones like flowers, but they are animals. Their arms catch food." },
    draw() {
    let s = L([[50, 232], [140, 220], [230, 236], [330, 222], [430, 236], [540, 220], [650, 236], [800, 224]], "part") + L([[90, 252], [170, 244], [240, 254]], "fine");
    s += rock(50, 520, 420, 160) + anemone(255, 420, 185, 190, 19, 0.96);
    s += rock(470, 560, 330, 120) + column(640, 420, 150, 170) + Ov(640, 420, 82, 26, "bold") + Ov(640, 420, 20, 7, "small") + tent(575, 434, 525, 488, 9, -0.2) + tent(600, 442, 580, 510, 9, -0.2);
    s += rock(90, 900, 300, 120) + column(230, 790, 130, 150) + Ov(230, 790, 72, 23, "bold") + Ov(230, 790, 18, 6, "small");
    s += rock(420, 930, 380, 90) + column(590, 820, 190, 150) + Ov(590, 820, 104, 32, "bold") + Ov(590, 820, 26, 9, "small");
    // a small fish swims by
    s += Ov(700, 290, 44, 22, "bold") + S([[742, 290], [776, 268], [768, 292], [776, 312]], "bold") + C(678, 284, 5, "small") + k.dot(677, 284, 2.5, INK) + L([[692, 272], [700, 290], [692, 308]], "small") + C(640, 262, 6, "fine") + C(626, 244, 4, "fine");
    return s + star5(415, 960, 40, 12) + barnacle(120, 935, 16) + barnacle(150, 945, 12) + barnacle(760, 970, 14) + specks(60, 990, 800, 1018, 60);
    }
  };
};
