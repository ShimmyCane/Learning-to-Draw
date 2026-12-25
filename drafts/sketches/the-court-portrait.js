// Rough sketch: The Court Portrait. A big face and two hands above a huge empty robe; a brocade sample in the corner.
module.exports = {
  rc: { cat: "K", type: 92, level: 2, title: "The Court Portrait", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT } = k;
    let s = "";
    const S = (p, w = WT.edge, o = {}) => k.solid(p, Object.assign({ w }, o));
    const L = (p, w = WT.part, o = {}) => k.line(p, Object.assign({ w }, o));
    // the robe: a huge trapezoid, mostly empty, drawn first so the face and hands sit over it
    s += S([[170, 1010], [230, 560], [330, 470], [560, 470], [660, 560], [730, 1010]], WT.edge);
    // a few folds, long and loose, none of them in the middle
    s += L([[300, 620], [280, 840], [268, 990]]) + L([[600, 620], [622, 840], [640, 990]]) + L([[360, 700], [445, 720], [530, 700]], WT.small);
    // a tall collar and a head, large and simple
    s += S([[330, 470], [360, 420], [445, 402], [530, 420], [560, 470]], WT.part);
    s += S(k.circ(445, 320, 118, 48), WT.edge);
    // hair: a heavy closed cap at the top
    s += S([[330, 282], [355, 212], [445, 200], [540, 214], [560, 282], [530, 242], [445, 232], [360, 242]], WT.part);
    // face: two eyes, a nose, a mouth, big and easy
    s += k.dot(405, 320, 9, k.INK) + k.dot(485, 320, 9, k.INK);
    s += L([[445, 318], [436, 352], [452, 356]], WT.small);
    s += L([[416, 382], [445, 390], [474, 382]], WT.part);
    // two hands, closed shapes, resting at the sides of the robe
    s += S([[240, 580], [270, 548], [330, 560], [338, 606], [300, 626], [254, 618]], WT.edge);
    s += S([[560, 572], [606, 560], [646, 580], [648, 616], [610, 626], [566, 614]], WT.edge);
    // the brocade sample, in the corner, a little square of repeating motifs; one motif is turned
    const bx = 98, by = 830, bw = 150, bh = 150;
    s += S([[bx, by], [bx + bw, by], [bx + bw, by + bh], [bx, by + bh]], WT.part, { soft: false });
    for (let r = 0; r < 2; r++) for (let c = 0; c < 2; c++) {
      const cx = bx + 37 + c * 75, cy = by + 37 + r * 75, turn = (r + c) % 2 ? 0 : 45;
      const q = [[0, -26], [18, 0], [0, 26], [-18, 0]].map(([x, y]) => { const a = turn * Math.PI / 180; return [cx + x * Math.cos(a) - y * Math.sin(a), cy + x * Math.sin(a) + y * Math.cos(a)]; });
      s += S(q, WT.small, { soft: false }) + k.dot(cx, cy, 3, k.INK);
    }
    return s;
  }
};
