module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "The Invisible Creature", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, dot, earc, WT } = k;
    let s = "";
    const knight = (x, face) => {
      let o = "";
      o += solid([[x - 40, 760], [x - 40, 930], [x - 6, 930], [x - 6, 800], [x + 6, 800], [x + 6, 930], [x + 40, 930], [x + 40, 760]], { w: WT.part, soft: false });
      o += solid([[x - 52, 520], [x + 52, 520], [x + 58, 770], [x - 58, 770]], { w: WT.edge, soft: false });
      o += solid([[x - 52, 540], [x - 78, 680], [x - 64, 690], [x - 40, 560]], { w: WT.part, soft: false });
      o += solid([[x + 52, 540], [x + 78, 680], [x + 64, 690], [x + 40, 560]], { w: WT.part, soft: false });
      o += solid([[x - 52, 520], ...earc(x, 520, 52, 52, 180, 360, 24), [x + 52, 540], [x - 52, 540]], { w: WT.edge });
      o += line([[x - 36, 538], [x + 36, 538]], { w: WT.part, soft: false });
      o += dot(x - 14 + face * 8, 528, 6, k.INK) + dot(x + 14 + face * 8, 528, 6, k.INK);
      return o;
    };
    // far things first
    s += line([[60, 930], [790, 930]], { w: WT.part, soft: false });
    s += knight(150, 1) + knight(270, 1) + knight(530, -1) + knight(650, -1);
    // two clawed feet, with nothing above them
    const foot = (ax, ay, dir) => {
      // ankle at (ax, ay); toes point in dir. One outline with three claws on the toe end.
      const at = (x, y) => [ax + dir * x, ay + y];
      return solid([at(-20, -34), at(-26, -8), at(-22, 26), at(24, 30), at(62, 50), at(40, 22), at(74, 18), at(40, 6), at(66, -8), at(30, -4), at(14, -34)], { w: WT.edge, soft: false });
    };
    s += foot(330, 896, -1) + foot(470, 896, 1);
    return s;
  }
};
