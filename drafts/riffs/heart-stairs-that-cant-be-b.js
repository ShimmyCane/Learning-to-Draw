module.exports = {
  rc: { cat: "K", type: 91, level: 2, title: "Round and Round, Always Up", how: "", inspired: "Felix Gear Wars" },
  draw(k) {
    const { WT, INK, PREV } = k;
    const S = (p, w = "edge", o = {}) => k.solid(p, Object.assign({ w: WT[w] }, o)), L = (p, w = "part", o = {}) => k.line(p, Object.assign({ w: WT[w] }, o));
    const C = (x, y, r, w = "bold") => S(k.circ(x, y, r), w), E = (x, y, rx, ry, w = "bold") => S(k.earc(x, y, rx, ry, 0, 360, 40), w), H = { soft: false };
    const R = (x, y, w, h, wt = "bold") => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], wt, H);
    const D = p => k.line(p, { w: WT.small, c: PREV, dash: "8 9" }), dot = (x, y, r = 4) => k.dot(x, y, r, INK);
    let s = "";
const step=(x,y,w,h,d,dx) => S([[x,y],[x+w,y],[x+w+d*dx,y-d*0.6],[x+d*dx,y-d*0.6]],"part",H) + S([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],"part",H) + S([[x+w,y],[x+w+d*dx,y-d*0.6],[x+w+d*dx,y-d*0.6+h],[x+w,y+h]],"part",H);
    const walker=(x,y) => E(x,y-52,20,28,"bold") + C(x,y-95,17,"bold") + dot(x+6,y-97,3) + S(k.earc(x,y-102,20,18,180,360),"bold") + R(x-14,y-28,10,28,"part") + R(x+5,y-28,10,28,"part");

    const A=[120,600], B=[425,420], Cc=[730,600], Dd=[425,790];
    const flight=(p,q,n)=>{ let o=[]; for (let i=0;i<n;i++) o.push([p[0]+(q[0]-p[0])*i/n, p[1]+(q[1]-p[1])*i/n - i*9]); return o; };
    const all=[...flight(A,B,6),...flight(B,Cc,6),...flight(Cc,Dd,6),...flight(Dd,A,6)].sort((a,b)=>a[1]-b[1]);
    for (const [x,y] of all) s += S([[x-40,y],[x,y-24],[x+40,y],[x,y+24]],"part",H) + S([[x-40,y],[x,y+24],[x,y+74],[x-40,y+50]],"part",H) + S([[x+40,y],[x,y+24],[x,y+74],[x+40,y+50]],"part",H);
    s += walker(272,465);
    return s;
  }
};
