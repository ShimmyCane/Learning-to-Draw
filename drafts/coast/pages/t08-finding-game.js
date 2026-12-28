module.exports = function (c) {
  const { L, C, word, rock, scallop, mussel, limpet, turban, cone, star5, barnacle, anemone, shy, crab } = c;
  return {
    rc: { level: 1, title: "Rock Scramble", how: "Find, then hide more", inspired: "a day of looking closely", about: "Look slowly. Tide pool animals hide by looking like the rocks around them." },
    draw() {
    let s = "";
    for (const [x, y, w, h] of [[50, 210, 330, 180], [360, 240, 280, 150], [600, 205, 200, 210], [120, 370, 300, 170], [400, 380, 320, 170], [50, 480, 180, 190], [650, 420, 150, 220], [200, 530, 290, 160], [470, 540, 260, 170], [50, 660, 280, 160], [320, 670, 260, 150], [560, 660, 240, 180]]) s += rock(x, y, w, h);
    s += star5(215, 335, 30, 30) + limpet(520, 300, 0.7) + crab(690, 365, 0.55) + mussel(250, 490, 0.55, -30) + shy(580, 505, 24) + barnacle(100, 610, 13) + barnacle(122, 618, 10) + scallop(380, 660, 30, -25) + turban(610, 640, 0.55) + cone(160, 780, 0.55, 30) + anemone(440, 765, 34, 26, 9) + limpet(690, 790, 0.6);
    s += L([[50, 850], [800, 850]], "part") + word(130, 888, "find:");
    s += star5(220, 940, 30) + limpet(320, 942, 0.7) + crab(440, 940, 0.55) + scallop(545, 965, 34) + turban(640, 945, 0.55) + anemone(740, 932, 34, 28, 9);
    for (const x of [220, 320, 430, 545, 640, 740]) s += C(x, 1000, 13, "part");
    return s;
    }
  };
};
