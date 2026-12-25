/* The Champion's Armour (LD-K8). Plan, for the child:
   Task: a mirror. The middle line (x = 425) is a mirror: copy each left-side piece
   across it, at the same height and the same distance from the line. Point x maps to 850 - x.
   Layout (page coordinates), round 2 of the art director's notes:
     step 1 (see it), y 750-985: three stacked shoulder plates each side, one-way shapes
            (a spiral, a pointed flag, rivet rows). Both sides finished.
     step 2 (try it): a three-feather wing on the LEFT of the helmet only (x 72-260,
            y 350-580). On the right, grey dots at the mirrored feather tips
            (762,350) (778,445) (768,535). Grey dots mark the jewels, spiral and last hole.
     left only: triangle, square and circle jewels on the brow band, a big cheek spiral,
            six breathing holes.
     helmet: dome from y 370, square jaw to y 740, brow band, two eye slits, nose bar on the line.
     step 3 (make your own): crest holder on the dome, dotted arch above it (y 200-350),
            pencils by 2 and 3. Two small grey gears in the top corners.
     chest: neck rings, heart gear centre (425,858), belt y 948-975.
   Round 2 notes applied: mirror line drawn last on top; chest and corner gears use evenGear; arch drawn as two mirrored halves. */
module.exports = {
  rc: { cat: "K", type: 8, level: 2, title: "The Champion's Armour", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, line, solid, dot, text, circ, earc, smooth, gearPts, heartPts, starPts, INK, PREV } = k;
    const cx = 425;
    const M = pts => pts.map(p => [850 - p[0], p[1]]);           // mirror
    const both = (f) => f(p => p) + f(M);                          // draw a part on both sides
    let s = "";
    // a gear with a tooth pointing straight up, so its two halves are a true mirror (k.gearPts alone is not)
    const evenGear = (x, y, r, teeth) => { const a = (-90 - 0.35 * 360 / teeth) * Math.PI / 180, c = Math.cos(a), n = Math.sin(a);
      return gearPts(x, y, r, teeth).map(p => [x + (p[0] - x) * c - (p[1] - y) * n, y + (p[0] - x) * n + (p[1] - y) * c]); };

    function wing(m) {               // three feathers; (250,560) is the root on the helmet
      // three plump feathers, each with its own root (a gap between them), a spine and barbs
      const feathers = [
        [[244,492],[190,466],[130,418],[88,350],[160,388],[215,426],[256,456]],
        [[240,532],[180,522],[120,494],[72,445],[150,460],[200,486],[246,496]],
        [[238,574],[180,582],[125,570],[82,535],[150,536],[200,534],[240,540]]];
      const spines = [
        [[246,474],[200,458],[150,424],[100,372]],
        [[240,514],[190,506],[135,488],[90,450]],
        [[238,556],[185,562],[135,556],[92,536]]];
      let o = feathers.map(f => solid(m(f), { w: WT.part })).join("");
      spines.forEach(sp => {                                   // spine, then barbs leaning out toward the tip
        o += line(m(sp), { w: WT.fine });
        for (let n = 1; n < sp.length; n++) {
          const [x, y] = sp[n - 1], [tx, ty] = sp[n], dx = tx - x, dy = ty - y, L = Math.hypot(dx, dy);
          [-1, 1].forEach(sd => {
            const ang = sd * 0.9, c = Math.cos(ang), s2 = Math.sin(ang);
            const ux = (dx * c - dy * s2) / L, uy = (dx * s2 + dy * c) / L;
            const px = x + L * 0.25 * dx / L, py = y + L * 0.25 * dy / L;
            o += line(m([[px, py], [px + ux * 16, py + uy * 16]]), { w: WT.fine });
          });
        }
      });
      return o;
    }
    function helmetBits(m) {         // everything the child copies on the helmet
      let o = "";
      o += solid(m([[262,548],[286,512],[303,545]]).concat(m([[262,548]])), { w: WT.part });   // triangle jewel
      o += solid(m([[318,500],[346,496],[350,524],[322,528],[318,500]]), { w: WT.part });      // square jewel
      const c = m([[384,507]])[0]; o += solid(circ(c[0], c[1], 16), { w: WT.part }) + dot(c[0], c[1], 3, INK);
      const sp = []; for (let i = 0; i <= 40; i++) { const a = i * 0.3, r = 34 * (1 - i / 46); sp.push([305 - r * Math.cos(a), 655 - r * Math.sin(a)]); }
      o += line(m(sp), { w: WT.part });                                                         // cheek scroll
      [[354,640],[354,668],[354,696],[376,654],[376,682],[397,668]].forEach(p => { const q = m([p])[0]; o += dot(q[0], q[1], 4, INK); }); // breathing holes
      return o;
    }
    function shoulder(m) {           // the finished example: three plates and one-way shapes
      let o = "";
      [[[62,985],[75,925],[135,900],[235,900],[295,930],[300,985],[240,962],[140,962]],
       [[70,930],[90,865],[150,840],[240,845],[305,890],[305,940],[240,908],[135,906]],
       [[86,875],[115,790],[190,750],[270,765],[325,830],[318,890],[240,852],[150,848]]]
        .forEach(p => { o += solid(m(smooth(p.concat([p[0]]))), { w: WT.bold }); });
      const sp = []; for (let i = 0; i <= 36; i++) { const a = i * 0.3, r = 30 * (1 - i / 42); sp.push([165 + r * Math.cos(a), 808 - r * Math.sin(a)]); }
      o += line(m(sp), { w: WT.part });
      o += solid(m([[220,775],[282,812],[232,815],[240,800],[220,775]]), { w: WT.part });       // pointed flag
      [[118,880],[150,875],[182,874],[105,940],[137,934]].forEach(p => { const q = m([p])[0]; o += dot(q[0], q[1], 2.8, INK); });
      return o;
    }

    // chest plate, neck rings
    s += solid([[320,700],[530,700],[575,800],[545,1012],[305,1012],[275,800]], { w: WT.bold });
    s += solid([[330,715],[425,750],[520,715],[520,740],[425,778],[330,740]], { w: WT.small });
    s += solid(evenGear(cx, 858, 66, 14), { w: WT.part }) + solid(circ(cx, 858, 44), { w: WT.fine }) + line(heartPts(cx, 858, 28), { w: WT.part, close: true });
    s += line([[310,948],[540,948]], { w: WT.fine }) + line([[308,975],[542,975]], { w: WT.fine });
    s += both(m => [330,358,386].map(x => { const q = m([[x,961]])[0]; return dot(q[0], q[1], 2.8, INK); }).join(""));
    s += solid([[398,937],[452,937],[452,987],[398,987]], { w: WT.part });

    s += shoulder(p => p) + shoulder(M);                          // 1: see it
    s += wing(p => p);                                            // left wing only

    // helmet
    const dome = earc(cx, 540, 185, 170, 180, 360);
    s += solid(dome.concat([[610,625],[590,700],[500,722],[cx,740],[350,722],[260,700],[240,625]]), { w: WT.edge });
    s += line(earc(cx, 540, 162, 147, 196, 344), { w: WT.fine });
    [[283,452],[320,416],[368,394]].forEach(p => { s += dot(p[0], p[1], 2.5, INK); });   // brow rivets: left only, the child copies them across
    const band = [[241,530],[300,492],[360,476],[cx,470],[490,476],[550,492],[609,530],[608,575],[550,540],[490,524],[cx,518],[360,524],[300,540],[242,575]];
    s += solid(band.concat([band[0]]), { w: WT.part });
    s += both(m => solid(m([[278,575],[340,558],[402,562],[402,598],[340,604],[290,595],[278,575]]), { w: WT.part })
      + line(m(circ(342, 580, 19, 14)), { w: WT.fine, close: true })      // eyeball behind the slit
      + dot(...m([[330, 580]])[0], 4, INK));                              // pupil, looking to the side
    s += solid([[411,470],[439,470],[434,715],[425,730],[416,715]], { w: WT.part });         // nose bar
    s += helmetBits(p => p);                                       // left only

    // crest holder on top, and space above it
    s += solid([[385,378],[398,348],[452,348],[465,378]], { w: WT.part });
    s += both(m => k.dotted(m(earc(cx, 348, 165, 145, 270, 180)), 24, 3));   // two halves from the top, so they match

    // 2: a dot only where each right feather tip begins (the one place a line must start on the right)
    [[762,350],[778,445],[768,535]].forEach(p => { s += dot(p[0], p[1], 6, PREV); });
    // the mirror line, on top of everything so it is seen between the two sides
    s += line([[cx,195],[cx,1015]], { w: WT.small, dash: "16 8 3 8" });

    // numbers
    s += text(80, 780, "1", { size: 56, anchor: "middle", font: "gear", weight: 700 });
    s += text(715, 650, "2", { size: 56, anchor: "middle", font: "gear", weight: 700 });
    s += text(190, 255, "3", { size: 56, anchor: "middle", font: "gear", weight: 700 });
    // pencils beside 2 and 3
    const pencil = (x, y) => solid([[x,y],[x+8,y-22],[x+48,y-62],[x+66,y-44],[x+26,y-4],[x,y]], { w: WT.part, soft: false }) + line([[x+8,y-22],[x+26,y-4]], { w: WT.fine });
    s += pencil(728, 700) + pencil(216, 262);
    return s;
  }
};
