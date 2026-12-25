/* Light the Golem (LD-K2). Redrawn 2026-12-25 from the first version.
   Art idea: a stone golem made of rounded boulders, with a bird on its shoulder.
   Two suns, no letters: the child picks one and shades the side it cannot reach.
   Layout (page coordinates, drawing box x 50-800, y 190-1020):
     suns         (120,250) and (730,250), dashed rays toward the golem
     head         boulder centre (390,372), rx 80 ry 74, sunk into the shoulders
     torso        boulder centre (390,620), rx 200 ry 172; chest panel (390,612), carved spiral begun
     shoulders    boulders (168,500) and (612,500), r 60
     arms         thick rounded ribbons from the shoulders to the fists (r 48 at y 748)
     bird         on the right shoulder, (620,440)
     hips         boulder centre (390,812), rx 170 ry 46
     legs         stone columns at x 292 and 492, y 840..930
     feet         flat boulders (290,962) and (492,962), rx 84 ry 40
     ground       y 1002; dashed shadows: lamp A (left sun) throws to the right, lamp B to the left
   Light: the left upper arm is shaded very lightly (three fine lines) as a taste. */
module.exports = {
  rc: { cat: "K", type: 2, level: 2, title: "Light the Golem", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, dot, circ, earc, ribbon, INK, PREV, TRACE, WT } = k;
    let s = "";

    // a rounded boulder: the outline wobbles so it reads as cut rock, not a ball bearing
    const rock = (cx, cy, rx, ry, ph = 0) => {
      const o = [];
      for (let i = 0; i <= 48; i++) {
        const t = i / 48 * 2 * Math.PI, q = 1 + 0.045 * Math.sin(3 * t + ph) + 0.03 * Math.sin(5 * t + 2 * ph);
        o.push([cx + rx * q * Math.cos(t), cy + ry * q * Math.sin(t)]);
      }
      return o;
    };
    const stone = (cx, cy, rx, ry, ph, w = WT.part) => solid(rock(cx, cy, rx, ry, ph), { w });
    // moss: a few small open scallops along the top of a stone
    const moss = (cx, cy, n) => {
      let o = "";
      for (let i = 0; i < n; i++) o += line(earc(cx + i * 13 - (n - 1) * 6.5, cy + (i % 2) * 4, 6, 4, 180, 360), { w: WT.fine });
      return o;
    };

    // the two suns: no letters; each has dashed rays toward the golem
    [[120, 250], [730, 250]].forEach(([x, y]) => {
      s += line(circ(x, y, 22), { w: WT.part, close: true, fill: "#fff" });
      for (let a = 0; a < 360; a += 45) {
        const r = a * Math.PI / 180;
        s += line([[x + 30 * Math.cos(r), y + 30 * Math.sin(r)], [x + 44 * Math.cos(r), y + 44 * Math.sin(r)]], { w: WT.small });
      }
    });
    s += line([[160, 276], [256, 420]], { w: WT.fine, c: PREV, dash: "8 10" });
    s += line([[690, 276], [584, 420]], { w: WT.fine, c: PREV, dash: "8 10" });

    // ground, and the two shadows the child can fill (dashed)
    s += line([[110, 1002], [700, 1002]], { w: WT.bold, c: TRACE });
    s += line([[560, 1000], [730, 1000], [706, 952], [536, 952]], { w: WT.small, c: TRACE, close: true, dash: "10 9" });
    s += line([[220, 1000], [52, 1000], [76, 952], [244, 952]], { w: WT.small, c: TRACE, close: true, dash: "10 9" });

    // legs and feet, the hips
    s += solid(ribbon([[316, 820], [306, 880], [292, 932]], [44, 40, 40]), { w: WT.part });
    s += solid(ribbon([[464, 820], [474, 880], [492, 932]], [44, 40, 40]), { w: WT.part });
    s += stone(290, 962, 84, 40, 0.6) + stone(492, 962, 84, 40, 2.4);
    s += stone(390, 800, 128, 50, 1.1);

    // arms behind the torso: thick, rounded, ending in fists
    s += solid(ribbon([[168, 500], [150, 610], [154, 740]], [46, 40, 42]), { w: WT.part });
    s += solid(ribbon([[612, 500], [630, 610], [626, 740]], [46, 40, 42]), { w: WT.part });

    // the torso: one big boulder
    s += solid(rock(390, 620, 200, 172, 0.3), { w: WT.edge });
    // a few cracks and grit, short and curved
    s += line([[254, 540], [268, 574], [258, 604], [274, 628]], { w: WT.fine });
    s += line([[526, 668], [514, 700], [530, 730]], { w: WT.fine });
    s += line([[330, 752], [352, 744], [372, 756]], { w: WT.fine });
    s += moss(300, 486, 4);
    // the chest panel: a sunken square with a carved spiral begun in it
    s += solid([[322, 548], [458, 548], [460, 684], [320, 684]], { w: WT.part });
    s += line(spiral(390, 616), { w: WT.part });

    // the shoulders
    s += stone(168, 500, 60, 58, 0.4) + stone(612, 500, 60, 58, 1.9);
    // one upper arm shaded very lightly: three short lines on the inside
    s += line([[196, 540], [182, 580]], { w: WT.fine }) + line([[204, 560], [192, 598]], { w: WT.fine }) + line([[212, 580], [202, 614]], { w: WT.fine });

    // the fists, with three rounded knuckles each (open circles, not black)
    s += stone(154, 748, 48, 46, 2.2) + stone(626, 748, 48, 46, 0.7);
    [[136, 716], [154, 710], [172, 716]].forEach(([x, y]) => { s += line(earc(x, y, 6, 6, 180, 360), { w: WT.fine }); });
    [[608, 716], [626, 710], [644, 716]].forEach(([x, y]) => { s += line(earc(x, y, 6, 6, 180, 360), { w: WT.fine }); });

    // the bird on the right shoulder: a small round body, head and beak
    s += solid(earc(620, 444, 17, 11, 0, 360), { w: WT.small });
    s += solid(circ(636, 428, 8), { w: WT.small });
    s += line([[642, 425], [652, 429], [642, 433]], { w: WT.small });
    s += dot(639, 426, 2, INK);
    s += line([[606, 448], [592, 440], [588, 450]], { w: WT.small });

    // the head: a boulder sunk between the shoulders, brow, two eyes, a flat mouth
    s += solid(rock(390, 378, 80, 70, 0.8), { w: WT.part });
    s += moss(340, 306, 3);
    s += line([[340, 350], [372, 344], [384, 352]], { w: WT.part }) + line([[440, 350], [408, 344], [396, 352]], { w: WT.part });
    s += dot(365, 382, 3.4, INK) + dot(415, 382, 3.4, INK);
    s += line([[360, 420], [390, 426], [420, 420]], { w: WT.part });
    s += line([[428, 390], [424, 402], [434, 410]], { w: WT.fine });

    // grit on the big stone, dots kept small
    let seed = 7; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    for (let i = 0; i < 22; i++) {
      const x = 240 + rnd() * 300, y = 470 + rnd() * 300;
      if (Math.hypot((x - 390) / 200, (y - 620) / 172) < 0.9 && Math.abs(x - 390) > 80) s += dot(x, y, 2, TRACE);
    }
    return s;

    function spiral(cx, cy) {
      const pts = [];
      for (let i = 0; i <= 60; i++) {
        const t = i / 60 * 3.2 * Math.PI, r = 3 + t * 4.4;
        pts.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]);
      }
      return pts;
    }
  }
};
