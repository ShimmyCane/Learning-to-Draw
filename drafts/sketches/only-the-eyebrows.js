// Only the Eyebrows (rough). Twelve identical faces in a grid; two have eyebrows and are already two people.
module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "Only the Eyebrows", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.part, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    const faint = { c: k.TRACE, dash: "12 9" };
    const R = 64;

    // one face: a solid head with thickness, eyes and a small mouth; brows only when asked
    const face = (x, y, brows) => {
      let o = S(k.circ(x, y, R), WT.bold);
      o += k.dot(x - 20, y - 4, 4.5, k.INK) + k.dot(x + 20, y - 4, 4.5, k.INK);
      o += L([[x - 14, y + 24], [x, y + 30], [x + 14, y + 24]], WT.small);
      if (brows === "worried") o += L([[x - 36, y - 22], [x - 26, y - 34], [x - 10, y - 26]], WT.edge) + L([[x + 36, y - 22], [x + 26, y - 34], [x + 10, y - 26]], WT.edge);
      if (brows === "bushy") o += S([[x - 40, y - 20], [x - 24, y - 36], [x - 6, y - 26], [x - 10, y - 16]], WT.part) + S([[x + 40, y - 20], [x + 24, y - 36], [x + 6, y - 26], [x + 10, y - 16]], WT.part);
      if (!brows) o += L([[x - 38, y - 34], [x - 12, y - 34]], WT.fine, faint) + L([[x + 12, y - 34], [x + 38, y - 34]], WT.fine, faint);
      return o;
    };

    // four columns, three rows; the first two faces are done
    const xs = [185, 335, 515, 665], ys = [380, 640, 900];
    const cells = [[0, 0, "worried"], [1, 0, "bushy"]];
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      if (r === 0 && c < 2) continue;
      cells.push([c, r, null]);
    }
    // draw the done two, then the blank ones
    for (const [c, r, b] of cells) s += face(xs[c], ys[r], b);
    return s;
  }
};
