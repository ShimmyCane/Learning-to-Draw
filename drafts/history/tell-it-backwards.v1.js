// Tell It Backwards: the child is given the end. 1 (bottom right) is the coronation of a hen; 2, 3 and 4
// go back in time, with less given each time. In reading order (4 3 / 2 1) the story runs forwards.
// Arrows lead from 1 back to 4. The same mouse is in all four pictures.
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "Tell It Backwards", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    let s = "";
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const H = { soft: false };
    const rad = a => a * Math.PI / 180;
    const P = (x, y, r, a) => [x + r * Math.cos(rad(a)), y + r * Math.sin(rad(a))];
    const C = (x, y, r, w = WT.part, o = {}) => S(k.circ(x, y, r), w, o);
    const E = (x, y, rx, ry, rot = 0) => { const c = Math.cos(rad(rot)), n = Math.sin(rad(rot)); return k.earc(0, 0, rx, ry, 0, 360, 36).map(p => [x + p[0] * c - p[1] * n, y + p[0] * n + p[1] * c]); };
    const R = (pts, w, o) => S(k.ribbon(pts, w), o || WT.bold);
    const sm = pts => k.smooth(pts);

    // ---------- props ----------
    const grass = (x, y, sc = 1) => L([[x - 9 * sc, y - 9 * sc], [x - 4 * sc, y], [x - 1 * sc, y - 15 * sc], [x + 3 * sc, y], [x + 10 * sc, y - 11 * sc]], WT.small, H);
    const crown = (x, y, sc, rot = 0) => {
      const c = Math.cos(rad(rot)) * sc, n = Math.sin(rad(rot)) * sc, m = pts => pts.map(([a, b]) => [x + a * c - b * n, y + a * n + b * c]);
      let o = S(m([[-30, 0], [-36, -38], [-18, -20], [0, -46], [18, -20], [36, -38], [30, 0]]), WT.bold, H);
      o += S(m([[-31, -2], [0, 2], [31, -2], [30, 11], [0, 15], [-30, 11]]), WT.bold);
      for (const [a, b] of [[-36, -42], [0, -51], [36, -42]]) o += C(...m([[a, b]])[0], 5 * sc, WT.part);
      o += S(m(k.heartPts(0, -13, 8)), WT.small);
      for (const a of [-18, 0, 18]) o += C(...m([[a, 6.5]])[0], 3 * sc, WT.small);
      return o;
    };
    // a nest: a bowl of crossed straws; back() goes behind what sits in it, front() in front
    const nestBack = (x, y, w) => S([].concat(k.earc(x, y, w, w * 0.2, 180, 360), k.earc(x, y, w, w * 0.2, 0, 180)), WT.part) +
      [-0.7, -0.35, 0, 0.35, 0.7].map(f => L(k.earc(x + f * w * 0.8, y - 2, w * 0.3, w * 0.11, 200, 330), WT.fine)).join("");
    const nestFront = (x, y, w, h) => {
      let o = S(sm([[x - w, y], [x - w * 0.5, y + w * 0.17], [x, y + w * 0.2], [x + w * 0.5, y + w * 0.17], [x + w, y], [x + w * 0.9, y + h * 0.65], [x + w * 0.45, y + h], [x, y + h * 1.05], [x - w * 0.45, y + h], [x - w * 0.9, y + h * 0.65], [x - w, y]]), WT.edge);
      for (let i = 0; i < 26; i++) {
        const u = -0.88 + (i % 13) * 0.147, v = i < 13 ? 0.34 : 0.68, px = x + u * w * (i < 13 ? 1 : 0.85), py = y + v * h + (1 - u * u) * w * 0.08 + ((i * 7) % 5) - 2, t = (i % 2 ? 1 : -1) * (6 + (i * 5) % 7);
        o += L([[px - 16, py - t * 0.6], [px, py + 2], [px + 17, py + t * 0.5]], WT.small);
      }
      for (const [u, v, a] of [[-1, 0.25, 195], [-0.93, 0.55, 165], [1, 0.22, -15], [0.93, 0.6, 20]]) { const q = [x + u * w, y + v * h]; o += L([q, P(q[0], q[1], 19, a)], WT.small, H) + L([q, P(q[0], q[1], 14, a + 28)], WT.fine, H); }
      return o;
    };
    const mouseHead = (x, y, sleepy, dir = 1) => {
      let o = C(x - 13, y - 14, 11, WT.bold) + C(x - 13, y - 14, 6, WT.fine) + C(x + 9, y - 17, 11, WT.bold) + C(x + 9, y - 17, 6, WT.fine);
      o += S(sm([[x - 16 * dir, y - 2], [x - 8 * dir, y - 13], [x + 7 * dir, y - 11], [x + 26 * dir, y + 4], [x + 9 * dir, y + 12], [x - 9 * dir, y + 11], [x - 16 * dir, y - 2]]), WT.bold);
      o += C(x + 27 * dir, y + 3, 3.5, WT.part, { fill: INK });
      o += sleepy ? L(k.earc(x + 5 * dir, y - 3, 5, 4, 20, 160), WT.part) : k.dot(x + 5 * dir, y - 2, 3, INK);
      o += L([[x + 16 * dir, y + 3], [x + 30 * dir, y + 13]], WT.fine, H) + L([[x + 15 * dir, y + 5], [x + 22 * dir, y + 18]], WT.fine, H);
      return o;
    };

    // ---------- the four frames ----------
    const X0 = 50, X1 = 430, Y0 = 195, Y1 = 612, W = 370, Ht = 406;
    const frame = (x, y) => S([[x, y], [x + W, y], [x + W, y + Ht], [x, y + Ht]], WT.edge, H) + L([[x + 7, y + 7], [x + W - 7, y + 7], [x + W - 7, y + Ht - 7], [x + 7, y + Ht - 7], [x + 7, y + 7]], WT.fine, H);
    const badge = (x, y, n) => S(k.gearPts(x + 36, y + 37, 21, 10), WT.bold, H) + C(x + 36, y + 37, 18, WT.small) + k.text(x + 36, y + 47, String(n), { size: 29, anchor: "middle", font: "gear", weight: 700 });
    s += frame(X0, Y0) + frame(X1, Y0) + frame(X0, Y1) + frame(X1, Y1);

    // =============== 1: the end, given. Long live the hen! ===============
    {
      const x = X1, y = Y1, cx = x + 144;
      // bunting
      const cord = sm([[x + 68, y + 20], [x + 150, y + 46], [x + 240, y + 40], [x + 363, y + 18]]);
      s += L(cord, WT.small);
      for (let i = 2; i < cord.length - 2; i += 3) { const [a, b] = cord[i], [c, d] = cord[i + 1]; s += S([[a, b], [c, d], [(a + c) / 2, (b + d) / 2 + 22]], WT.part, H) + (i % 2 ? k.dot((a + c) / 2, (b + d) / 2 + 8, 2, INK) : ""); }
      // floor
      s += L([[x + 7, y + 368], [x + W - 7, y + 368]], WT.part, H);
      for (const [a, b] of [[30, 90], [250, 320]]) s += L([[x + a, y + 385], [x + b, y + 385]], WT.fine, H);
      // the throne's back
      s += S([[cx - 105, y + 318], [cx - 112, y + 160], [cx - 92, y + 112], [cx - 50, y + 92], [cx - 8, y + 112], [cx + 8, y + 160], [cx + 6, y + 318]], WT.bold);
      s += L([[cx - 96, y + 300], [cx - 101, y + 165], [cx - 84, y + 125], [cx - 50, y + 108]], WT.small) + C(cx - 112, y + 150, 9, WT.part) + C(cx + 8, y + 150, 9, WT.part);
      s += nestBack(cx, y + 296, 122);
      // the royal cape hangs behind her, trimmed with ermine
      s += S([[cx + 22, y + 182], [cx - 30, y + 214], [cx - 76, y + 236], [cx - 108, y + 276], [cx - 120, y + 330], [cx - 100, y + 320], [cx - 78, y + 338], [cx - 50, y + 318], [cx + 20, y + 260]], WT.bold);
      s += L(sm([[cx - 30, y + 232], [cx - 78, y + 268], [cx - 104, y + 314]]), WT.small) + L(sm([[cx - 6, y + 236], [cx - 48, y + 276], [cx - 72, y + 322]]), WT.fine);
      // tail feathers
      const feather = (a, b) => { const m = [(a[0] + b[0]) / 2 - 6, (a[1] + b[1]) / 2 - 14], q = sm([a, m, b]); return S(k.ribbon([a, m, b], [14, 17, 5]), WT.bold) + L(q.slice(3, -3), WT.fine); };
      s += feather([cx - 44, y + 250], [cx - 118, y + 204]) + feather([cx - 38, y + 244], [cx - 108, y + 165]) + feather([cx - 28, y + 242], [cx - 68, y + 146]);
      // body and neck in one
      s += S([[cx - 72, y + 244], [cx - 40, y + 226], [cx - 8, y + 222], [cx + 12, y + 198], [cx + 22, y + 160], [cx + 40, y + 134], [cx + 68, y + 126], [cx + 94, y + 140], [cx + 101, y + 166], [cx + 92, y + 190], [cx + 98, y + 220], [cx + 100, y + 252], [cx + 82, y + 292], [cx + 40, y + 310], [cx - 20, y + 308], [cx - 66, y + 286]], WT.edge);
      // the collar of ermine
      s += S(sm([[cx + 17, y + 180], [cx + 35, y + 200], [cx + 62, y + 210], [cx + 93, y + 190]]).concat(sm([[cx + 97, y + 213], [cx + 64, y + 238], [cx + 30, y + 230], [cx + 4, y + 206]])), WT.bold);
      for (const [a, b] of [[20, 201], [38, 213], [58, 220], [78, 213], [91, 204]]) s += S([[cx + a, y + b - 5], [cx + a + 3.5, y + b + 5], [cx + a - 3.5, y + b + 5]], WT.small, { soft: false, fill: INK });
      // wing
      s += S([[cx - 46, y + 250], [cx - 10, y + 236], [cx + 34, y + 242], [cx + 58, y + 256], [cx + 36, y + 260], [cx + 48, y + 274], [cx + 22, y + 275], [cx + 28, y + 290], [cx, y + 288], [cx - 32, y + 278], [cx - 52, y + 264]], WT.bold);
      s += L(k.earc(cx - 24, y + 261, 16, 10, 190, 350), WT.small) + L(k.earc(cx + 4, y + 258, 14, 9, 190, 350), WT.small) + L([[cx - 30, y + 275], [cx + 8, y + 274]], WT.fine);
      // face: eye with lashes, open singing beak, wattle
      s += S([[cx + 93, y + 144], [cx + 128, y + 150], [cx + 96, y + 161]], WT.bold, H) + S([[cx + 97, y + 164], [cx + 119, y + 169], [cx + 95, y + 176]], WT.bold, H) + k.dot(cx + 103, y + 150, 1.5, INK);
      s += S([[cx + 92, y + 177], [cx + 103, y + 185], [cx + 101, y + 200], [cx + 92, y + 203], [cx + 87, y + 190]], WT.part);
      s += C(cx + 72, y + 148, 9, WT.part) + C(cx + 74, y + 149, 5, WT.small, { fill: INK }) + k.dot(cx + 76, y + 146, 1.8, "#fff");
      s += L([[cx + 66, y + 141], [cx + 60, y + 136]], WT.small, H) + L([[cx + 71, y + 139], [cx + 68, y + 132]], WT.small, H);
      s += crown(cx + 61, y + 119, 0.95, -8);
      s += nestFront(cx, y + 296, 122, 66);
      // a corn cob for a sceptre, held by the wing
      const q = (a, b) => [cx + 150 + a - b * 0.12, y + 222 + b];
      s += S([q(-4, -10), q(4, -10), q(4, 82), q(-4, 82)], WT.part, H);
      s += S([q(0, -84), q(12, -74), q(17, -50), q(15, -24), q(8, -10), q(-8, -10), q(-15, -24), q(-17, -50), q(-12, -74)], WT.bold);
      for (let b = -72; b < -16; b += 11) s += L([q(-13, b), q(0, b + 4), q(13, b)], WT.fine);
      s += L([q(-5, -80), q(-6, -40), q(-4, -14)], WT.fine) + L([q(5, -80), q(6, -40), q(4, -14)], WT.fine);
      s += S([q(-3, -8), q(-20, -24), q(-19, -52), q(-12, -34), q(2, -18)], WT.part) + S([q(3, -8), q(21, -30), q(20, -58), q(12, -34), q(-2, -18)], WT.part);
      s += S([[cx + 66, y + 250], [cx + 100, y + 244], [cx + 132, y + 230], [cx + 156, y + 226], [cx + 144, y + 237], [cx + 161, y + 241], [cx + 146, y + 248], [cx + 158, y + 257], [cx + 128, y + 260], [cx + 72, y + 272]], WT.bold) + L([[cx + 92, y + 256], [cx + 130, y + 246]], WT.small) + L([[cx + 96, y + 265], [cx + 132, y + 255]], WT.fine);
      // the mouse blows the fanfare
      const mx = x + 303, my = y + 324;
      s += L(sm([[mx - 8, my + 38], [mx - 30, my + 40], [mx - 25, my + 18], [mx - 32, my + 6]]), WT.part);
      s += S([[mx + 13, my + 8], [mx - 8, my + 8], [mx - 17, my + 26], [mx - 14, my + 42], [mx + 16, my + 42], [mx + 19, my + 26]], WT.bold);
      s += S(E(mx + 12, my + 43, 9, 4), WT.part) + S(E(mx - 9, my + 43, 9, 4), WT.part);
      s += mouseHead(mx, my - 2, true, 1);
      // a long herald's trumpet with a flag
      const t = (a, b) => [mx + 24 + a * 0.42 - b * 0.91, my + 2 - a * 0.91 - b * 0.42];
      s += S([t(10, -2), t(30, -2), t(30, -25), t(24, -20), t(17, -25), t(10, -23)], WT.part, H) + S(k.heartPts(...t(20, -12), 5), WT.small);
      s += S([t(0, -5), t(5, -3), t(42, -3), t(52, -6), t(60, -14), t(62, 0), t(60, 14), t(52, 6), t(42, 3), t(5, 3), t(0, 5)], WT.bold) + S([t(60, -14), t(65, -8), t(66, 0), t(65, 8), t(60, 14), t(62, 0)], WT.part) + L([t(30, -3), t(30, 3)], WT.small, H) + L([t(36, -3), t(36, 3)], WT.small, H);
      s += R([[mx + 4, my + 18], [mx + 22, my + 24], [mx + 32, my - 12]], [6, 5, 4], WT.part) + C(mx + 33, my - 15, 5, WT.part);
      // confetti
      [[34, 120], [50, 160], [308, 90], [344, 140], [30, 250], [330, 190], [96, 86], [260, 98]].forEach(([a, b], i) => { s += i % 3 === 0 ? S(k.starPts(x + a, y + b, 9, 4), WT.small, H) : i % 3 === 1 ? C(x + a, y + b, 4, WT.small) : L([[x + a - 6, y + b - 4], [x + a, y + b + 3], [x + a + 6, y + b - 4]], WT.small); });
    }

    // =============== 2: before that, a little one found something ===============
    {
      const x = X0, y = Y1;
      // sun, hill, fence (the mouse's body goes first, the fence hides most of it)
      s += C(x + 318, y + 62, 24, WT.part);
      for (let a = 0; a < 360; a += 40) s += L([P(x + 318, y + 62, 31, a), P(x + 318, y + 62, 41, a)], WT.small, H);
      s += L(sm([[x + 7, y + 196], [x + 90, y + 164], [x + 190, y + 190], [x + 280, y + 176], [x + 363, y + 196]]), WT.fine, { c: PREV });
      s += S(E(x + 46, y + 243, 17, 34), WT.bold) + L(sm([[x + 36, y + 272], [x + 24, y + 290], [x + 34, y + 310], [x + 20, y + 322]]), WT.part);
      for (const yy of [232, 262]) s += L([[x + 7, y + yy], [x + 110, y + yy]], WT.part, H);
      for (let px = 22; px < 110; px += 38) s += S([[x + px, y + 290], [x + px, y + 218], [x + px + 9, y + 206], [x + px + 18, y + 218], [x + px + 18, y + 290]], WT.part, H) + L([[x + px + 9, y + 225], [x + px + 9, y + 250]], WT.fine, H);
      s += L(sm([[x + 7, y + 292], [x + 100, y + 286], [x + 180, y + 296], [x + 200, y + 297]]), WT.part) + L(sm([[x + 200, y + 297], [x + 290, y + 288], [x + 363, y + 294]]), WT.part);
      // the mouse, spying from behind a fence post
      s += mouseHead(x + 46, y + 195, false, 1) + C(x + 40, y + 219, 4.5, WT.part) + C(x + 55, y + 219, 4.5, WT.part);
      // the lost crown in the grass
      s += crown(x + 282, y + 352, 1.0, 14) + grass(x + 250, y + 368, 1.3) + grass(x + 282, y + 372, 1.1) + grass(x + 315, y + 371, 1.4);
      s += L([[x + 320, y + 292], [x + 327, y + 304]], WT.part, H) + L([[x + 338, y + 308], [x + 326, y + 313]], WT.part, H) + L([[x + 301, y + 280], [x + 302, y + 294]], WT.part, H);
      // a start for the chick: two feet, a dotted body and head
      const foot = (a, b) => L([[a - 13, b + 11], [a, b], [a + 15, b + 9]], WT.bold, H) + L([[a, b - 13], [a, b], [a + 3, b + 14]], WT.bold, H);
      s += foot(x + 120, y + 356) + foot(x + 164, y + 356);
      // its eye and beak are there already, so the dots read as a chick
      s += S([[x + 208, y + 226], [x + 232, y + 235], [x + 207, y + 245]], WT.bold, H) + k.dot(x + 188, y + 226, 5, INK);
      s += k.dotted(k.earc(x + 140, y + 298, 45, 45, -28, 270), 14, 2.2) + k.dotted(k.circ(x + 176, y + 235, 33), 13, 2.2);
      [[60, 350], [40, 385], [215, 385], [340, 345]].forEach(([a, b]) => { s += grass(x + a, y + b); });
      for (const [a, b] of [[78, 374], [222, 326]]) { for (let t = 0; t < 360; t += 72) s += C(...P(x + a, y + b, 8, t), 5.5, WT.small); s += C(x + a, y + b, 4.5, WT.part) + L([[x + a, y + b + 13], [x + a - 2, y + b + 24]], WT.small, H); }
    }

    // =============== 3: before that, crack! ===============
    {
      const x = X1, y = Y0, cx = x + 185;
      s += nestBack(cx, y + 298, 130);
      // the bottom half of the shell
      s += S([[cx - 60, y + 250], [cx - 42, y + 272], [cx - 24, y + 247], [cx - 4, y + 273], [cx + 17, y + 246], [cx + 37, y + 270], [cx + 60, y + 248], [cx + 55, y + 298], [cx + 34, y + 328], [cx, y + 338], [cx - 34, y + 328], [cx - 55, y + 298]], WT.edge, H);
      s += L([[cx - 24, y + 247], [cx - 30, y + 262]], WT.small, H) + L([[cx + 37, y + 270], [cx + 30, y + 284], [cx + 36, y + 294]], WT.small, H);
      s += nestFront(cx, y + 298, 130, 70);
      // the top half, popping off
      s += S([[x + 254, y + 118], [x + 262, y + 84], [x + 290, y + 62], [x + 322, y + 68], [x + 340, y + 94], [x + 344, y + 124], [x + 326, y + 112], [x + 313, y + 136], [x + 297, y + 114], [x + 279, y + 137], [x + 270, y + 114]], WT.edge, H);
      s += L(k.earc(x + 300, y + 102, 26, 28, 210, 280), WT.small);
      for (const [a, b, c, d] of [[232, 150, 248, 136], [240, 172, 262, 160], [224, 132, 234, 120]]) s += L([[x + a, y + b], [x + c, y + d]], WT.part, H);
      // little bits of shell
      for (const [a, b, r] of [[92, 198, -20], [118, 132, 40], [322, 212, 15]]) { const c = Math.cos(rad(r)), n = Math.sin(rad(r)); s += S([[-16, 6], [-10, -8], [2, -13], [15, -5], [8, 0], [12, 10], [1, 3], [-5, 12], [-8, 2]].map(([p, q]) => [x + a + p * c - q * n, y + b + p * n + q * c]), WT.part, H); }
      // a dotted start for the head that pops out
      s += k.dotted(k.earc(cx, y + 201, 44, 44, 150, 390), 15, 2.2);
      // the mouse jumps
      const mx = x + 52, my = y + 270;
      s += L(sm([[mx - 8, my + 40], [mx - 28, my + 44], [mx - 24, my + 62], [mx - 36, my + 72]]), WT.part);
      s += S(E(mx, my + 29, 16, 21, 8), WT.bold) + R([[mx + 8, my + 22], [mx + 22, my + 12], [mx + 24, my - 2]], [5, 4, 3], WT.part) + R([[mx - 10, my + 22], [mx - 27, my + 12], [mx - 30, my - 2]], [5, 4, 3], WT.part);
      s += S(E(mx - 10, my + 54, 5, 9, 30), WT.part) + S(E(mx + 14, my + 53, 5, 9, -30), WT.part) + mouseHead(mx, my, false, 1);
      for (const [a, b, c, d] of [[-30, -30, -38, -42], [0, -36, 0, -52], [28, -28, 36, -40]]) s += L([[mx + a, my + b], [mx + c, my + d]], WT.small, H);
      s += L([[x + 7, y + 374], [cx - 100, y + 374]], WT.part, H) + L([[cx + 100, y + 374], [x + W - 7, y + 374]], WT.part, H);
    }

    // =============== 4: the very beginning, one quiet night ===============
    {
      const x = X0, y = Y0, cx = x + 190;
      // the barn window, moon and stars
      s += S([[x + 232, y + 45], [x + 342, y + 45], [x + 342, y + 150], [x + 232, y + 150]], WT.bold, H) + S([[x + 222, y + 150], [x + 352, y + 150], [x + 346, y + 162], [x + 228, y + 162]], WT.part, H);
      s += S([].concat(k.earc(x + 310, y + 82, 23, 23, -70, 160, 30), k.earc(x + 301, y + 73, 21, 21, 135, -45, 24)), WT.part);
      s += S(k.starPts(x + 258, y + 72, 9, 4), WT.small, H) + S(k.starPts(x + 270, y + 118, 7, 3), WT.small, H) + S(k.starPts(x + 320, y + 128, 6, 2.6), WT.small, H);
      s += L([[x + 287, y + 45], [x + 287, y + 150]], WT.fine, H);
      // planks
      for (const px of [68, 176]) s += L([[x + px, y + 8], [x + px, y + 190]], WT.fine, H) + k.dot(x + px + 8, y + 90, 2, INK);
      s += L([[x + 7, y + 232], [x + 120, y + 232]], WT.fine, H) + L([[x + 262, y + 232], [x + W - 7, y + 232]], WT.fine, H);
      // a cobweb in the corner
      const wx = x + W - 8, wy = y + Ht - 8;
      for (const a of [180, 210, 240, 270]) s += L([[wx, wy], P(wx, wy, 48, a)], WT.fine, H);
      for (const r of [18, 31, 43]) s += L([P(wx, wy, r, 180), P(wx, wy, r - 4, 195), P(wx, wy, r, 210), P(wx, wy, r - 4, 225), P(wx, wy, r, 240), P(wx, wy, r - 4, 255), P(wx, wy, r, 270)], WT.fine);
      // the nest, and only the very top of an egg
      s += nestBack(cx, y + 298, 130);
      s += k.dotted(k.earc(cx, y + 275, 55, 76, 130, 410), 15, 2.2);
      s += L(k.earc(cx, y + 275, 55, 76, 246, 294), WT.bold);
      s += nestFront(cx, y + 298, 130, 70);
      // the mouse, fast asleep, curled up with his tail round him
      const mx = x + 52, my = y + 355;
      s += S(sm([[mx - 34, my + 26], [mx - 30, my + 2], [mx - 8, my - 14], [mx + 16, my - 8], [mx + 28, my + 10], [mx + 26, my + 28], [mx - 2, my + 33], [mx - 34, my + 26]]), WT.bold);
      s += L(k.earc(mx - 12, my + 16, 13, 13, 120, 290), WT.small);
      s += R([[mx - 30, my + 24], [mx - 12, my + 39], [mx + 26, my + 40], [mx + 56, my + 32]], [4.5, 4, 2.5, 1], WT.part) + mouseHead(mx + 12, my + 12, true, 1);
      for (const [a, b, q] of [[-20, -36, 6], [-28, -62, 8], [-18, -94, 11]]) s += L([[mx + a - q, my + b - q], [mx + a + q, my + b - q], [mx + a - q, my + b + q], [mx + a + q, my + b + q]], WT.part, H);
      s += L([[x + 110, y + 390], [x + 290, y + 390]], WT.fine, H);
    }

    s += badge(X0, Y0, 4) + badge(X1, Y0, 3) + badge(X0, Y1, 2) + badge(X1, Y1, 1);
    // the way back: 1 to 2, 2 to 3, 3 to 4
    const arrow = (x, y, a) => {
      const c = Math.cos(rad(a)), n = Math.sin(rad(a));
      return S([[-24, -9], [3, -9], [3, -21], [28, 0], [3, 21], [3, 9], [-24, 9], [-24, -9]].map(([p, q]) => [x + p * c - q * n, y + p * n + q * c]), WT.edge, H);
    };
    s += arrow(425, Y1 + 150, 180) + arrow(425, 606, -44) + arrow(425, Y0 + 196, 180);
    return s;
  }
};
