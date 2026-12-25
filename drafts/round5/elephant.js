// The Clockwork Elephant (LD-K13). Outside and inside: soft cloth against hard metal.
// 1 see: the front half of the cloth, its tassels, the gears that walk the front leg.
// 2 try: the back half of the cloth is bare, with rings where tassels hang.
// 3 make: the chain runs off into empty space (the driver is asleep). What turns it?
module.exports = {
  rc: { cat: "K", type: 13, level: 2, title: "The Clockwork Elephant", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.fine, o = {}) => k.line(p, Object.assign({ w }, o));
    const O = (x, y, r, w = WT.fine) => k.solid(k.circ(x, y, r), { w });
    const hard = { soft: false };
    const gear = (x, y, r, n) => S(k.gearPts(x, y, r, n), WT.part, hard) + O(x, y, r * 0.55) +
      [0, 60, 120].map(a => { const c = Math.cos(a * Math.PI / 180) * r * 0.55, d = Math.sin(a * Math.PI / 180) * r * 0.55; return L([[x - c, y - d], [x + c, y + d]]); }).join("") + O(x, y, 5, WT.small);

    // ground
    s += L([[60, 993], [180, 990], [260, 993]], WT.small) + L([[750, 992], [798, 990]], WT.small);
    for (const [x, y] of [[90, 1006], [205, 1010], [462, 1003], [770, 1008]]) s += L([[x - 14, y], [x, y - 3], [x + 14, y]], WT.fine, { c: k.PREV });
    // far legs
    const far = p => S(p, WT.small, { c: k.PREV });
    s += far([[340,760],[345,880],[338,962],[345,978],[430,978],[436,960],[430,880],[440,770]]);
    s += far([[550,770],[566,880],[562,962],[570,978],[655,978],[660,960],[656,880],[670,770]]);
    // body and near legs, one outline
    s += S([[255,390],[330,372],[400,385],[500,366],[600,378],[690,415],[745,482],[760,575],[748,660],[728,730],[722,830],[730,905],[744,965],[730,990],[650,990],[636,965],[640,890],[632,835],[600,790],[540,805],[470,812],[405,800],[372,835],[370,900],[380,965],[366,990],[280,990],[266,965],[274,890],[262,800],[238,720],[225,600]], WT.edge);
    // toenails, anklets with bells, wrinkles
    for (const x0 of [272, 642]) {
      for (const d of [12, 40, 68]) s += S([[x0 + d - 13, 989], ...k.earc(x0 + d, 986, 13, 17, 190, 350), [x0 + d + 13, 989]], WT.small);
      s += S([[x0 - 2, 922], [x0 + 45, 928], [x0 + 93, 922], [x0 + 95, 942], [x0 + 45, 949], [x0 - 3, 942]], WT.part);
      for (const d of [8, 34, 60, 86]) s += L([[x0 + d, 946], [x0 + d, 951]], WT.small) + O(x0 + d, 957, 6, WT.small) + k.dot(x0 + d, 960, 1.6, k.INK);
    }
    s += L([[742,600],[728,640],[700,690]]) + L([[250,690],[272,720],[300,735]]);
    // tail: flows out of the rump in one tapering curve
    const tailOut = [[736,470],[764,506],[781,575],[778,660],[782,715],[788,750]], tailIn = [[777,750],[771,700],[769,622],[764,580],[756,556]];
    s += k.line(tailOut.concat(tailIn, [[742,520]]), { w: WT.fine, c: "none", close: true, fill: "#fff" }) + L(tailOut, WT.edge) + L(tailIn, WT.edge);
    s += S([[777,750],[788,750],[796,772],[791,814],[783,792],[774,814],[768,780],[771,758]], WT.part) + L([[782,756],[783,788]]);

    // ---- the cloth
    const scal = (x0, x1, y0, y1, n, drop) => { const p = []; for (let i = 0; i < n; i++) { const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n, ya = y0 + (y1 - y0) * i / n, yb = y0 + (y1 - y0) * (i + 1) / n;
      p.push([a, ya]); for (let t = 1; t < 6; t++) p.push([a + (b - a) * t / 6, ya + (yb - ya) * t / 6 + drop * Math.sin(Math.PI * t / 6)]); } p.push([x1, y1]); return p; };
    const hem = scal(360, 724, 495, 495, 8, 17);
    s += S([[356,394],[430,385],[500,368],[600,379],[690,416],[718,450]].concat(hem.slice().reverse()), WT.bold);
    // tassels on the left, rings waiting on the right
    const tassel = (x, y) => L([[x, y], [x, y + 10]], WT.small) + S([[x - 4, y + 15], [x - 7, y + 26], [x - 11, y + 36], [x, y + 32], [x + 11, y + 36], [x + 7, y + 26], [x + 4, y + 15]], WT.small) +
      O(x, y + 13, 6, WT.small) + L([[x - 2, y + 20], [x - 4, y + 31]]) + L([[x + 2, y + 20], [x + 4, y + 31]]);
    for (let i = 1; i <= 3; i++) s += tassel(360 + i * 45.5, 495);
    for (let i = 5; i <= 7; i++) s += O(360 + i * 45.5, 500, 5, WT.small);
    // left half: borders, zigzag, gear and heart, little suns
    s += L([[362,411],[430,401],[500,386],[540,387]], WT.small) + L([[362,480],[450,480],[540,480]], WT.small);
    const zz = []; for (let i = 0; i <= 18; i++) zz.push([364 + i * 9.7, i % 2 ? 480 : 493]);
    s += L(zz, WT.fine, hard);
    for (let x = 376; x <= 526; x += 25) s += O(x, 402 - (x - 376) * 0.11, 4);
    s += S(k.gearPts(451, 439, 29, 14), WT.part, hard) + O(451, 439, 24) + L(k.heartPts(451, 439, 16), WT.small, { close: true });
    for (const x of [392, 510]) { s += O(x, 444, 9, WT.small); for (let a = 0; a < 360; a += 45) { const c = Math.cos(a * Math.PI / 180), d = Math.sin(a * Math.PI / 180); s += L([[x + 13 * c, 444 + 13 * d], [x + 21 * c, 444 + 21 * d]], WT.small); } }
    // the seam, then the bare half: only faint guides
    s += L([[540,370],[540,495]], WT.part) + L([[552,373],[552,495]], WT.small);
    for (let y = 392; y < 490; y += 18) s += O(546, y, 3.5);
    const faint = { c: k.TRACE, dash: "12 9" };
    s += L([[558,405],[620,411],[690,436],[710,455]], WT.small, faint) + L([[558,480],[640,480],[716,480]], WT.small, faint);
    s += L(k.circ(629, 443, 28), WT.small, Object.assign({ close: true }, faint));

    // ---- howdah on top: a canopy and an empty cushion
    s += S([[383,352],[500,343],[617,352],[612,381],[500,372],[388,384]], WT.part);
    for (let x = 408; x <= 592; x += 30) s += O(x, 366 - 6 * Math.sin((x - 383) / 234 * Math.PI), 4);
    for (const x of [398, 602]) s += S([[x - 5, 260], [x + 5, 260], [x + 5, 353], [x - 5, 353]], WT.part, hard) + O(x, 318, 8, WT.small);
    s += S([[438,347],[432,330],[450,320],[500,327],[550,320],[568,330],[562,347],[500,343]], WT.part) + L([[447,335],[500,339],[553,335]]) + O(434, 346, 5) + O(566, 346, 5);
    s += S([[372,268],[385,248],[430,222],[500,208],[570,222],[615,248],[628,268],[500,256]], WT.bold);
    for (const x of [430, 465, 500, 535, 570]) s += L([[500, 210], [(500 + x) / 2 + (x - 500) * 0.15, 228], [x, 260 + Math.abs(x - 500) * 0.04]]);
    const fr = scal(372, 500, 268, 256, 4, 13).concat(scal(500, 628, 256, 268, 4, 13));
    s += S([[372,268],[500,256],[628,268]].concat(fr.slice().reverse()), WT.small);
    s += L([[500,208],[500,192]], WT.part) + S([[500,192],[530,196],[552,205],[528,208],[500,206]], WT.small) + O(500, 208, 5, WT.small);

    // ---- the cupboard in its side
    s += S([[370,790],[370,655],[381,585],[432,548],[515,537],[598,548],[649,585],[660,655],[660,790],[515,797]], WT.bold);
    s += L([[381,779],[381,658],[391,593],[437,559],[515,549],[593,559],[638,593],[649,658],[649,779],[515,786],[381,779]], WT.small);
    for (const [x, y] of [[376,720],[376,625],[405,564],[470,543],[560,543],[625,564],[654,625],[654,720],[440,792],[590,792]]) s += O(x, y, 2.6);
    // two hooks, and the hammock hung from them
    for (const [x, y] of [[398,602],[602,590]]) s += O(x, y - 7, 4, WT.small) + L([[x, y - 3], [x + 4, y + 3], [x, y + 8], [x - 4, y + 4]], WT.part);
    s += L([[398,610],[444,654]], WT.part) + L([[602,598],[566,652]], WT.part);
    // the driver's head, nightcap and blanket
    s += O(536, 628, 23, WT.part);
    s += S([[514,617],[528,599],[551,595],[568,604],[574,620],[562,615],[552,610],[536,607]], WT.part) + O(576, 626, 6.5, WT.small);
    s += L([[523,627],[529,631],[535,627]], WT.small) + L([[543,628],[549,632],[555,628]], WT.small) + O(537, 640, 4);
    s += S([[444,652],[458,642],[480,652],[502,640],[522,656],[548,650],[568,652],[548,678],[510,692],[474,686],[452,670]], WT.part) + L([[476,664],[483,682]]) + L([[507,656],[510,686]]) + L([[538,660],[532,678]]);
    // z z
    for (const [x, y, d] of [[488,590,6],[509,574,8]]) s += L([[x - d, y - d], [x + d, y - d], [x - d, y + d * 0.6], [x + d, y + d * 0.6]], WT.small, hard);
    // the works: crank rod down into the front leg
    s += gear(432, 743, 32, 13) + gear(491, 756, 20, 9);
    s += S(k.ribbon([[444,752],[400,800],[350,836],[322,858]], [6,6,6,6]), WT.part);
    s += O(444, 752, 8, WT.part) + O(444, 752, 3);
    // porthole on the front leg, the rod works the foot
    s += O(322, 862, 34, WT.bold) + O(322, 862, 28);
    for (let a = 0; a < 360; a += 45) s += O(322 + 31 * Math.cos(a * Math.PI / 180), 862 + 31 * Math.sin(a * Math.PI / 180), 2);
    s += gear(322, 866, 17, 8) + S(k.ribbon([[345,842],[322,856]], [6,6]), WT.small) + O(322, 856, 5, WT.small);
    // the same porthole on the back leg, empty: its rod is only dotted
    s += O(686, 862, 34, WT.bold) + O(686, 862, 28) + O(686, 862, 4, WT.small);
    for (let a = 0; a < 360; a += 45) s += O(686 + 31 * Math.cos(a * Math.PI / 180), 862 + 31 * Math.sin(a * Math.PI / 180), 2);
    s += k.dotted([[650,803],[668,830]], 11, 2);
    // the chain runs off into empty space: what turns it?
    for (const y of [[492,735,736], [492,777,774]]) s += L([[y[0], y[1]], [556, y[2]]], WT.part, { dash: "10 5" });
    // door, swung open
    s += S([[660,575],[690,562],[726,552],[732,680],[728,798],[692,795],[660,790]], WT.bold) + L([[670,583],[716,567],[721,680],[718,784],[670,779]], WT.fine, hard);
    for (const y of [610, 750]) s += S([[652, y], [678, y - 4], [678, y + 8], [652, y + 12]], WT.small, hard);
    s += O(707, 675, 8, WT.part) + L([[704,686],[702,700],[710,700],[707,686]], WT.small, hard);

    const loop = p => { const q = p.slice(0, -1); return k.smooth([q[q.length - 1]].concat(q, [q[0], q[1]])).slice(8, -8); };   // a closed curve with no kink at the join
    // ---- head, and the trunk that reaches back into its own side to tickle the driver
    s += S([[300,375],[240,335],[180,328],[134,360],[115,420],[112,485],[94,560],[80,650],[84,735],[112,795],[170,822],[240,810],[300,765],[345,730],[380,703],[404,692],[412,682],[410,672],[400,667],[384,667],[346,684],[305,714],[252,750],[196,765],[152,742],[136,685],[150,622],[182,582],[230,600],[285,575],[320,480]], WT.bold);
    s += L([[300,375],[240,335],[180,328],[134,360],[115,420],[112,485],[94,560],[80,650],[84,735],[112,795],[170,822],[240,810]], WT.edge);
    s += L([[240,754],[196,765],[152,742],[136,685],[150,622],[182,582]], WT.edge);
    for (const [a, b] of [[[88,640],[143,648]], [[84,690],[136,686]], [[90,745],[141,728]], [[116,797],[158,752]], [[172,820],[193,766]], [[236,810],[232,758]], [[292,775],[270,742]], [[336,737],[313,712]], [[368,712],[350,684]]])
      s += L([a, [(a[0] + b[0]) / 2 + 3, (a[1] + b[1]) / 2 + 6], b]);
    // forehead cloth with a fringe
    s += S([[150,343],[195,336],[245,348],[222,385],[180,400],[150,440],[125,495],[116,440],[126,377]], WT.part);
    s += L(loop([[158,353],[190,348],[222,355],[209,373],[182,385],[156,410],[136,446],[128,432],[130,400],[139,373],[158,353]]), WT.fine);
    s += S(k.starPts(165, 370, 17, 7, 6), WT.small, hard) + O(165, 370, 4);
    for (const [x, y] of [[229,377],[210,390],[141,462],[129,484]]) s += L([[x, y], [x + 4, y + 13]], WT.small) + O(x + 5, y + 17, 4);
    // eye: kind, sly, watching the trunk tip
    s += S([[158,455],[166,446],[179,442],[190,445],[198,451],[189,460],[177,463],[166,461]], WT.part);
    s += k.dot(187, 453, 6, k.INK) + k.dot(185, 450.5, 1.8, "#fff");
    s += L([[154,452],[164,441],[179,436],[192,440],[201,450]], WT.bold);
    for (const p of [[[192,440],[198,434],[206,433]], [[198,445],[205,441],[212,442]], [[201,450],[207,449],[212,453]]]) s += L(p, WT.small);
    s += L([[153,430],[168,421],[186,420],[201,428]], WT.small) + L([[166,473],[180,477],[194,472]]);
    // a smile, then one tusk in front of the trunk with one gold band
    s += L([[222,576],[235,583],[249,580],[259,569]], WT.part) + L([[253,566],[260,568],[264,575]], WT.small);
    s += S(k.ribbon([[256,546],[221,566],[217,577],[203,632],[170,670],[120,689],[60,665]], [0.5,9,13,15,12,8,0.5]), WT.bold);
    s += S([[190,628],[212,643],[203,656],[181,641]], WT.part);
    // ear
    s += S([[252,385],[285,368],[325,378],[362,415],[372,495],[352,560],[356,615],[320,655],[282,630],[264,578],[232,520],[228,445]], WT.bold);
    s += L(loop([[264,405],[292,394],[322,404],[344,437],[350,488],[340,535],[334,580],[326,612],[312,626],[296,614],[285,585],[275,552],[260,522],[249,485],[248,445],[253,420],[264,405]]), WT.fine);
    s += O(318, 640, 6, WT.small) + O(318, 640, 2);

    // the feather, held in the tip of the trunk, brushing the soles
    s += L([[388,694],[402,678],[420,664]], WT.part);
    s += S([[412,672],[410,660],[420,650],[423,657],[434,644],[448,639],[447,646],[460,640],[478,634],[470,648],[460,654],[466,657],[452,665],[438,665],[440,671],[424,675]], WT.part, { soft: false });
    s += L([[412,670],[432,658],[452,649],[473,638]], WT.small) + L([[427,662],[428,652]]) + L([[441,655],[442,644]]) + L([[436,657],[447,663]]) + L([[451,649],[459,653]]);
    s += S(k.ribbon([[390,671],[404,669],[412,678],[408,687],[398,688]], [5,6,6,5,3]), WT.part);
    for (const [a, b] of [[[486,628],[496,623]], [[486,640],[498,640]]]) s += L([a, b], WT.small);
    // the soles come after the feather, so the feather brushes them and does not hide them
    // bare feet: two soles, five toes each
    for (const [x, y, d] of [[434,621,1],[467,626,-1]]) { s += S(k.earc(x, y, 12, 19, 0, 340), WT.part) + L([[x - d * 5, y - 7], [x - d, y], [x - d * 4, y + 9]]);
      s += O(x + d * 9, y - 20, 5, WT.small); for (let i = 1; i < 5; i++) s += O(x + d * (9 - i * 5.4), y - 23 + (i > 2 ? i - 2 : 0) * 2.5, 3.2, WT.small); }

    // ---- numbers
    const num = (x, y, n, r = 22) => O(x, y, r, WT.small) + k.text(x, y + r * 0.45, String(n), { size: r * 1.35, anchor: "middle", font: "gear", weight: 700 });
    s += num(322, 320, 1) + num(682, 330, 2) + num(624, 704, 3, 15);
    return s;
  }
};
