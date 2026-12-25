// Shadow Puppets (rough sketch). A lit wall with two animal shadows; four hands below, two drawn, two left for the child.
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "Shadow Puppets", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    // the wall: a tall lit rectangle with a thick edge
    s += L([[100, 230], [750, 230], [750, 560], [100, 560], [100, 230]], WT.edge, hard);
    // a rabbit shadow: head, body, two long ears (light grey, the wall shows through the outline)
    const sh = { c: k.GUIDE, fill: k.GUIDE };
    s += S(k.ribbon([[228, 390], [220, 320], [214, 262]], [22, 16, 12]), WT.part, { c: k.INK, fill: k.GUIDE });
    s += S(k.ribbon([[262, 390], [270, 322], [276, 262]], [22, 16, 12]), WT.part, { c: k.INK, fill: k.GUIDE });
    s += S(k.circ(246, 420, 46), WT.part, { c: k.INK, fill: k.GUIDE });
    s += S(k.circ(246, 520, 70), WT.part, { c: k.INK, fill: k.GUIDE });
    // a bird shadow: a head, a beak, a wing spread high
    s += S(k.circ(600, 380, 30), WT.part, { c: k.INK, fill: k.GUIDE });
    s += S([[626, 372], [680, 384], [626, 394]], WT.part, Object.assign({ c: k.INK, fill: k.GUIDE }, hard));
    s += S(k.ribbon([[590, 420], [520, 380], [440, 300]], [54, 40, 6]), WT.part, { c: k.INK, fill: k.GUIDE });
    // hands: two drawn (a rabbit hand, a bird hand), two dotted for the child
    const hand = (cx, pose, dotted) => {
      const base = [[cx - 52, 790], [cx - 56, 700], [cx + 50, 700], [cx + 56, 790], [cx + 38, 850], [cx - 30, 850]];
      const wrist = [[cx - 30, 850], [cx - 34, 1000], [cx + 34, 1000], [cx + 38, 850]];
      const digits = pose.map((len, i) => { const x = cx - 40 + i * 26; return k.ribbon([[x, 712], [x + (i - 1.5) * 2, 712 - len / 2], [x + (i - 1.5) * 4, 712 - len]], [12, 11, 9]); });
      if (dotted) return k.dotted(base, 20, 3) + k.dotted(wrist, 20, 3);
      return digits.map(d => S(d, WT.part)).join("") + S(base, WT.edge, { soft: true }) + S(wrist, WT.part, hard);
    };
    s += hand(190, [120, 110, 40, 0], false);
    s += hand(420, [60, 130, 110, 60], false);
    s += hand(610, [0, 0, 0, 0], true);
    s += hand(120, [0, 0, 0, 0], true);
    return s;
  }
};
