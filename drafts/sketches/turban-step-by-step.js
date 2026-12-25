// Turban, Step by Step (rough). One big head, cloth wound round a ball in layers; the bare head below is for the child.
module.exports = {
  rc: { cat: "K", type: 90, level: 2, title: "Turban, Step by Step", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const hard = { soft: false };
    const faint = { c: k.TRACE, dash: "12 9" };

    // the finished head, big, centred high on the page
    const cx = 425, cy = 470, R = 175;
    // bare head seen as a ball: the cloth wraps round it
    // face and neck (solid, so the cloth can sit in front)
    s += S([[cx - 70, cy + 130], [cx - 72, cy + 230], [cx + 72, cy + 230], [cx + 70, cy + 130]], WT.edge, hard);
    s += S(k.circ(cx, cy + 60, 120), WT.edge);
    // ears
    s += S(k.earc(cx - 118, cy + 60, 22, 30, 90, 270), WT.bold);
    s += S(k.earc(cx + 118, cy + 60, 22, 30, -90, 90), WT.bold);
    // cloth: a fat dome over the top, then bands that bow down at the front like wraps round a ball
    const dome = k.earc(cx, cy - 40, 178, 178, 180, 360, 40);
    s += S([...dome, [cx + 178, cy + 25], [cx + 150, cy + 60], [cx - 150, cy + 60], [cx - 178, cy + 25]], WT.edge, { soft: false });
    // wrap bands: each one is a flat ring round the head, seen from a little above
    const bands = [[-10, 60], [30, 58], [70, 55]];
    for (const [y, rx] of bands) {
      s += S(k.earc(cx, cy + y, rx * 3, 52, 0, 180, 40).concat(k.earc(cx, cy + y - 16, rx * 3, 52, 180, 0, 40).reverse()).slice(0, 0), WT.part, hard);
      s += L(k.earc(cx, cy + y, 178, 60, 0, 180, 40), WT.bold);
      s += L(k.earc(cx, cy + y - 20, 178, 40, 0, 180, 40), WT.part, faint);
    }
    // the tail of the cloth falls down at one side
    s += S([[cx + 120, cy + 70], [cx + 170, cy + 120], [cx + 190, cy + 270], [cx + 140, cy + 290], [cx + 110, cy + 150]], WT.bold);
    // the jewel at the front, big and round
    s += S(k.circ(cx, cy - 22, 30), WT.bold);
    s += L(k.starPts(cx, cy - 22, 16, 7, 4), WT.small, { close: true });

    // face: two dots, a nose line, a small smile
    s += k.dot(cx - 42, cy + 120, 5, k.INK) + k.dot(cx + 42, cy + 120, 5, k.INK);
    s += L([[cx, cy + 135], [cx - 6, cy + 160], [cx + 4, cy + 162]], WT.small);
    s += L([[cx - 26, cy + 185], [cx, cy + 197], [cx + 26, cy + 185]], WT.part);

    // the bare head for the child: a guide ball and a guide neck, low on the page
    const by = 800, br = 105;
    s += L(k.circ(cx, by, br), WT.part, Object.assign({ close: true }, faint));
    s += L([[cx - 52, by + br - 4], [cx - 54, by + br + 60]], WT.small, faint);
    s += L([[cx + 52, by + br - 4], [cx + 54, by + br + 60]], WT.small, faint);
    s += L([[cx - 130, by - 10], [cx + 130, by - 10]], WT.small, faint);
    return s;
  }
};
