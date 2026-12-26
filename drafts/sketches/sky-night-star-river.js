/* The River of Stars (rough sketch). The Milky Way as a woodblock river, with its dark dust as islands; the child sends boats down it. */
module.exports = {
  rc: { cat: "K", type: 266, level: 1, title: "The River of Stars", how: "", inspired: "Generate Clouds" },
  draw(k) {
    const { line, solid, circ, earc, smooth, starPts, dot, WT, INK } = k;
    let s = "";
    const left = [[500, 195], [430, 300], [300, 390], [215, 500], [240, 620], [190, 760], [50, 870]];
    const right = [[790, 205], [740, 350], [610, 440], [520, 530], [550, 660], [500, 830], [380, 1015]];
    s += line(left, { w: WT.edge }) + line(right, { w: WT.edge });
    // curling wave crests along the banks
    const curl = (x, y, q, d = 1) => { const o = [[x - d * q * 1.7, y + q * .7], [x - d * q, y]]; for (let i = 0; i <= 30; i++) { const a = (200 + i * 14) * Math.PI / 180, r = q * (1 - i / 42); o.push([x + d * r * Math.cos(a), y + r * Math.sin(a)]); } return line(o, { w: WT.bold, soft: false }); };
    for (const [x, y, q, d] of [[505, 285, 24, 1], [385, 375, 30, 1], [262, 500, 22, 1], [292, 655, 30, 1], [215, 830, 34, 1], [690, 300, 20, -1], [590, 405, 24, -1], [465, 555, 26, -1], [485, 700, 22, -1], [425, 870, 32, -1]]) s += curl(x, y, q, d);
    // the Great Rift: dark islands of dust down the middle
    s += solid([[565, 340], [520, 385], [430, 440], [385, 490], [415, 500], [470, 455], [540, 410], [565, 340]], { w: WT.bold });
    s += solid([[375, 545], [345, 610], [370, 690], [330, 760], [375, 745], [415, 680], [395, 615], [375, 545]], { w: WT.bold });
    // stars thick in the river
    for (let i = 0; i < 90; i++) {
      const t = (i * .618) % 1 * 5.999, j = Math.floor(t), f = t - j, u = .12 + ((i * .377) % 1) * .76;
      const a = [left[j][0] + (left[j + 1][0] - left[j][0]) * f, left[j][1] + (left[j + 1][1] - left[j][1]) * f];
      const b = [right[j][0] + (right[j + 1][0] - right[j][0]) * f, right[j][1] + (right[j + 1][1] - right[j][1]) * f];
      s += dot(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, i % 7 ? 2.2 : 3.6, INK);
    }
    // one paper boat with a passenger
    const bx = 345, by = 850;
    s += solid([[bx - 85, by], [bx + 85, by - 14], [bx + 45, by + 48], [bx - 45, by + 52]], { w: WT.edge, soft: false });
    s += solid([[bx - 45, by - 4], [bx - 3, by - 100], [bx + 42, by - 11]], { w: WT.edge, soft: false }) + line([[bx - 3, by - 100], [bx - 2, by - 7]], { w: WT.part, soft: false });
    s += solid(circ(bx + 62, by - 34, 22), { w: WT.bold }) + dot(bx + 56, by - 39, 3.5, INK) + dot(bx + 71, by - 40, 3.5, INK);
    // starts: a bridge post on each bank, and a fish leaping
    s += line([[215, 500], [265, 470], [320, 462]], { w: WT.bold }) + line([[244, 483], [248, 525]], { w: WT.bold, soft: false }) + line([[300, 464], [305, 505]], { w: WT.bold, soft: false });
    s += solid(k.smooth([[600, 545], [635, 515], [680, 515], [712, 540], [680, 565], [635, 568], [600, 545]]), { w: WT.bold }) + solid([[604, 544], [568, 515], [578, 545], [566, 575], [604, 548]], { w: WT.bold, soft: false }) + dot(688, 534, 5, INK) + line([[660, 525], [650, 542], [660, 558]], { w: WT.part });
    // far stars on either side
    for (const [x, y, r] of [[95, 240, 16], [260, 260, 9], [130, 400, 10], [90, 590, 13], [660, 640, 11], [760, 760, 15], [640, 870, 9], [720, 970, 11], [545, 980, 8]]) s += solid(starPts(x, y, r, r * .45), { w: WT.part, soft: false });
    return s;
  }
};
