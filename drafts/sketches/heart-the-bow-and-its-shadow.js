module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "The Bow and Its Shadow", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { line, solid, ribbon, smooth, circ, earc, dot, dotted, text, gearPts, WT, INK, GUIDE, PREV } = k;
    let s = "";
    // only the shadow on the wall; the child draws who made it
    const grey = { w: WT.part, c: PREV, fill: "#dcdcdc" };
    // wall
    for (let y = 250; y <= 700; y += 90) for (let x = (y % 180 ? 60 : 130); x < 740; x += 190) s += line([[x, y], [x + 55, y]], { w: WT.fine, c: GUIDE, soft: false });
    s += line(ribbon([[470, 215], [600, 300], [660, 470], [600, 640], [470, 725]], [6, 15, 20, 15, 6]), Object.assign({ close: true }, grey));
    s += line([[470, 215], [215, 455], [470, 725]], { w: WT.part, c: PREV, soft: false });
    s += line(ribbon([[200, 455], [450, 462], [720, 470]], [7, 7, 7]), Object.assign({ close: true, soft: false }, grey));
    s += line([[710, 440], [778, 471], [710, 502]], Object.assign({ close: true, soft: false }, grey));
    for (const d of [-1, 1]) s += line([[215, 455], [160, 455 + d * 38], [225, 455 + d * 34], [270, 456]], Object.assign({ close: true, soft: false }, grey));
    // body, arms, head with a great plume
    s += line(smooth([[250, 540], [330, 525], [370, 610], [360, 760], [240, 760], [225, 620], [250, 540]]), Object.assign({ close: true }, grey));
    s += line(ribbon([[320, 560], [480, 500], [650, 470]], [30, 22, 16]), Object.assign({ close: true }, grey));
    s += line(ribbon([[260, 570], [130, 560], [225, 462]], [28, 22, 14]), Object.assign({ close: true }, grey));
    s += line(circ(290, 410, 62), Object.assign({ close: true }, grey));
    s += line(ribbon([[290, 350], [240, 270], [150, 260], [90, 330]], [10, 36, 32, 4]), Object.assign({ close: true }, grey));
    // the floor, and two real boots where the archer stands
    s += line([[50, 760], [800, 760]], { w: WT.bold, soft: false });
    for (const x of [230, 440]) s += solid([[x, 885], [x + 62, 885], [x + 66, 945], [x + 120, 962], [x + 122, 995], [x - 4, 995]], { w: WT.edge }) + line([[x - 6, 885], [x + 68, 885]], { w: WT.bold, soft: false });
    return s;
  }
};
