module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "Gloves for an Octopus", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const W = k.WT; let s = "";
    const ends = [[150,300],[700,300],[125,540],[725,540],[150,785],[700,785],[315,900],[535,900]];
    const hx = 425, hy = 450;
    const vec = (x,y) => { const d = Math.hypot(x-hx, y-hy); return [(x-hx)/d, (y-hy)/d]; };
    ends.forEach(([x,y], i) => {
      const [ux,uy] = vec(x,y), side = i % 2 ? -1 : 1;
      const b = [x-ux*55, y-uy*55];
      const m = [(hx+b[0])/2 - uy*34*side, (hy+40+b[1])/2 + ux*34*side];
      s += k.solid(k.ribbon([[hx+ux*60, hy+40+uy*30], m, b], [34,25,19]), { w: W.edge });
    });
    ends.forEach(([x,y], i) => {
      const [ux,uy] = vec(x,y), t = i % 2 ? 1 : -1;
      const p = (a,c) => [x + ux*a - uy*c*t, y + uy*a + ux*c*t];
      const poly = a => a.map(q => p(q[0], q[1]));
      // thumb, mitten, cuff
      s += k.solid(k.ribbon(poly([[-20,28],[0,56],[24,64]]), [18,17,15]), { w: W.edge });
      s += k.solid(poly([[-35,-40],[20,-48],[55,-34],[70,0],[55,34],[20,46],[-35,40]]), { w: W.edge });
      s += k.solid(poly([[-62,-42],[-35,-46],[-35,46],[-62,42]]), { w: W.bold, soft: false });
      if (i === 0) [-5,22,46].forEach(a => { s += k.line(poly([[a-6,-44],[a+9,-22],[a+13,0],[a+9,22],[a-6,42]]), { w: W.part }); });
    });
    s += k.solid([[hx-105,hy+60],[hx-115,hy-60],[hx-65,hy-145],[hx,hy-165],[hx+65,hy-145],[hx+115,hy-60],[hx+105,hy+60],[hx,hy+85]], { w: W.edge, close: true });
    [-42,42].forEach(d => { s += k.solid(k.circ(hx+d, hy-20, 28), { w: W.bold }); s += k.dot(hx+d, hy-14, 10, k.INK); });
    s += k.line([[hx-32,hy+34],[hx,hy+52],[hx+32,hy+34]], { w: W.bold });
    return s;
  }
};
