module.exports = function (c) {
  const { L, S, Ov, num, rock, anemone, shy } = c;
  return {
    rc: { level: 2, title: "Open, Then Shut", how: "What happens next?", inspired: "a tide pool", about: "When the tide goes out, anemones fold in and stick on bits of shell to stay damp." },
    draw() {
    let s = "";
    const panel = (x, y, n) => L([[x, y], [x + 360, y], [x + 360, y + 395], [x, y + 395]], "part", { close: true, soft: false }) + num(x + 30, y + 30, n);
    s += panel(50, 200, 1) + panel(440, 200, 2) + panel(50, 615, 3) + panel(440, 615, 4);
    s += L([[62, 285], [130, 272], [200, 288], [270, 272], [340, 286], [400, 276]], "small") + rock(80, 500, 300, 85) + anemone(230, 420, 135, 120, 15) + Ov(345, 260, 20, 10, "small") + S([[363, 260], [380, 250], [378, 270]], "small");
    s += L([[452, 470], [520, 458], [590, 474], [660, 458], [730, 472], [790, 462]], "small") + rock(470, 500, 300, 85) + shy(620, 505, 82);
    s += rock(80, 915, 300, 85);
    s += rock(470, 915, 300, 85);
    return s;
    }
  };
};
