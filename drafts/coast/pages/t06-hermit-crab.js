module.exports = function (c) {
  const { L, S, Ov, dash, specks, limpet, turban, cone, crab } = c;
  return {
    rc: { level: 1, title: "House Hunting", how: "Build it a home", inspired: "a hermit crab", about: "A hermit crab borrows an empty shell. When it grows, it moves to a bigger one." },
    draw() {
    let s = crab(360, 620, 3.4, false);
    s += dash([[335, 560], [370, 420], [450, 330], [580, 300], [700, 360], [745, 480], [720, 600], [620, 665], [450, 675], [340, 640]], "part");
    s += L([[50, 800], [200, 786], [380, 800], [560, 788], [800, 802]], "part") + specks(60, 810, 800, 850, 70);
    // ideas he has seen
    s += turban(130, 920, 1.5) + cone(290, 935, 1.4, -15) + limpet(440, 935, 1.3);
    s += L([[545, 900], [552, 975], [610, 975], [618, 900]], "bold") + Ov(581, 900, 37, 10, "part") + L([[548, 925], [581, 933], [615, 925]], "small");
    s += S([[680, 975], [682, 930], [700, 900], [735, 892], [770, 905], [782, 940], [780, 975]], "bold") + Ov(732, 955, 22, 20, "part") + L([[690, 925], [730, 915], [775, 928]], "small");
    return s;
    }
  };
};
