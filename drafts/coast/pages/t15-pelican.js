module.exports = function (c) {
  const { L, pelican, glider, rock, scallop, dash } = c;
  return {
    rc: { level: 1, title: "The Big Pouch", how: "What did it scoop?", inspired: "John James Audubon", about: "Audubon painted birds life size. A brown pelican dives headfirst to scoop up fish." },
    draw() {
      let s = glider(150, 270, 1) + glider(330, 246, 0.85) + glider(470, 285, 0.7);
      s += dash([[540, 290], [640, 262], [760, 275]]);
      s += rock(60, 560, 320, 80) + pelican(200, 570, 1);
      // a second, giant pouch: the child fills it
      s += L([[70, 700], [330, 690], [600, 706], [760, 730], [795, 752]], "edge");
      s += L([[70, 700], [90, 850], [200, 960], [380, 1000], [560, 955], [700, 860], [795, 752]], "edge");
      s += L([[70, 718], [330, 710], [600, 726], [770, 752]], "part") + L([[110, 850], [200, 925], [300, 960]], "fine");
      return s;
    }
  };
};
