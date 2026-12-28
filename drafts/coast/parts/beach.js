/* Pelicans, driftwood, beach umbrella and football. */
module.exports = function (c) {
  const { L, S, C, Ov, at, rot, k, INK } = c;
  // standing pelican facing right; (x, y) is where the feet are
  const pelican = (x, y, s) => {
    const P = p => at(p, x, y, s);
    let o = L(P([[-20, -50], [-24, -6]]), "bold") + L(P([[20, -52], [22, -6]]), "bold");
    for (const u of [-24, 22]) o += S(P([[u - 10, 0], [u - 4, -9], [u + 6, -9], [u + 28, 0], [u + 12, -2], [u + 6, 1], [u - 2, -2]]), "part");
    o += S(P([[-150, -52], [-112, -96], [-64, -126], [-6, -136], [28, -150], [36, -180], [24, -215], [28, -248], [48, -268], [76, -270], [94, -254], [88, -234], [66, -226], [60, -212], [70, -180], [78, -140], [74, -100], [52, -66], [8, -46], [-50, -48], [-104, -52]]), "edge");
    o += S(P([[86, -258], [150, -232], [218, -190], [232, -172], [220, -168], [210, -178], [186, -160], [150, -154], [112, -168], [88, -200], [80, -232]]), "edge");
    o += L(P([[84, -240], [140, -218], [214, -180]]), "bold") + L(P([[100, -200], [130, -180], [170, -172]]), "fine");
    o += S(P([[-118, -80], [-80, -118], [-20, -126], [30, -110], [40, -88], [8, -76], [-50, -70], [-150, -52]]), "bold");
    for (const d of [0, 18, 36]) o += L(P([[-60 + d, -110 + d * 0.3], [-90 + d, -84 + d * 0.3], [-126 + d, -66 + d * 0.2]]), "fine");
    o += C(...P([[64, -252]])[0], 6 * s, "part") + k.dot(...P([[65, -252]])[0], 3 * s, INK);
    for (const d of [0, 1, 2]) o += L(P([[40 + d * 8, -268 - d], [34 + d * 8, -288 + d * 3]]), "small");
    return o;
  };
  // gliding pelican seen from the side
  const glider = (x, y, s) => S(at([[-70, 0], [-30, -10], [-44, -34], [-78, -52], [-28, -44], [8, -14], [34, -20], [50, -28], [62, -22], [104, -4], [62, -6], [44, 2], [16, 10], [-30, 10]], x, y, s), "bold") + C(x + 49 * s, y - 20 * s, 2.5 * s, "small") + L(at([[52, -16], [100, -5]], x, y, s), "small");
  const log = (x, y, len, h, a = 0) => {
    const R = p => rot(p, x, y, a);
    let o = S(R([[x, y - h / 2], [x + len * 0.3, y - h * 0.6], [x + len * 0.42, y - h * 1.2], [x + len * 0.48, y - h * 1.15], [x + len * 0.45, y - h * 0.55], [x + len * 0.75, y - h * 0.45], [x + len, y - h * 0.62], [x + len * 0.95, y - h * 0.1], [x + len * 1.02, y + h * 0.2], [x + len * 0.96, y + h * 0.5], [x + len * 0.6, y + h * 0.42], [x + len * 0.25, y + h * 0.55], [x, y + h * 0.4]]), "edge");
    o += S(R(k.earc(x, y - h * 0.05, h * 0.2, h * 0.46, 0, 360, 24).slice(0, -1)), "bold") + L(R(k.earc(x, y - h * 0.05, h * 0.08, h * 0.22, 0, 360, 14)), "fine");
    for (const [u, v, w] of [[0.1, -0.2, 0.35], [0.5, 0.05, 0.3], [0.2, 0.25, 0.3], [0.62, -0.2, 0.28]]) o += L(R([[x + len * u, y + h * v], [x + len * (u + w / 2), y + h * (v - 0.07)], [x + len * (u + w), y + h * (v + 0.02)]]), "fine");
    return o + Ov(...R([[x + len * 0.55, y - h * 0.15]])[0], h * 0.14, h * 0.09, "small", a);
  };
  const umbrella = (x, y, r, a = 0) => {
    const R = p => rot(p, x, y, a), top = [x, y - r * 1.5];
    let o = L(R([[x, y], [x, y - r]]), "bold");
    const rim = []; for (let i = 0; i <= 4; i++) { rim.push([x - r + i * r / 2, y - r * 0.9]); if (i < 4) rim.push([x - r * 0.75 + i * r / 2, y - r * 1.02]); }
    o += S(R([...rim, [x + r * 0.7, y - r * 1.35], top, [x - r * 0.7, y - r * 1.35]]), "bold");
    for (const u of [-0.5, 0, 0.5]) o += L(R([top, [x + u * r * 0.8, y - r * 1.25], [x + u * r, y - r * 0.9]]), "small");
    return o + C(...R([[x, y - r * 1.56]])[0], r * 0.06, "small");
  };
  const football = (x, y, s, a = 0) => S(at([[-50, 0], [-30, -20], [0, -27], [30, -20], [50, 0], [30, 20], [0, 27], [-30, 20]], x, y, s, a), "edge") + L(at([[-16, -8], [16, -8]], x, y, s, a), "part") + [-12, -4, 4, 12].map(u => L(at([[u, -15], [u, -1]], x, y, s, a), "part")).join("") + [-32, 32].map(u => L(at([[u, -19], [u * 1.12, 0], [u, 19]], x, y, s, a), "small")).join("");
  return { pelican, glider, log, umbrella, football };
};
