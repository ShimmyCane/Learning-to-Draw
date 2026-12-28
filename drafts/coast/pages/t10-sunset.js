module.exports = function (c) {
  const { L, C, num, specks, k } = c;
  return {
    rc: { level: 2, title: "Goodbye, Sun", how: "Finish the sunset", inspired: "Claude Monet", about: "Monet painted one view again and again, because the light kept changing." },
    draw() {
    let s = "";
    const panel = (y, h) => L([[50, y], [800, y], [800, y + h], [50, y + h]], "bold", { close: true, soft: false });
    // three little ones that follow on: high, lower, half gone
    [[50, 0], [305, 1], [560, 2]].forEach(([x, i]) => {
      s += L([[x, 200], [x + 240, 200], [x + 240, 380], [x, 380]], "part", { close: true, soft: false }) + L([[x, 320], [x + 240, 320]], "part");
      const y = [245, 285, 320][i];
      s += i < 2 ? C(x + 120, y, 30, "bold") : L(k.earc(x + 120, 320, 30, 30, 180, 360), "bold");
      for (const [dx, dy] of [[0, 338], [-20, 352], [15, 366]]) if (i) s += L([[x + 95 + dx, dy], [x + 145 + dx, dy]], "small");
      s += num(x + 24, 224, i + 1);
    });
    s += panel(410, 605) + L([[50, 700], [800, 700]], "bold") + L(k.earc(425, 700, 105, 105, 180, 360), "bold");
    s += L([[50, 700], [95, 665], [140, 668], [185, 640], [215, 700]], "bold") + L([[96, 665], [120, 684]], "small");
    for (const [x, y, w] of [[370, 726, 110], [395, 750, 60], [360, 776, 130]]) s += L([[x, y], [x + w / 2, y - 3], [x + w, y]], "small");
    s += L([[150, 500], [175, 486], [200, 500], [225, 486], [250, 500]], "part") + L([[262, 528], [278, 518], [294, 528], [310, 518], [326, 528]], "part");
    s += L([[560, 520], [600, 505], [650, 515], [700, 500], [730, 520], [690, 535], [620, 532], [560, 520]], "small");
    s += L([[50, 900], [180, 885], [330, 915], [480, 890], [640, 925], [800, 905]], "part") + L([[50, 925], [200, 912], [340, 938], [500, 915], [640, 945], [800, 930]], "fine") + specks(60, 955, 800, 1008, 90);
    return s;
    }
  };
};
