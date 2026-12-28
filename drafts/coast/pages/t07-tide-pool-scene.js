module.exports = function (c) {
  const { L, rock, mussel, limpet, star5, barnacle, anemone, shy, crab } = c;
  return {
    rc: { level: 2, title: "The Pool Between the Rocks", how: "Fill the pool", inspired: "Ernst Haeckel", about: "A tide pool is a little sea left behind in the rocks when the water goes out." },
    draw() {
    const pool = [[150, 390], [280, 330], [420, 360], [560, 315], [690, 400], [725, 540], [660, 640], [715, 770], [610, 875], [450, 850], [310, 900], [170, 830], [135, 700], [200, 600], [120, 500]];
    let s = rock(50, 200, 260, 190) + rock(250, 215, 250, 130) + rock(550, 195, 250, 210) + rock(50, 420, 90, 260) + rock(720, 440, 80, 300) + rock(50, 830, 240, 190) + rock(240, 915, 300, 105) + rock(520, 885, 280, 135);
    s += L(pool, "edge", { close: true }) + L(pool.map(([x, y]) => [425 + (x - 425) * 0.93, 610 + (y - 610) * 0.93]), "fine", { close: true });
    s += anemone(230, 760, 80, 70, 13) + star5(590, 800, 52, 20) + shy(600, 420, 34) + shy(655, 455, 24) + crab(330, 420, 0.8);
    for (const [x, y, r] of [[90, 300, 15], [118, 318, 11], [760, 320, 16], [738, 345, 10], [130, 930, 17], [700, 960, 14], [400, 970, 12], [420, 978, 9]]) s += barnacle(x, y, r);
    return s + mussel(330, 270, 0.7, -60) + mussel(358, 278, 0.7, -75) + mussel(386, 280, 0.7, -95) + limpet(660, 260, 0.8);
    }
  };
};
