// The Clockwork Egg (finished): wind it, watch it crack, and draw what climbs out.
module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "The Clockwork Egg", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const E = (x, y, rx, ry, w = WT.part, o = {}) => S(k.earc(x, y, rx, ry, 0, 360, 36), w, o);
    const D = (x, y, r) => k.dot(x, y, r, k.INK);
    const hard = { soft: false };
    const rad = a => a * Math.PI / 180;
    const rivet = (x, y, r = 3.4) => E(x, y, r, r, WT.small) + L(k.earc(x, y, r * 0.5, r * 0.5, 170, 280), WT.fine);
    const gear = (x, y, r, n, w = WT.part) => S(k.gearPts(x, y, r, n), w, hard) + E(x, y, r * 0.68, r * 0.68, WT.small) + E(x, y, r * 0.22, r * 0.22, WT.small);
    const panel = (x0, y0, x1, y1, n) => L([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], WT.bold, { close: true, soft: false }) +
      E(x0 + 23, y0 + 23, 15, 15, WT.part) + k.text(x0 + 23, y0 + 30, n, { size: 21, weight: 700, font: "gear", anchor: "middle" });
    const spring = (x0, y0, x1, y1, r, turns, w = WT.part) => {
      const pts = [], n = turns * 16, len = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / len, uy = (y1 - y0) / len;
      for (let i = 0; i <= n; i++) {
        const t = i / n, a = i / 16 * Math.PI * 2, along = t * len + Math.sin(a) * r * 0.45, across = -Math.cos(a) * r;
        pts.push([x0 + ux * along - uy * across, y0 + uy * along + ux * across]);
      }
      return L(pts, w);
    };
    const screw = (x, y, a) => {
      const c = Math.cos(rad(a)), n = Math.sin(rad(a)), P = (u, v) => [x + u * c - v * n, y + u * n + v * c];
      return S([P(-2, -3.5), P(16, -2.5), P(20, 0), P(16, 2.5), P(-2, 3.5)], WT.small, hard) + [3, 7, 11].map(u => L([P(u, -4), P(u + 3, 4)], WT.fine)).join("") +
        S([P(-9, -8), P(-3, -8), P(-2, 8), P(-9, 8)], WT.small, hard) + L([P(-9, 0), P(-4, 0)], WT.fine);
    };

    // ---- the egg ----
    const egg = (cx, cy, w, h) => {
      const pt = a => [cx + w * (1 + 0.1 * Math.sin(rad(a))) * Math.cos(rad(a)), cy + h * Math.sin(rad(a))];
      const arc = (a0, a1) => { const o = []; for (let i = 0; i <= 40; i++) o.push(pt(a0 + (a1 - a0) * i / 40)); return o; };
      const half = y => { const q = (y - cy) / h; return w * (1 + 0.1 * q) * Math.sqrt(Math.max(0, 1 - q * q)); };
      return { pt, arc, half };
    };
    const zig = (x0, x1, y, amp, n, bow = 0) => {
      const o = [];
      for (let i = 0; i <= n; i++) { const t = i / n; o.push([x0 + (x1 - x0) * t, y + (i === 0 || i === n ? 0 : (i % 2 ? -amp : amp) * (0.75 + 0.35 * ((i * 7) % 3) / 2)) + bow * 4 * t * (1 - t)]); }
      return o;
    };
    // a riveted brass band following the egg's roundness
    const band = (e, cx, y, bow, th, nRiv) => {
      const at = (u, dy) => [cx + u * e.half(y + dy + bow * (1 - u * u)), y + dy + bow * (1 - u * u)];
      const row = dy => [-1, -0.85, -0.6, -0.3, 0, 0.3, 0.6, 0.85, 1].map(u => at(u, dy));
      let o = L(row(-th), WT.part) + L(row(th), WT.part);
      for (let i = 0; i < nRiv; i++) o += rivet(...at(-0.84 + 1.68 * i / (nRiv - 1), 0), 3);
      return o;
    };

    // ---- a mouse ----
    const mouse = (x, y, f, o = {}) => {       // x,y = hips; f = which way it looks; hands = where the paws go
      const p = (a, b) => [x + a * f, y + b];
      let t = "";
      const arms = () => (o.hands || [p(24, -6), p(28, -14)]).map((h, i) => {
        const sh = p(i ? 9 : -10, -17);
        return S(k.ribbon([sh, [(sh[0] + h[0]) / 2 + (o.behind ? (i ? -10 : 10) * f : 0), (sh[1] + h[1]) / 2 + 6], h], [7.5, 6.5, 5]), WT.part) + E(h[0], h[1], 6.2, 6.2, WT.part);
      }).join("");
      t += L(k.smooth(o.tail || [p(-14, 8), p(-30, 16), p(-40, 6), p(-38, -8), p(-46, -14)], 8), WT.part);
      const feet = o.feet || [p(-8, 30), p(16, 30)];
      [[p(-7, 6), feet[0]], [p(8, 6), feet[1]]].forEach(([hip, ft]) => {
        t += S(k.ribbon([hip, [(hip[0] + ft[0]) / 2 + 5 * f, (hip[1] + ft[1]) / 2], ft], [8, 6.5, 4.5]), WT.part) + S(k.earc(ft[0] + 5 * f, ft[1] + 1, 10, 4.5, 0, 360, 20), WT.part);
      });
      t += S([p(-17, 8), p(-15, -14), p(-4, -26), p(10, -24), p(17, -10), p(14, 8), p(0, 14)], WT.bold);
      t += S([p(-7, -15), p(9, -15), p(12, 9), p(-9, 9)], WT.small, hard) + L([p(-6, -3), p(8, -3)], WT.fine) + L([p(-7, -15), p(-9, -22)], WT.fine) + L([p(9, -15), p(10, -23)], WT.fine);
      E; [[-9, -59], [20, -60]].forEach(([a, b]) => { t += E(...p(a, b), 12, 12, WT.part) + E(...p(a, b), 7, 7, WT.fine); });
      if (o.behind) t += arms();
      t += S([p(-13, -33), p(-10, -48), p(2, -55), p(16, -51), p(24, -41), p(37, -34), p(26, -27), p(10, -23), p(-4, -24)], WT.bold);
      t += E(...p(37, -34), 3.6, 3.6, WT.small);
      if (o.shock) t += E(...p(5, -42), 4.5, 5.5, WT.small) + D(...p(5, -41), 2.6) + E(...p(18, -42), 4.5, 5.5, WT.small) + D(...p(18, -41), 2.6) + E(...p(21, -28), 3.5, 3, WT.small);
      else t += D(...p(6, -41), 2.8) + D(...p(18, -40), 2.8) + L([p(17, -29), p(21, -27), p(26, -29)], WT.fine);
      [-3, 4].forEach(b => { t += L([p(29, -32), p(45, -30 + b * 1.6)], WT.fine, hard); });
      if (!o.behind) t += arms();
      return t;
    };

    // a nest of straw
    const straw = (x0, x1, y, n, seed = 0) => {
      let o = "";
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n, x = x0 + (x1 - x0) * t, tilt = ((i * 13 + seed) % 7 - 3) * 6, up = ((i * 5 + seed) % 4) * 4;
        o += L([[x - 22, y - up + tilt * 0.4], [x, y + 8 - up], [x + 24, y - up - tilt * 0.4]], WT.small) + L([[x - 14, y + 10 - tilt * 0.3], [x + 16, y + 4 + tilt * 0.3]], WT.fine);
      }
      return o;
    };

    // =============== 1 : wound up ===============
    s += panel(50, 194, 419, 504, "1");
    {
      const cx = 204, cy = 355, e = egg(cx, cy, 90, 118);
      // wall gears and the bench
      s += gear(372, 236, 22, 10, WT.small) + gear(338, 221, 11, 8, WT.small) + gear(88, 300, 15, 8, WT.small);
      s += L([[50, 484], [419, 484]], WT.bold) + L([[70, 493], [150, 494]], WT.fine) + L([[250, 495], [330, 493]], WT.fine) + L([[345, 499], [400, 498]], WT.fine);
      // the key goes into the egg's side
      const ky = 312;
      s += S([[282, ky - 9], [332, ky - 8], [332, ky + 8], [284, ky + 9]], WT.bold, hard) + S([[296, ky - 14], [305, ky - 14], [305, ky + 14], [296, ky + 14]], WT.part, hard);
      const wing = d => S([[330, ky + d * 6], [340, ky + d * 22], [354, ky + d * 37], [372, ky + d * 39], [384, ky + d * 28], [378, ky + d * 13], [362, ky + d * 5], [344, ky]], WT.edge) +
        S(k.earc(363, ky + d * 21, 11, 8.5, 0, 360, 24), WT.part);
      s += wing(-1) + wing(1) + E(333, ky, 8, 11, WT.bold);
      s += L(k.earc(360, ky, 36, 54, -44, 22), WT.part) + L(k.earc(360, ky, 44, 63, -38, 14), WT.fine) + S([[397, 327], [388, 341], [383, 326]], WT.small, hard);
      s += S(e.arc(0, 360).slice(0, -1), WT.edge);
      s += band(e, cx, 385, 14, 8, 8);
      s += L([[cx, 237], [cx - 20, 262], [cx - 34, 296], [cx - 40, 340], [cx - 38, 384]].map(p => p), WT.fine) + L([[cx, 237], [cx + 20, 262], [cx + 34, 296], [cx + 40, 340], [cx + 38, 384]], WT.fine);
      s += L(k.earc(cx, cy, 72, 100, 196, 240), WT.small) + L(k.earc(cx, cy, 64, 91, 202, 222), WT.fine);
      // a round window on its works
      s += E(cx, 323, 38, 38, WT.bold) + E(cx, 323, 31, 31, WT.part);
      s += S(k.gearPts(cx - 5, 326, 17, 10), WT.part, hard) + S(k.heartPts(cx - 5, 327, 9), WT.small) + gear(cx + 17, 309, 8, 7, WT.small);
      [45, 135, 225, 315].forEach(a => { s += rivet(cx + 34.5 * Math.cos(rad(a)), 323 + 34.5 * Math.sin(rad(a)), 2.5); });
      [-44, -26, -8, 10, 28, 46].forEach((dx, i) => { s += L([[cx + dx - 4, 432 + (i % 2) * 6], [cx + dx + 4, 448 + (i % 2) * 6]], WT.fine); });
      // the nest it sits in
      s += S([[98, 462], [122, 449], [150, 457], [204, 463], [258, 457], [288, 448], [306, 464], [286, 483], [204, 490], [122, 483]], WT.part);
      s += straw(104, 302, 462, 7, 2);
      // the winder
      s += S([[346, 466], [396, 466], [400, 484], [342, 484]], WT.bold, hard) + L([[346, 472], [396, 472]], WT.fine);
      s += mouse(377, 436, -1, { behind: true, hands: [[382, 347], [351, 345]], feet: [[385, 464], [363, 464]], tail: [[391, 441], [405, 445], [412, 433], [405, 421], [411, 413]] });
      // tick tock
      [[108, 318, -30], [100, 350, 0], [108, 382, 30]].forEach(([x, y, a]) => { s += L([[x, y], [x - 20 * Math.cos(rad(a)), y + 20 * Math.sin(rad(a)) * 1]], WT.small); });
    }

    // =============== 2 : crack ===============
    s += panel(431, 194, 800, 504, "2");
    {
      const cx = 606, cy = 365, e = egg(cx, cy, 90, 112), yc = 372, hw = e.half(yc);
      const a = Math.asin((yc - cy) / 112) * 180 / Math.PI;
      s += L([[431, 484], [800, 484]], WT.bold) + L([[445, 493], [505, 494]], WT.fine) + L([[700, 494], [785, 495]], WT.fine);
      // the lid, lifting on the left hinge
      const rim = zig(cx - hw, cx + hw, yc, 13, 10, 8);
      const tilt = p => { const px = cx - hw, py = yc, c = Math.cos(rad(-22)), n = Math.sin(rad(-22)); return [px + (p[0] - px) * c - (p[1] - py) * n, py + (p[0] - px) * n + (p[1] - py) * c - 10]; };
      const lid = e.arc(180 - a, 360 + a).concat(rim.slice(1, -1).reverse()).map(tilt);
      // the dark inside, with somebody looking out
      const inside = [[cx - hw, yc - 8], tilt([cx - 40, yc + 4]), tilt([cx + 10, yc + 6]), tilt([cx + hw, yc]), [cx + hw, yc], [cx + 40, yc + 24], [cx - 40, yc + 24], [cx - hw, yc]];
      s += S(inside, WT.part, hard);
      for (let x = cx - 76; x < cx + 88; x += 7) {
        const top = yc - 10 - Math.max(0, x - (cx - hw)) * 0.37;
        if (Math.abs(x - (cx + 28)) > 36) s += L([[x, top + 8], [x - 5, yc + 2]], WT.fine, hard);
        else s += L([[x, top + 4], [x - 1, top + 11]], WT.fine, hard);
      }
      [[cx + 10, 350], [cx + 46, 345]].forEach(([x, y]) => { s += E(x, y, 16, 17, WT.bold) + D(x + 2, y + 2, 8.5) + k.dot(x - 1, y - 1, 3, "#fff"); });
      s += S(lid, WT.edge);
      const tb = [-1, -0.7, -0.35, 0, 0.35, 0.7, 1];
      [[-64, 5], [-46, 5]].forEach(([dy, th]) => { const y = cy + dy; s += L(tb.map(u => tilt([cx + u * e.half(y + 9 * (1 - u * u)), y + 9 * (1 - u * u)])), WT.part); void th; });
      [-0.75, -0.45, -0.15, 0.15, 0.45, 0.75].forEach(u => { const y = cy - 55 + 9 * (1 - u * u); s += rivet(...tilt([cx + u * e.half(y), y]), 3); });
      s += L(k.earc(cx, cy, 72, 94, 204, 244).map(tilt), WT.small);
      // the bottom half
      const bottom = rim.concat(e.arc(a, 180 - a).slice(1, -1));
      s += S(bottom, WT.edge, hard);
      s += band(e, cx, 418, 13, 8, 7);
      s += L([[cx - 30, 388], [cx - 22, 400], [cx - 30, 408]], WT.small, hard) + L([[cx + 50, 390], [cx + 44, 402], [cx + 54, 409]], WT.small, hard);
      // two little paws gripping the rim
      const paw = x => S(k.smooth([[x - 18, 366], [x - 12, 356], [x, 353], [x + 12, 356], [x + 18, 366], [x + 19, 386], [x + 13, 394], [x + 7, 387], [x + 2, 396], [x - 4, 396], [x - 7, 387], [x - 13, 394], [x - 19, 386], [x - 18, 366]], 5), WT.bold) +
        L([[x - 7, 375], [x - 7, 386]], WT.part) + L([[x + 7, 375], [x + 7, 386]], WT.part) + rivet(x, 364, 3.5);
      s += paw(cx - 48) + paw(cx - 2);
      // bits flying everywhere
      s += spring(690, 318, 726, 270, 9, 5) + spring(502, 318, 462, 300, 7, 4) + screw(490, 252, -140) + screw(748, 240, -35) + screw(486, 392, 160) + gear(764, 298, 14, 8) + gear(478, 352, 10, 7, WT.small);
      s += rivet(560, 224, 4.5) + rivet(668, 222, 3.5) + rivet(786, 290, 4);
      [[566, 246, 556, 228], [634, 232, 640, 212], [682, 262, 698, 246]].forEach(([x0, y0, x1, y1]) => { s += L([[x0, y0], [x1, y1]], WT.bold); });
      s += S([[460, 462], [486, 450], [530, 462], [606, 476], [682, 464], [716, 452], [734, 466], [690, 484], [606, 490], [500, 482]], WT.part);
      s += straw(466, 724, 466, 8, 5);
      // the winder gets a fright
      s += mouse(752, 428, -1, { shock: true, behind: true, hands: [[780, 384], [708, 392]], feet: [[774, 462], [738, 466]], tail: [[767, 434], [783, 436], [788, 420], [777, 410], [786, 398]] });
      s += L([[722, 362], [714, 351]], WT.small) + L([[738, 356], [736, 343]], WT.small);
    }

    // =============== 3 : what climbed out? ===============
    s += panel(50, 517, 800, 1018, "3");
    {
      // spare parts on the workshop rail
      s += S([[92, 537], [780, 537], [780, 546], [92, 546]], WT.part, hard);
      const hook = x => L([[x, 546], [x, 556], [x + 4, 561], [x + 8, 557]], WT.part) + rivet(x, 541, 2.6);
      [118, 232, 342, 452, 566, 690].forEach(x => { s += hook(x); });
      // a wing
      s += S([[106, 562], [132, 558], [164, 564], [190, 580], [172, 582], [182, 595], [160, 594], [165, 608], [144, 603], [142, 616], [124, 604], [108, 590]], WT.part);
      s += L([[112, 566], [138, 570], [168, 581]], WT.small) + L([[113, 574], [136, 582], [158, 593]], WT.fine) + L([[111, 582], [127, 592], [142, 603]], WT.fine) + E(116, 570, 5, 5, WT.small);
      // a paw on a piston
      s += S([[228, 560], [240, 560], [240, 580], [228, 580]], WT.part, hard) + S([[225, 578], [243, 578], [243, 586], [225, 586]], WT.small, hard) +
        S(k.smooth([[227, 586], [218, 596], [208, 610], [213, 616], [222, 608], [227, 606], [229, 617], [235, 620], [240, 616], [241, 606], [247, 608], [256, 616], [261, 610], [250, 595], [242, 586]], 5), WT.part) + rivet(234, 595, 3) + L([[228, 600], [220, 608]], WT.fine) + L([[235, 603], [235, 613]], WT.fine) + L([[241, 600], [251, 609]], WT.fine);
      // a spring tail with a bobble
      s += spring(346, 560, 362, 596, 9, 5) + E(365, 606, 12, 12, WT.part) + L(k.earc(365, 606, 7, 7, 180, 270), WT.fine);
      // a propeller
      s += L([[456, 560], [456, 584]], WT.bold) + S([[456, 586], [436, 574], [416, 578], [420, 590], [440, 594]], WT.part) + S([[456, 586], [476, 598], [496, 594], [492, 582], [472, 578]], WT.part) + E(456, 586, 7, 7, WT.part) + D(456, 586, 2.5);
      // a feeler with a lamp
      s += L(k.smooth([[570, 560], [584, 574], [566, 586], [576, 598]], 8), WT.bold) + E(580, 606, 10, 10, WT.part) + [0, 60, 120, 180].map(g => L([[580 + 14 * Math.cos(rad(g)), 606 + 14 * Math.sin(rad(g))], [580 + 20 * Math.cos(rad(g)), 606 + 20 * Math.sin(rad(g))]], WT.fine)).join("");
      // a wheel
      s += L([[694, 560], [704, 588]], WT.part) + gear(706, 593, 22, 12) + [0, 72, 144, 216, 288].map(g => L([[706 + 5 * Math.cos(rad(g)), 593 + 5 * Math.sin(rad(g))], [706 + 15 * Math.cos(rad(g)), 593 + 15 * Math.sin(rad(g))]], WT.small)).join("");

      // floor
      s += L([[50, 988], [800, 988]], WT.bold) + [[66, 1000, 150], [300, 1006, 380], [500, 1004, 560], [690, 1002, 780]].map(([x0, y, x1]) => L([[x0, y], [x1, y]], WT.fine)).join("");

      // the empty bottom half, huge: the back of the rim first, then the dotted spring neck, then the front
      const cx = 400, cy = 878, e = egg(cx, cy, 178, 104), yr = 884, hw = e.half(yr);
      const a = Math.asin((yr - cy) / 104) * 180 / Math.PI;
      const backRim = zig(cx - hw, cx + hw, yr, 9, 16, -38), frontRim = zig(cx - hw, cx + hw, yr, 14, 12, 30);
      s += S(backRim.concat(frontRim.slice(1, -1).reverse()), WT.bold, hard);
      for (let x = cx - 140; x <= cx + 140; x += 10) if (Math.abs(x - cx) > 52) s += L([[x, 868 + Math.abs(x - cx) * 0.02], [x - 5, 884]], WT.fine, hard);
      // the start of somebody: a springy neck and the bottom of a head
      const coil = [[cx - 24, 888], [cx + 24, 868], [cx - 24, 846], [cx + 24, 824], [cx - 14, 804], [cx, 794]];
      for (let i = 1; i < coil.length; i++) s += k.dotted([coil[i - 1], coil[i]], 10, 2.4);
      s += k.dotted(k.smooth([[cx - 62, 738], [cx - 54, 770], [cx - 30, 788], [cx, 793], [cx + 30, 788], [cx + 54, 770], [cx + 62, 738]]), 11, 2.6);
      s += D(cx - 22, 750, 5) + D(cx + 22, 750, 5);
      const bottom = frontRim.concat(e.arc(a, 180 - a).slice(1, -1));
      s += S(bottom, WT.edge, hard);
      s += band(e, cx, 940, 19, 10, 11);
      s += L(k.earc(cx, cy, 156, 86, 126, 158), WT.small) + L([[520, 930], [508, 952], [524, 962], [514, 984]], WT.part, hard);
      for (let i = 0; i < 7; i++) s += L([[478 + i * 11, 968 - i * 6], [490 + i * 11, 978 - i * 7]], WT.fine);
      s += S([[192, 966], [220, 952], [262, 954], [330, 960], [400, 963], [470, 960], [540, 954], [584, 951], [610, 968], [560, 994], [400, 1000], [236, 994]], WT.part);
      s += straw(200, 600, 968, 13, 3);

      // the key, dropped
      s += S([[96, 950], [150, 960], [148, 972], [94, 962]], WT.part, hard) + S([[146, 962], [154, 946], [168, 940], [178, 950], [170, 962], [156, 966]], WT.edge) + S([[148, 970], [164, 972], [172, 984], [160, 990], [148, 984]], WT.edge) + E(150, 966, 6, 8, WT.part) + E(165, 952, 4, 4, WT.small);
      s += screw(78, 930, 25);
      // the lid landed on the mouse
      const lx = 700, ly = 975;
      s += L(k.smooth([[748, 978], [764, 984], [782, 978], [784, 962], [772, 956], [774, 946]], 8), WT.part);
      const dome = [[lx - 66, ly - 12]].concat(k.earc(lx, ly - 22, 63, 68, 185, 355, 20), [[lx + 66, ly - 26]]);
      s += S(dome.concat([[lx + 46, ly - 15], [lx + 30, ly - 33], [lx + 12, ly - 7], [lx - 8, ly - 31], [lx - 26, ly - 3], [lx - 46, ly - 22]]), WT.edge, hard);
      s += L([[lx - 54, ly - 50], [lx - 26, ly - 60], [lx, ly - 63], [lx + 26, ly - 62], [lx + 55, ly - 57]], WT.part) + [-40, -14, 14, 42].map(d => rivet(lx + d, ly - 49 - (d > 0 ? 3 : 0), 3)).join("") + L(k.earc(lx, ly - 22, 48, 54, 205, 245), WT.small);
      s += E(lx - 14, ly - 6, 6.5, 7, WT.part) + D(lx - 13, ly - 5, 3.5) + E(lx + 30, ly - 7, 6.5, 7, WT.part) + D(lx + 31, ly - 6, 3.5) + E(lx + 8, ly + 6, 5, 3.6, WT.small);
      [-1, 1].forEach(d => { [-2, 4].forEach(b => { s += L([[lx + 8 + d * 7, ly + 6], [lx + 8 + d * 28, ly + 3 + b]], WT.fine, hard); }); });
      // footprints leading off the nest
      const print = (x, y) => E(x, y, 5, 4, WT.small) + [[-7, -6], [0, -9], [7, -6]].map(([a2, b]) => E(x + a2, y + b, 2.2, 2.6, WT.fine)).join("");
      s += print(628, 1006) + print(652, 1000);
    }
    return s;
  }
};
