module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "My Shadow Wants Cake", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, ribbon, earc, circ, smooth, gearPts, starPts, heartPts, dot, INK, PREV, GUIDE, WT } = k;
    const hard = w => ({ w, soft: false });
    let s = "";
    // four panels: the shadow gets ideas of its own; the last one is for the child
    const boxes = [[55,195],[430,195],[55,610],[430,610]];
    boxes.forEach(([x,y]) => s += line([[x,y],[x+365,y],[x+365,y+400],[x,y+400]], { w: WT.bold, close: true, soft: false }));
    const knight = (x, y) => {
      let t = solid([[x-28,y-70],[x-32,y],[x-8,y],[x,y-50],[x+8,y],[x+32,y],[x+28,y-70]], hard(WT.bold));
      t += solid([[x-35,y-150],[x+35,y-150],[x+40,y-65],[x-40,y-65]], hard(WT.bold));
      t += solid(circ(x, y-188, 40, 36), { w: WT.bold }) + line([[x-26,y-192],[x+26,y-192]], hard(WT.part));
      t += solid(smooth([[x,y-228],[x+15,y-262],[x+55,y-262],[x+35,y-240],[x,y-228]]), { w: WT.part });
      return t; };
    const shade = (cx, cy, arm) => {
      const parts = [earc(cx, cy-200, 45, 45, 0, 360, 36), ribbon([[cx,cy-155],[cx,cy-60]], [38,46]), ribbon([[cx-18,cy-60],[cx-28,cy]], [16,12]), ribbon([[cx+18,cy-60],[cx+28,cy]], [16,12])];
      if (arm) parts.push(ribbon(arm, [17,13,11]));
      let t = parts.map(p => solid(p, { w: WT.bold })).join("");
      for (let y = cy-240; y < cy; y += 15) for (let x = cx-44 + (Math.round(y/15)%2)*7; x < cx+46; x += 15) {
        const head = (x-cx)**2 + (y-cy+200)**2 < 36*36, body = Math.abs(x-cx) < 32 && y > cy-148 && y < cy-66;
        if (head || body) t += dot(x, y, 3.5, INK); }
      t += solid(circ(cx-15, cy-205, 9, 16), { w: WT.small }) + solid(circ(cx+15, cy-205, 9, 16), { w: WT.small }) + dot(cx-12, cy-205, 4, INK) + dot(cx+18, cy-205, 4, INK);
      return t; };
    const cake = (x, y) => {
      let t = solid([[x-55,y-60],[x+55,y-60],[x+55,y],[x-55,y]], hard(WT.bold));
      t += line([[x-55,y-38],[x-28,y-22],[x,y-38],[x+28,y-22],[x+55,y-38]], { w: WT.part });
      t += solid([[x-7,y-100],[x+7,y-100],[x+7,y-60],[x-7,y-60]], hard(WT.part)) + solid([[x,y-132],[x+10,y-112],[x,y-102],[x-10,y-112]], { w: WT.part });
      return t + line([[x-80,y+2],[x+80,y+2]], hard(WT.bold)); };
    // 1: together, watching the cake
    s += shade(130, 560) + knight(215, 560) + cake(330, 560);
    // 2: the shadow creeps off and reaches
    s += knight(495, 560) + shade(605, 560, [[620,430],[670,440],[705,465]]) + cake(710, 560);
    // 3: cake gone, shadow very round, knight amazed
    s += knight(130, 975) + solid(earc(300, 895, 80, 80, 0, 360, 50), { w: WT.edge });
    for (let y = 830; y < 970; y += 16) for (let x = 230 + (Math.round(y/16)%2)*8; x < 375; x += 16) if ((x-300)**2 + (y-895)**2 < 70*70 && !(y > 850 && y < 890)) s += dot(x, y, 4, INK);
    s += solid(circ(278, 870, 14, 20), { w: WT.part }) + solid(circ(322, 870, 14, 20), { w: WT.part }) + dot(278, 872, 6, INK) + dot(322, 872, 6, INK);
    s += line([[55,978],[420,978]], hard(WT.part));
    s += line([[180,700],[180,750]], hard(WT.edge)) + dot(180, 772, 7, INK);
    // 4: only the floor and a crumb
    s += line([[430,978],[795,978]], hard(WT.part)) + solid([[720,965],[745,958],[752,977],[726,977]], hard(WT.part));
    return s;
  }
};
