module.exports = function (c) {
  const { L, S, Ov, dash, specks, k, scallop, limpet, star5 } = c;
  return {
    rc: { level: 1, title: "The Sand Kingdom", how: "Keep building", inspired: "Felix Gear Wars", about: "Wet sand sticks because a little water holds the grains together." },
    draw() {
    let s = L([[50, 860], [200, 848], [380, 862], [560, 846], [800, 858]], "part");
    const tower = (x, y, w, h) => { let o = S([[x, y + h], [x + 6, y], [x + w - 6, y], [x + w, y + h]], "bold"); const b = (w - 4) / 5; const top = [[x + 2, y]]; for (let i = 0; i < 5; i++) { const u = x + 2 + i * b, v = i % 2 ? y - 8 : y - 26; top.push([u, v], [u + b, v]); } top.push([x + w - 2, y]); o += L(top, "bold", { close: true, fill: "#fff", soft: false }); return o + S([[x + w * 0.4, y + 60], [x + w * 0.4, y + 40], [x + w * 0.5, y + 30], [x + w * 0.6, y + 40], [x + w * 0.6, y + 60]], "part"); };
    s += tower(80, 620, 110, 240) + S([[190, 720], [300, 720], [300, 860], [190, 860]], "bold") + tower(300, 660, 90, 200) + S([[222, 860], [222, 800], [245, 780], [268, 800], [268, 860]], "part");
    s += L([[135, 594], [135, 520]], "part") + S([[135, 522], [185, 536], [135, 556]], "part") + scallop(245, 752, 22) + limpet(105, 790, 0.45) + star5(345, 770, 18, 10);
    s += dash([[440, 852], [447, 700], [533, 700], [540, 852]], "part") + L([[440, 852], [443, 790]], "bold") + L([[540, 852], [537, 805]], "bold");
    // bucket and spade
    s += S([[612, 900], [712, 900], [698, 990], [626, 990]], "bold") + Ov(662, 900, 50, 12, "part") + L([[614, 898], [662, 850], [710, 898]], "part") + L([[622, 940], [702, 940]], "small");
    s += S(k.ribbon([[500, 905], [535, 945]], [7, 7]), "part") + S([[482, 896], [492, 884], [522, 894], [508, 912]], "part") + S([[524, 944], [548, 930], [586, 958], [594, 992], [560, 996], [528, 972]], "bold") + L([[540, 950], [578, 980]], "fine");
    s += specks(60, 875, 480, 1010, 160) + specks(730, 875, 800, 1010, 30);
    return s;
    }
  };
};
