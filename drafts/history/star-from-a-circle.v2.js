// Star From a Circle: the star-smith's great drawing wheel. Faint compass lines hide many stars; the child darkens one.
module.exports = {
  rc: { cat: "K", type: 94, level: 3, title: "Star From a Circle", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { earc, circ, ribbon, gearPts, starPts, dot, text, INK, PREV, TRACE, GUIDE, WT } = k;
    let s = "";
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const H = { soft: false };
    const CX = 400, CY = 545;
    const P = (r, a, x = CX, y = CY) => [x + r * Math.cos(a * Math.PI / 180), y + r * Math.sin(a * Math.PI / 180)];
    const spark = (x, y, r) => S([[x, y - r], [x + r * 0.22, y - r * 0.22], [x + r, y], [x + r * 0.22, y + r * 0.22], [x, y + r], [x - r * 0.22, y + r * 0.22], [x - r, y], [x - r * 0.22, y - r * 0.22]], WT.small, H);

    // ---------- the night around it ----------
    const hang = (x, y, r) => L([[x, 192], [x, y - r]], WT.fine, H) + S(starPts(x, y, r, r * 0.45), WT.part, H) + dot(x, y, 2.5, INK);
    s += hang(78, 318, 24) + hang(138, 252, 17) + hang(204, 226, 11) + hang(606, 232, 13);
    s += S([].concat(earc(728, 260, 46, 46, -80, 155), earc(710, 243, 39, 39, 122, -30)), WT.bold);
    s += L([[722, 290], [730, 294], [740, 291]], WT.small) + dot(741, 273, 2.6, INK) + L(earc(741, 266, 9, 6, 210, 320), WT.small);
    [[660, 318, 9], [770, 360, 12], [90, 420, 10], [650, 205, 7], [285, 215, 8]].forEach(a => { s += spark(...a); });

    // ---------- the floor and the trestle ----------
    s += L([[50, 890], [800, 890]], WT.bold, H);
    const beam = (a, b, w) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), nx = -dy / l * w, ny = dx / l * w; return S([[a[0] + nx, a[1] + ny], [b[0] + nx, b[1] + ny], [b[0] - nx, b[1] - ny], [a[0] - nx, a[1] - ny]], WT.bold, H) + L([[a[0] + dx * 0.2, a[1] + dy * 0.2], [a[0] + dx * 0.55, a[1] + dy * 0.55]], WT.fine, H) + L([[a[0] + dx * 0.68 + nx * 0.4, a[1] + dy * 0.68 + ny * 0.4], [a[0] + dx * 0.88 + nx * 0.4, a[1] + dy * 0.88 + ny * 0.4]], WT.fine, H); };
    s += beam([290, 760], [222, 878], 13) + beam([510, 760], [578, 878], 13);
    [[222, 884], [578, 884]].forEach(([x, y]) => { s += S([[x - 24, y + 6], [x - 18, y - 8], [x + 18, y - 8], [x + 24, y + 6]], WT.bold, H); });

    // ---------- the great wheel ----------
    const teeth = [];
    for (let i = 0; i < 48; i++) [[0, 286], [1.4, 299], [3.9, 299], [5.3, 286]].forEach(([d, r]) => teeth.push(P(r, i * 7.5 + d)));
    s += S(teeth, WT.edge, H);
    s += L(circ(CX, CY, 279, 120), WT.fine, { close: true }) + S(circ(CX, CY, 260, 120), WT.bold);
    for (let i = 0; i < 24; i++) { const [x, y] = P(269.5, i * 15 - 90); s += i % 2 ? S(circ(x, y, 3.6, 16), WT.small) : S(starPts(x, y, 7, 3), WT.small, H); }

    // ---------- the hidden lines (very light: the child's) ----------
    const faint = { c: PREV, soft: false };
    const V = i => P(240, i * 30 - 90);
    s += L(circ(CX, CY, 240, 120), WT.small, faint) + L(circ(CX, CY, 120, 90), WT.small, faint);
    for (let i = 0; i < 6; i++) { const [x, y] = P(120, i * 60 - 90); s += L(circ(x, y, 120, 90), WT.small, faint); }
    for (let i = 0; i < 6; i++) s += L([V(i), V(i + 6)], WT.small, faint);
    for (let i = 0; i < 4; i++) s += L([V(i), V(i + 4), V(i + 8), V(i)], WT.small, faint);
    for (let i = 0; i < 12; i++) s += L([V(i), V(i + 5)], WT.small, faint);
    for (let i = 0; i < 12; i++) s += dot(...V(i), 5.5, TRACE);
    // begun: two points of a six-pointed star, stopping where the chalk is
    const In = a => P(240 / Math.sqrt(3), a);
    s += L([V(0), In(-60), V(2), In(0), V(4)], WT.edge, H);

    // ---------- the little gear that turns it, with a crank ----------
    s += beam([142, 806], [118, 884], 8) + beam([174, 806], [198, 884], 8);
    // same tooth spacing as the great wheel, set so one tooth sits in its gap
    const small = [];
    for (let i = 0; i < 9; i++) [[0, 43], [7, 55], [21, 55], [28, 43]].forEach(([d, r]) => small.push(P(r, -52 + i * 40 + d, 158, 784)));
    s += S(small, WT.bold, H) + L(circ(158, 784, 31), WT.part);
    for (let a = 20; a < 360; a += 90) s += L([P(9, a, 158, 784), P(31, a, 158, 784)], WT.part, H);
    s += S(ribbon([[158, 784], [128, 796], [100, 806]], [7, 6, 6]), WT.part) + S(circ(158, 784, 10), WT.part) + dot(158, 784, 3.5, INK);
    s += S([[72, 800], [101, 798], [103, 813], [73, 816]], WT.bold) + S(circ(100, 806, 4.5), WT.small);

    // ---------- the owl on top ----------
    const ox = 400;
    s += S([[ox - 27, 214], [ox - 30, 190], [ox - 13, 199], [ox, 196], [ox + 13, 199], [ox + 30, 190], [ox + 27, 214], [ox + 33, 232], [ox + 22, 246], [ox, 250], [ox - 22, 246], [ox - 33, 232]], WT.bold);
    [-12, 12].forEach(d => { s += S(circ(ox + d, 213, 11.5), WT.part) + dot(ox + d + 2, 216, 5, INK) + L([[ox + d - 12, 209 + (d > 0 ? 4 : -4)], [ox + d + 12, 209 + (d > 0 ? -4 : 4)]], WT.part, H); });
    s += S([[ox - 5, 222], [ox + 5, 222], [ox, 232]], WT.small, H);
    s += L([[ox - 29, 222], [ox - 17, 233], [ox - 15, 244]], WT.small) + L([[ox + 29, 222], [ox + 17, 233], [ox + 15, 244]], WT.small);
    [[-7, 237], [7, 237], [0, 242]].forEach(([d, y]) => { s += L([[ox + d - 3, y], [ox + d, y + 3], [ox + d + 3, y]], WT.fine); });
    [-10, 10].forEach(d => { [-5, 0, 5].forEach(e => { s += L([[ox + d + e, 247], [ox + d + e, 256]], WT.small, H); }); });

    // ---------- the star-smith, drawing with chalk ----------
    // the giant compass held at his side
    s += S(ribbon([[768, 642], [756, 760], [742, 870]], [6, 5.5, 4]), WT.part) + S(ribbon([[772, 642], [782, 760], [789, 868]], [6, 5.5, 4]), WT.part);
    s += S([[737, 865], [746, 868], [739, 888]], WT.small, H) + S([[784, 866], [794, 864], [793, 888]], WT.small, H);
    s += L(earc(770, 760, 16, 9, 0, 180), WT.part) + S(circ(770, 636, 13), WT.bold) + dot(770, 636, 4, INK) + S([[765, 608], [775, 608], [775, 624], [765, 624]], WT.part, H) + S(circ(770, 603, 7), WT.part);
    // boots and legs
    [[668, -1], [714, 1]].forEach(([x]) => { s += S([[x - 11, 842], [x + 11, 842], [x + 10, 868], [x + 12, 889], [x - 24, 889], [x - 24, 878], [x - 10, 870]], WT.bold) + L([[x - 11, 857], [x + 11, 857]], WT.small, H) + L([[x - 23, 883], [x + 11, 883]], WT.fine, H); });
    // long coat
    s += S([[668, 714], [706, 712], [724, 740], [730, 800], [742, 852], [718, 858], [696, 850], [672, 858], [646, 850], [658, 800], [660, 748]], WT.edge);
    s += L([[683, 716], [690, 778], [690, 848]], WT.part) + L([[662, 782], [692, 788], [727, 780]], WT.bold) + S([[682, 779], [698, 781], [697, 797], [681, 795]], WT.part, H);
    s += L([[668, 808], [662, 848]], WT.small) + L([[712, 806], [722, 850]], WT.small);
    [[703, 734], [704, 757], [712, 822], [672, 828]].forEach(([x, y]) => { s += S(starPts(x, y, 7, 3), WT.fine, H); });
    // drawing arm: shoulder, elbow, hand with the chalk on the point
    const tip = V(4);
    s += S([[693, 718], [703, 730], [695, 748], [682, 762], [668, 766], [657, 756], [643, 730], [627, 706], [645, 695], [658, 716], [670, 734], [676, 726], [682, 718]], WT.bold);
    s += L([[632, 713], [649, 702]], WT.part) + L([[662, 742], [671, 746], [681, 743]], WT.small) + L([[670, 733], [666, 725]], WT.small);
    s += S([[tip[0] - 1, tip[1] - 2], [tip[0] + 7, tip[1] - 3], [634, 687], [626, 692]], WT.part, H);
    s += S([[621, 687], [629, 678], [640, 681], [643, 692], [635, 701], [625, 698]], WT.part) + L([[625, 686], [632, 690]], WT.small) + L([[624, 692], [631, 695]], WT.small);
    // head turned to the wheel: brow, big nose, moustache and a long beard
    s += S([[702, 668], [720, 672], [724, 700], [716, 720], [704, 712]], WT.part) + L([[714, 686], [717, 710]], WT.fine);
    s += S([[664, 660], [690, 650], [712, 656], [716, 682], [708, 704], [686, 710], [668, 702], [660, 684]], WT.bold);
    s += S(k.earc(704, 680, 6, 9, 0, 360), WT.part) + L(earc(704, 681, 3, 5, 90, 280), WT.fine);
    s += S([[660, 692], [674, 698], [694, 692], [712, 684], [716, 702], [709, 718], [712, 728], [700, 730], [698, 748], [686, 740], [678, 758], [670, 738], [660, 740], [661, 722], [654, 708]], WT.bold);
    s += L([[668, 712], [670, 730]], WT.fine) + L([[684, 714], [684, 736]], WT.fine) + L([[700, 708], [698, 724]], WT.fine);
    s += S([[660, 674], [652, 684], [648, 692], [655, 697], [664, 694], [672, 686], [668, 676]], WT.part);
    s += S([[657, 695], [668, 692], [678, 694], [690, 690], [702, 692], [692, 700], [679, 700], [668, 703], [654, 702]], WT.part);
    s += dot(672, 674, 2.8, INK) + dot(690, 674, 2.8, INK) + L(circ(672, 674, 8), WT.small) + L(circ(690, 674, 8), WT.small) + L([[680, 673], [682, 673]], WT.small) + L([[698, 673], [704, 672]], WT.small);
    s += L([[662, 663], [671, 661], [680, 665]], WT.part) + L([[685, 664], [694, 661], [702, 664]], WT.part);
    // far arm, leaning on the great compass
    s += S(ribbon([[714, 730], [742, 752], [766, 724]], [12, 11, 8]), WT.bold) + L([[753, 731], [765, 742]], WT.part);
    s += S([[759, 710], [774, 706], [782, 713], [778, 718], [783, 724], [776, 731], [765, 730], [757, 722]], WT.part) + L([[768, 717], [778, 718]], WT.small);
    // tall hat
    s += S([[660, 656], [682, 622], [704, 604], [736, 596], [724, 612], [716, 630], [718, 654], [690, 647]], WT.bold);
    s += S([[650, 658], [668, 648], [692, 645], [718, 650], [732, 662], [710, 660], [690, 657], [668, 661]], WT.bold);
    s += S(starPts(698, 629, 9, 4), WT.small, H) + S(circ(737, 597, 5), WT.part);

    // ---------- on the floor: a candle and a mouse with its own star ----------
    s += S(earc(65, 884, 11, 5, 0, 360), WT.part) + S([[59, 882], [59, 848], [71, 848], [71, 882]], WT.part, H) + S([[65, 826], [71, 839], [65, 846], [59, 839]], WT.small) + L([[60, 853], [62, 862], [64, 853]], WT.fine);
    s += L(k.smooth([[332, 882], [312, 888], [294, 880], [298, 864], [312, 864]]), WT.part);
    s += S([[326, 887], [328, 864], [342, 850], [362, 848], [376, 860], [378, 887]], WT.bold) + L([[332, 887], [340, 872], [354, 874], [356, 887]], WT.part);
    s += S(circ(352, 826, 12), WT.part) + L(circ(352, 826, 6.5), WT.fine) + S(circ(383, 824, 11), WT.part) + L(circ(383, 824, 6), WT.fine);
    s += S([[350, 842], [356, 832], [370, 830], [382, 836], [398, 848], [384, 856], [368, 860], [354, 854]], WT.bold);
    s += dot(374, 841, 3.2, INK) + dot(398, 848, 3.5, INK) + L([[390, 851], [402, 862]], WT.fine) + L([[388, 853], [392, 866]], WT.fine) + L([[378, 853], [386, 854]], WT.small);
    s += S(starPts(424, 862, 21, 9), WT.part, H) + S(ribbon([[366, 866], [388, 872], [406, 866]], [5, 4.5, 4]), WT.part);

    // ---------- three pinned notes: how a star comes out of a circle ----------
    const card = (x, n) => {
      const cx = x + 100, cy = 961, R = 42, q = (i, r = R) => P(r, i * 60 - 90, cx, cy);
      let o = S([[x, 907], [x + 170, 904], [x + 173, 1015], [x + 3, 1018]], WT.part, H) + dot(x + 86, 911, 4, INK);
      o += S(circ(x + 27, 932, 15), WT.part) + text(x + 27, 939, String(n), { size: 21, anchor: "middle", font: "gear", weight: 700 });
      if (n < 3) o += L(circ(cx, cy, R), WT.small, { close: true, c: n === 1 ? INK : PREV });
      if (n === 1) for (let i = 0; i < 6; i++) o += dot(...q(i), 4, INK);
      if (n === 2) { o += L([q(0), q(2), q(4)], WT.part, { close: true, soft: false }) + L([q(1), q(3), q(5)], WT.part, { close: true, soft: false }); for (let i = 0; i < 6; i++) o += dot(...q(i), 3, INK); }
      if (n === 3) { const p = []; for (let i = 0; i < 6; i++) p.push(q(i), P(R / Math.sqrt(3), i * 60 - 60, cx, cy)); o += L(p, WT.edge, { close: true, soft: false }); for (let i = 0; i < 6; i++) o += L([[cx, cy], q(i)], WT.fine, H); }
      return o;
    };
    s += card(56, 1) + card(337, 2) + card(618, 3);
    s += L([[238, 961], [322, 961]], WT.part, H) + L([[312, 954], [323, 961], [312, 968]], WT.part, H) + L([[519, 961], [603, 961]], WT.part, H) + L([[593, 954], [604, 961], [593, 968]], WT.part, H);
    return s;
  }
};
