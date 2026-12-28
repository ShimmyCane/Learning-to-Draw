module.exports = {
  rc: { cat: "K", type: 93, level: 2, title: "Mix-up Zoo", how: "", inspired: "Felix Dice Game" },
  draw(k) {
    const { WT, INK, PREV } = k, H = { soft: false };
    const S = (p, w = "edge", o = {}) => k.solid(p, Object.assign({ w: WT[w] }, o)), L = (p, w = "part", o = {}) => k.line(p, Object.assign({ w: WT[w] }, o));
    const Q = p => S(p, "bold", H), C = (x, y, r, w = "bold") => S(k.circ(x, y, r), w), E = (x, y, rx, ry, w = "bold") => S(k.earc(x, y, rx, ry, 0, 360, 40), w);
    const R = (x, y, w, h, wt = "bold") => S([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], wt, H);
    const D = p => k.line(p, { w: WT.small, c: PREV, dash: "8 9" }), DT = p => k.dotted(p, 18, 2.4), dot = (x, y, r = 4) => k.dot(x, y, r, INK);
    const T = (x, y, t, z = 22) => k.text(x, y, t, { size: z, anchor: "middle", font: "gear" });
    const star = (x, y, r = 16, w = "part") => S(k.starPts(x, y, r, r * 0.45), w, H);
    const gear = (x, y, r, n = 12) => S(k.gearPts(x, y, r, n), "bold", H) + C(x, y, r * 0.3, "part");
    const cloud = (cx, cy, rx, ry, n = 11, w = "edge") => { const p = []; for (let i = 0; i < n; i++) for (let j = 0; j < 8; j++) { const a = (i + j / 8) / n * 6.283, q = 0.9 + 0.2 * Math.sqrt(Math.sin(j / 8 * 3.1416)); p.push([cx + rx * q * Math.cos(a), cy + ry * q * Math.sin(a)]); } return S(p, w, H); };
    const PIP = [[], [[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];
    const die = (x, y, s, n) => { const h = s / 2, r = s * 0.16; let o = S([[x - h + r, y - h], [x + h - r, y - h], [x + h, y - h + r], [x + h, y + h - r], [x + h - r, y + h], [x - h + r, y + h], [x - h, y + h - r], [x - h, y - h + r]], "bold", H); for (const [i, j] of PIP[n]) o += dot(x + i * s * 0.26, y + j * s * 0.26, s * 0.075); return o; };
    const eyes = (x, y, q, g = 22) => C(x - g * q, y, 9 * q, "part") + C(x + g * q, y, 9 * q, "part") + dot(x - g * q + 2, y, 4 * q) + dot(x + g * q + 2, y, 4 * q);
    const penguin = (x, y, q) => E(x, y - 70 * q, 48 * q, 72 * q, "edge") + E(x, y - 55 * q, 30 * q, 48 * q, "part") + eyes(x, y - 108 * q, q, 16) + Q([[x - 10 * q, y - 92 * q], [x + 10 * q, y - 92 * q], [x, y - 76 * q]]) + E(x - 22 * q, y, 22 * q, 9 * q) + E(x + 22 * q, y, 22 * q, 9 * q);
    const fox = (x, y, q) => S([[x - 62 * q, y - 30 * q], [x - 58 * q, y - 92 * q], [x - 22 * q, y - 62 * q], [x + 22 * q, y - 62 * q], [x + 58 * q, y - 92 * q], [x + 62 * q, y - 30 * q], [x, y + 36 * q]], "edge", H) + eyes(x, y - 26 * q, q) + dot(x, y + 24 * q, 9 * q);
    const lion = (x, y, q) => cloud(x, y, 66 * q, 66 * q, 12) + C(x, y + 4 * q, 46 * q, "bold") + eyes(x, y - 8 * q, q, 17) + Q([[x - 9 * q, y + 10 * q], [x + 9 * q, y + 10 * q], [x, y + 21 * q]]) + L([[x - 16 * q, y + 30 * q], [x, y + 22 * q], [x + 16 * q, y + 30 * q]], "part");
    const fish = (x, y, q) => S([[x + 40 * q, y], [x + 72 * q, y - 26 * q], [x + 66 * q, y], [x + 72 * q, y + 26 * q]], "bold", H) + E(x, y, 46 * q, 24 * q) + dot(x - 24 * q, y - 6 * q, 4 * q);
    const llama = (x, y, q) => { const P = p => p.map(([u, v]) => [x + u * q, y + v * q]); let o = ""; for (const u of [-50, -22, 14, 42]) o += S(P([[u, -50], [u + 14, -50], [u + 12, 0], [u + 2, 0]]), "bold", H); return o + E(x, y - 70 * q, 68 * q, 38 * q, "edge") + S(P([[30, -80], [36, -160], [44, -188], [52, -164], [60, -190], [68, -160], [96, -148], [94, -128], [64, -124], [64, -66]]), "edge") + dot(x + 66 * q, y - 148 * q, 4 * q); };
    const house = (x, y, q) => R(x - 34 * q, y - 46 * q, 68 * q, 46 * q) + Q([[x - 46 * q, y - 46 * q], [x, y - 86 * q], [x + 46 * q, y - 46 * q]]) + R(x - 9 * q, y - 26 * q, 18 * q, 26 * q, "part");
    const kid = (x, y, q) => C(x, y - 96 * q, 24 * q) + S([[x - 22 * q, y - 70 * q], [x + 22 * q, y - 70 * q], [x + 28 * q, y - 28 * q], [x - 28 * q, y - 28 * q]], "bold", H) + R(x - 22 * q, y - 28 * q, 15 * q, 28 * q) + R(x + 7 * q, y - 28 * q, 15 * q, 28 * q) + dot(x - 8 * q, y - 98 * q, 3 * q) + dot(x + 8 * q, y - 98 * q, 3 * q);
    const sea = (y, w = "part") => { const p = []; for (let x = 55; x <= 795; x += 37) p.push([x, y + ((x - 55) / 37 % 2 ? -9 : 9)]); return L(p, w); };
    const hill = (y, h, w = "edge") => L(k.smooth([[55, y], [230, y - h * 0.7], [430, y - h], [620, y - h * 0.6], [795, y]]), w);
    const sun = (x, y, r) => { let o = C(x, y, r, "edge"); for (let a = 0; a < 6.2; a += 0.524) o += L([[x + (r + 10) * Math.cos(a), y + (r + 10) * Math.sin(a)], [x + (r + 34) * Math.cos(a), y + (r + 34) * Math.sin(a)]], "part"); return o; };
    const moon = (x, y, r) => S(k.earc(x, y, r, r, 60, 300, 30).concat(k.earc(x + r * 0.55, y, r * 0.72, r * 0.87, 270, 90, 20)), "edge");
    const rows = (x, y, nx, ny, dx, dy, stag = 0) => { let o = ""; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) o += dot(x + i * dx + (j % 2) * stag, y + j * dy, 5); return o; };
    let s = "";
s+=R(75,230,700,260,"bold")+R(75,490,700,260,"bold")+R(75,750,700,240,"bold");s+=lion(200,365,1.1)+penguin(425,480,1.1)+fox(650,390,1.1);
s+=E(200,620,90,65)+L(k.smooth([[285,620],[320,580],[300,540]]),"edge")+C(300,530,14);s+=E(425,620,60,100)+S([[367,590],[320,680],[375,660]],"bold")+S([[483,590],[530,680],[475,660]],"bold");s+=E(640,620,90,55)+S(k.smooth([[715,600],[770,560],[750,650],[700,645]]),"bold");
for(const x of [155,225]) s+=R(x,775,26,150)+E(x+13,940,34,18);for(const x of [390,460]) s+=Q([[x,940],[x-40,975],[x,965],[x+10,980],[x+22,965],[x+50,975],[x+15,940]]);s+=D(k.earc(645,870,90,90,0,360,30));
    return s;
  }
};
