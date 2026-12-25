module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "Something in the Cave", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, gearPts, starPts, heartPts, dot, INK, PREV, GUIDE, WT } = k;
    const hard = w => ({ w, soft: false });
    let s = "";
    // inside a cave: the champion's lantern, eyes in the dark; scribble tight far away, loose near the light
    s += solid([[55,1015],[55,500],[120,300],[260,210],[430,195],[610,230],[750,340],[795,520],[795,1015]], { w: WT.edge });
    [[180,252,30,330],[330,200,30,300],[520,205,30,320],[680,275,28,360]].forEach(([x,y,w,t]) => s += solid([[x-w,y+8],[x+w,y+8],[x,t]], hard(WT.bold)));
    s += line([[55,940],[795,940]], hard(WT.bold));
    const eyes = (x, y, r) => solid(earc(x - r*1.4, y, r, r*1.2, 0, 360, 24), { w: WT.bold }) + solid(earc(x + r*1.4, y, r, r*1.2, 0, 360, 24), { w: WT.bold }) + dot(x - r*1.2, y + 4, r*0.5, INK) + dot(x + r*1.6, y + 4, r*0.5, INK);
    s += eyes(590, 470, 34) + eyes(230, 420, 15) + eyes(690, 700, 11);
    // the scribble is started in the top corner
    const p = []; for (let i = 0; i <= 260; i++) { const a = i * 0.9, col = Math.floor(i / 52), u = (i % 52) / 52;
      const down = col % 2 ? 1 - u : u; p.push([560 + col * 36 + 24 * Math.cos(a), 290 + col * 14 + down * (100 - col * 6) + 22 * Math.sin(a)]); }
    s += line(p, { w: WT.fine });
    // rings of light
    [150, 260].forEach(r => s += line(earc(285, 750, r, r, -150, 45, 40), { w: WT.part, c: PREV, dash: "10 14" }));
    // the champion and lantern
    s += solid([[150,850],[140,938],[175,938],[185,890],[200,938],[235,938],[220,850]], hard(WT.bold));
    s += solid([[145,740],[220,740],[232,855],[135,855]], hard(WT.edge));
    s += solid(circ(182, 695, 48, 40), { w: WT.edge }) + dot(200, 690, 6, INK) + solid([[136,680],[182,620],[232,680]], hard(WT.bold));
    s += solid(ribbon([[200,770],[240,775],[272,725]], [14,11,9]), { w: WT.bold });
    s += line(earc(285, 720, 18, 18, 180, 360, 14), { w: WT.bold });
    s += solid([[260,725],[312,725],[320,795],[252,795]], hard(WT.edge)) + solid([[286,740],[300,765],[286,782],[272,765]], { w: WT.part });
    return s;
  }
};
