/* The Bow and Its Shadow (rough sketch). Three bows: at rest, half drawn, fully drawn. The last archer has only arms. */
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "The Bow and Its Shadow", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, ribbon, text, INK, WT } = k;
    let s = "";

    // one bow: limbs bend more as it is drawn; the string runs from tip to tip through the pull point
    const bow = (x, y, bend, pull) => {
      const keys = [[x + 14, y - 150], [x - 20 - bend * 0.5, y - 78], [x - 40 - bend, y], [x - 20 - bend * 0.5, y + 78], [x + 14, y + 150]];
      let o = solid(ribbon(keys, [7, 11, 14, 11, 7]), { w: WT.part });
      o += line([[x + 14, y - 150], [x + pull, y], [x + 14, y + 150]], { w: WT.fine, soft: false });
      return o;
    };

    // 1 at rest (string straight)
    s += bow(200, 350, 0, 14);
    // 2 half drawn
    s += bow(400, 600, 25, 55);
    // 3 fully drawn, held by an archer who is only arms (no body)
    s += bow(540, 830, 50, 95);
    const grip = [540 - 40, 830];
    const front = [[grip[0], grip[1]], [grip[0] + 130, grip[1] - 20], [grip[0] + 250, grip[1] - 30]];
    const drawArm = [[540 + 95, 830], [540 + 170, 855], [540 + 240, 880]];
    s += solid(ribbon(front, [9, 12, 15]), { w: WT.part });
    s += solid(ribbon(drawArm, [8, 11, 15]), { w: WT.part });

    // the order matters: 1, 2, 3
    s += text(90, 240, "1", { size: 44, anchor: "middle", font: "gear", weight: 700 });
    s += text(300, 470, "2", { size: 44, anchor: "middle", font: "gear", weight: 700 });
    s += text(430, 690, "3", { size: 44, anchor: "middle", font: "gear", weight: 700 });

    return s;
  }
};
