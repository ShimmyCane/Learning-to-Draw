module.exports = function (c) {
  const { INK, L, word, k, scallop, limpet, star5, anemone, wave } = c;
  return {
    rc: { level: 1, title: "Low Tide Race", how: "Two players. Join two dots.", inspired: "Felix Gear Wars", about: "The sea comes in and goes out about twice a day. The moon pulls on it." },
    draw() {
    let s = word(425, 222, "Close a square: it is yours, go again. Most squares wins!", 26);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) s += k.dot(150 + c * 110, 310 + r * 110, 4.5, INK);
    // a finished square to show how
    s += L([[150, 310], [260, 310], [260, 420], [150, 420]], "bold", { close: true, soft: false }) + scallop(205, 388, 30);
    s += word(215, 850, "Player 1", 26) + word(635, 850, "Player 2", 26) + limpet(215, 892, 0.8) + star5(635, 890, 30);
    s += L([[90, 925], [340, 925], [340, 1010], [90, 1010]], "part", { close: true, soft: false }) + L([[510, 925], [760, 925], [760, 1010], [510, 1010]], "part", { close: true, soft: false });
    s += anemone(425, 915, 60, 60, 11);
    s += wave(100, 252, 0.6) + wave(745, 252, 0.6);
    return s;
    }
  };
};
