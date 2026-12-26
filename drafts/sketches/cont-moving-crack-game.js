/* Crack the Giant Land (rough sketch). Pangaea as a two-player board. Turns draw one crack from dot to dot; whoever closes off an animal keeps it. */
/* Coastlines: Felix Continents js/data/land.js (Natural Earth, public domain), moved to about 250 million years ago
   with the poses in its js/data/drift.js, projected and simplified. */
module.exports = {
  rc: { cat: "K", type: 211, level: 2, title: "Crack the Giant Land", how: "", inspired: "Felix Continents" },
  draw(k) {
    const { line, solid, ribbon, circ, earc, dot, dotted, text, WT, INK, PREV } = k;
    let s = "";
    const land = [[438,321],[513,334],[607,377],[610,383],[597,399],[615,418],[629,412],[669,439],[720,506],[731,560],[718,576],[734,619],[723,635],[742,652],[742,681],[753,703],[747,708],[753,735],[734,751],[750,770],[747,783],[734,794],[745,813],[720,832],[723,837],[693,880],[696,891],[688,907],[661,886],[613,923],[580,899],[575,902],[556,880],[524,905],[497,907],[486,896],[473,902],[475,891],[457,872],[430,867],[427,856],[446,867],[465,848],[459,837],[486,816],[465,789],[432,816],[405,816],[389,800],[371,818],[376,824],[368,837],[371,851],[408,886],[405,894],[381,894],[352,872],[290,805],[263,808],[225,794],[214,781],[212,751],[201,743],[206,708],[225,705],[239,689],[258,697],[276,687],[287,689],[306,668],[271,635],[274,625],[255,606],[228,630],[247,649],[241,660],[190,638],[179,644],[150,638],[128,622],[118,587],[107,576],[107,552],[126,514],[120,490],[131,474],[112,455],[99,455],[123,434],[120,428],[142,420],[155,404],[163,407],[171,396],[182,396],[204,418],[231,399],[258,399],[290,385],[317,358],[357,350],[387,372],[387,383],[365,401],[368,412],[344,436],[373,463],[424,420],[408,396],[424,396],[430,404],[443,393],[454,399],[494,361],[473,337]];
    const lion = (x, y, r) => { let g = ""; const m = [];
      for (let i = 0; i <= 28; i++) { const a = i / 28 * 6.2832, q = i % 2 ? 1.32 : 1.06; m.push([x + Math.cos(a) * r * q, y + Math.sin(a) * r * q]); }
      g += solid(m, { w: WT.bold });
      for (const d of [-1, 1]) g += solid(circ(x + d * r * .62, y - r * .62, r * .25), { w: WT.part });
      g += solid(earc(x, y + r * .06, r * .74, r * .8, 0, 360, 30), { w: WT.bold });
      for (const d of [-1, 1]) g += dot(x + d * r * .3, y - r * .18, r * .09, INK);
      g += solid([[x - r * .17, y + r * .12], [x + r * .17, y + r * .12], [x, y + r * .32]], { w: WT.part });
      g += line([[x - r * .32, y + r * .5], [x - r * .14, y + r * .58], [x, y + r * .32], [x + r * .14, y + r * .58], [x + r * .32, y + r * .5]], { w: WT.part });
      return g; };
    const penguin = (x, y, r) => { let g = "";
      for (const d of [-1, 1]) g += solid(ribbon([[x + d * r * .75, y - r * .1], [x + d * r * 1.15, y + r * .45], [x + d * r * 1.25, y + r * .95]], [r * .22, r * .2, r * .04]), { w: WT.bold });
      for (const d of [-1, 1]) g += solid([[x + d * r * .15, y + r * 1.2], [x + d * r * .75, y + r * 1.42], [x + d * r * .5, y + r * 1.32], [x + d * r * .45, y + r * 1.48], [x + d * r * .1, y + r * 1.38]], { w: WT.part });
      g += solid(k.smooth([[x, y - r * 1.25], [x + r * .65, y - r * .9], [x + r * .9, y + r * .5], [x + r * .55, y + r * 1.22], [x - r * .55, y + r * 1.22], [x - r * .9, y + r * .5], [x - r * .65, y - r * .9], [x, y - r * 1.25]]), { w: WT.edge });
      g += line(k.smooth([[x, y - r * .65], [x + r * .4, y - r * .85], [x + r * .48, y - r * .3], [x + r * .66, y + r * .55], [x + r * .35, y + r * 1.05], [x - r * .35, y + r * 1.05], [x - r * .66, y + r * .55], [x - r * .48, y - r * .3], [x - r * .4, y - r * .85], [x, y - r * .65]]), { w: WT.part });
      for (const d of [-1, 1]) g += dot(x + d * r * .25, y - r * .55, r * .09, INK);
      g += solid([[x - r * .2, y - r * .34], [x + r * .2, y - r * .34], [x, y - r * .02]], { w: WT.bold }); return g; };
    const panda = (x, y, r) => { let g = "";
      for (const d of [-1, 1]) g += solid(circ(x + d * r * .72, y - r * .72, r * .34), { w: WT.edge });
      g += solid(earc(x, y, r, r * .9, 0, 360, 36), { w: WT.bold });
      for (const d of [-1, 1]) { g += solid(earc(x + d * r * .38, y - r * .05, r * .23, r * .3, 0, 360, 20), { w: WT.edge }); g += dot(x + d * r * .34, y - r * .08, r * .09, INK); }
      g += solid(earc(x, y + r * .34, r * .15, r * .1, 0, 360, 14), { w: WT.edge });
      g += line([[x - r * .22, y + r * .55], [x, y + r * .62], [x + r * .22, y + r * .55]], { w: WT.part });
      return g; };
    const fox = (x, y, r) => { let g = "";
      for (const d of [-1, 1]) g += solid([[x + d * r * .25, y - r * .55], [x + d * r * .95, y - r * 1.15], [x + d * r * .95, y - r * .1]], { w: WT.bold });
      g += solid([[x - r, y - r * .2], [x - r * .5, y - r * .65], [x + r * .5, y - r * .65], [x + r, y - r * .2], [x, y + r * .9]], { w: WT.bold });
      for (const d of [-1, 1]) g += dot(x + d * r * .34, y - r * .12, r * .1, INK) + line([[x + d * r * .85, y - r * .05], [x + d * r * .3, y + r * .2], [x, y + r * .7]], { w: WT.part });
      g += dot(x, y + r * .76, r * .13, INK); return g; };
    const eagle = (x, y, r) => { let g = "";
      g += solid([[x - r, y + r], [x - r * .8, y - r * .4], [x - r * .1, y - r], [x + r * .7, y - r * .55], [x + r * .7, y + r * .2], [x + r * .5, y + r], [x + r * .2, y + r * .7], [x, y + r * 1.05], [x - r * .3, y + r * .7], [x - r * .6, y + r * 1.05]], { w: WT.bold });
      g += solid([[x + r * .45, y - r * .25], [x + r * 1.05, y - r * .05], [x + r * 1.1, y + r * .55], [x + r * .8, y + r * .22], [x + r * .4, y + r * .25]], { w: WT.bold });
      g += dot(x + r * .12, y - r * .28, r * .11, INK) + line([[x - r * .15, y - r * .55], [x + r * .45, y - r * .4]], { w: WT.bold }); return g; };
    const roo = (x, y, r) => { let g = "";
      for (const d of [-1, 1]) g += solid(ribbon([[x + d * r * .3, y - r * .3], [x + d * r * .6, y - r], [x + d * r * .7, y - r * 1.35]], [r * .18, r * .28, r * .04]), { w: WT.bold });
      g += solid(k.smooth([[x - r * .6, y - r * .3], [x, y - r * .6], [x + r * .6, y - r * .3], [x + r * .35, y + r * .8], [x, y + r], [x - r * .35, y + r * .8], [x - r * .6, y - r * .3]]), { w: WT.bold });
      for (const d of [-1, 1]) g += dot(x + d * r * .27, y - r * .12, r * .1, INK);
      g += solid(earc(x, y + r * .6, r * .2, r * .13, 0, 360, 14), { w: WT.part }); return g; };
    const llama = (x, y, r) => { let g = "";
      g += solid(ribbon([[x, y + r * 2.1], [x - r * .15, y + r * 1.1], [x, y]], [r * .72, r * .52, r * .48]), { w: WT.bold });
      for (const d of [-1, 1]) g += solid(ribbon([[x + d * r * .4, y - r * .4], [x + d * r * .66, y - r * 1.05], [x + d * r * .5, y - r * 1.55]], [r * .2, r * .17, r * .03]), { w: WT.bold });
      g += solid(earc(x, y, r * .66, r * .74, 0, 360, 30), { w: WT.bold });
      g += solid(earc(x, y + r * .4, r * .42, r * .32, 0, 360, 24), { w: WT.part });
      for (const d of [-1, 1]) g += line(earc(x + d * r * .27, y - r * .15, r * .16, r * .11, 180, 360, 10), { w: WT.bold });
      g += line([[x - r * .14, y + r * .28], [x, y + r * .38], [x + r * .14, y + r * .28]], { w: WT.part }) + line([[x, y + r * .38], [x, y + r * .52]], { w: WT.part });
      return g; };
    s += text(425, 214, "Take turns. Crack from one dot to the next.", { size: 22, anchor: "middle" });
    s += text(425, 244, "Cut an animal loose and it is yours.", { size: 22, anchor: "middle" });
    s += solid(land, { w: WT.edge });
    const inside = (x, y) => { let c = false; for (let i = 0, j = land.length - 1; i < land.length; j = i++) { const a = land[i], b = land[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
    const cast = [[eagle, 185, 500], [fox, 415, 460], [panda, 640, 540], [lion, 440, 690], [llama, 290, 750], [penguin, 525, 840], [roo, 665, 780]];
    for (let y = 340; y <= 1000; y += 52) for (let x = 90; x <= 790; x += 52)
      if (inside(x, y) && inside(x - 14, y) && inside(x + 14, y) && inside(x, y - 14) && inside(x, y + 14) && !cast.some(a => Math.hypot(a[1] - x, a[2] - y) < 55)) s += dot(x, y, 4, INK);
    for (const [f, x, y] of cast) s += f(x, y, f === llama ? 24 : f === penguin ? 27 : 30);
    return s;
  }
};
