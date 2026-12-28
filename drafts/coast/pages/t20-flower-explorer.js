module.exports = function (c) {
  const { L, S, C, Ov, k, num, leaves, sprig, dash } = c;
  return {
    rc: { level: 2, title: "The Flower Explorer", how: "Make them bloom", inspired: "Elizabeth Blackwell", about: "Blackwell drew herbs from life in 1737. Fennel and dill flowers open like umbrellas." },
    draw() {
      const pot = (x) => S([[x - 78, 890], [x + 78, 890], [x + 72, 915], [x + 62, 915], [x + 48, 1010], [x - 48, 1010], [x - 62, 915], [x - 72, 915]], "edge") + L([[x - 62, 915], [x + 62, 915]], "part");
      // an umbrella of tiny flowers
      const umbel = (x, y, r, full) => { let o = ""; for (let i = 0; i < 7; i++) { const a = (200 + i * 23.3) * Math.PI / 180, u = x + r * Math.cos(a), v = y + r * 0.8 * Math.sin(a); o += L([[x, y], [(x + u) / 2 + 3, (y + v) / 2], [u, v]], "small"); if (full) for (const [p, q] of [[0, -8], [-8, -2], [8, -2], [-4, 6], [5, 6]]) o += C(u + p, v + q, 3.6, "fine"); } return o; };
      // three steps along the top
      let s = "";
      [[150, 1], [425, 2], [700, 3]].forEach(([x, n]) => { s += num(x - 80, 225, n) + L([[x, 350], [x, 300]], "bold"); });
      s += umbel(425, 300, 62, false) + umbel(700, 300, 62, true);
      // sage: soft wide leaves
      s += L([[150, 890], [145, 780], [160, 690], [150, 610]], "bold");
      for (const [x, y, a] of [[145, 830, 200], [148, 830, -20], [146, 760, 215], [152, 750, -35], [158, 690, 195], [160, 690, -15], [150, 620, 240], [152, 615, -60]]) { const t = a * Math.PI / 180, cx = x + 42 * Math.cos(t), cy = y + 42 * Math.sin(t); s += Ov(cx, cy, 40, 17, "part", a) + L([[x, y], [x + 70 * Math.cos(t), y + 70 * Math.sin(t)]], "fine"); }
      // fennel and dill: thread leaves, bare flower stalks
      for (const [x, h] of [[425, 560], [700, 640]]) { s += L([[x, 890], [x + 8, 760], [x - 4, h]], "bold") + L([[x + 6, 790], [x + 70, h + 120]], "part"); for (const [y, a] of [[850, -150], [830, -35], [790, -160], [760, -20], [720, -140]]) s += leaves(x, y, a, 70) + leaves(x + 45 * Math.cos(a * Math.PI / 180), y + 45 * Math.sin(a * Math.PI / 180), a - 30, 36); }
      s += umbel(421, 560, 70, true);
      s += pot(150) + pot(425) + pot(700);
      s += k.text(150, 985, "sage", { size: 24, anchor: "middle", font: "gear" }) + k.text(425, 985, "fennel", { size: 24, anchor: "middle", font: "gear" }) + k.text(700, 985, "dill", { size: 24, anchor: "middle", font: "gear" });
      return s;
    }
  };
};
