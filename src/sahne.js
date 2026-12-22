// BEN PARMAK — tek kare: elden kaçan parmak ve onu arayan dev el.
import { W, H, fill, stroke, ink, clipped, poly, ell, smooth, limb, tex, grain, render } from './cizim.js';
let seed = 11; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const R = (a, b) => a + (b - a) * rnd();
const rect = (x, y, w, h) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);
const INK = '#0b1d24', full = rect(0, 0, W, H);

function gokyuzu() {
  fill(full, { a: [0, 0], b: [0, 1180], c: ['#0c2b35', '#1d5558', '#6f9a7c', '#f0c26a'], s: [0, 0.42, 0.75, 1] });
  fill(ell(560, 560, 900), { a: [560, 560], r: [900, 900], c: ['#ffe9a8', '#ffe9a8'], al: [0.5, 0] });
  fill(ell(560, 560, 415), { a: [560, 560], r: [415, 415], c: ['#fff3c9', '#fbe3a0'], s: [0.5, 1] });
  for (const [x, y, r] of [[330, 720, 46], [420, 850, 28], [800, 660, 34], [735, 800, 58], [610, 880, 24]]) fill(ell(x, y, r, r * 0.92), '#eccb80', 0.6);
  // bulut şeritleri
  const bulut = (y, x0, x1, h, c, a) => { const p = [[x0, y]]; const n = 9; for (let i = 1; i < n; i++) p.push([x0 + (x1 - x0) * i / n, y - h * R(0.35, 1)]); p.push([x1, y]); for (let i = n - 1; i > 0; i--) p.push([x0 + (x1 - x0) * i / n, y + h * R(0.05, 0.25)]); fill(smooth(p), c, a); };
  bulut(300, -80, 420, 70, '#174650', 0.9); bulut(200, 640, 1200, 80, '#174650', 0.9); bulut(900, -60, 520, 46, '#f7dc97', 0.45); bulut(960, 560, 1200, 50, '#f7dc97', 0.45);
}

// Tek kaçışlı sokak: X yatay, Y dikey, z derinlik
const VX = 560, VY = 1130, GY = 800;
const P = (X, Y, z) => [VX + X / z, VY + Y / z];
const wall = (X, z0, z1, y0, y1) => poly([P(X, y0, z0), P(X, y0, z1), P(X, y1, z1), P(X, y1, z0)]);
const front = (x0, x1, z, y0, y1) => poly([P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)]);

function ufuk() {
  fill(ell(560, 1130, 420, 230), { a: [560, 1130], r: [420, 230], c: ['#ffd77e', '#ffd77e'], al: [0.85, 0] });
  // uzak siluet: evler ve kule
  fill('M380 1160V1062H425V1040L452 1020L480 1040V1072H512V1050H540V1160Z', '#5f8a78');
  fill('M640 1160V1058H672V1030H716V1070H760V1160Z', '#5f8a78');
  fill('M588 1160V1010H582V1000H588V978H582V970L605 922L628 970V978H622V1000H628V1010H622V1160Z', '#4a766c');
  for (const y of [986, 1030, 1066]) fill(rect(601, y, 8, 12), '#ffe08a');
}

function bina(s, z0, z1, top, c, dark, kat, sut, o = {}) {
  const X = s * 560;
  fill(wall(X, z0, z1, top, GY), { a: P(X, top, z0), b: P(X, GY, z0), c: [dark, c] });
  // sokağa bakan ön kenar aydınlığı ve saçak
  fill(wall(X - s * 26, z0 - 0.02, z1, top - 34, top), INK);
  fill(front(X, X - s * 26, z0, top - 34, top), '#17434a');
  const fh = (GY - 330 - top) / kat;
  for (let k = 0; k < kat; k++) for (let i = 0; i < sut; i++) {
    const f = (t) => 1 / (1 / z0 + (1 / z1 - 1 / z0) * t); // ekranda eşit aralık
    const a = f((i + 0.24) / sut), b = f((i + 0.76) / sut), y0 = top + fh * (k + 0.24), y1 = y0 + fh * 0.56;
    const lit = rnd() < 0.5;
    fill(wall(X, a - 0.02, b + 0.02, y0 - 12, y1 + 12), INK, 0.75);
    fill(wall(X, a, b, y0, y1), lit ? { a: P(X, y0, a), b: P(X, y1, a), c: ['#f39b3d', '#ffdf80'] } : { a: P(X, y0, a), b: P(X, y1, a), c: ['#12343c', '#2b6467'] });
    const m = (a + b) / 2; fill(wall(X, m - 0.012 * m, m + 0.012 * m, y0, y1), INK, 0.8); fill(wall(X, a, b, y0 + (y1 - y0) * 0.4, y0 + (y1 - y0) * 0.4 + 10), INK, 0.8);
    // perde aralığından bakan minik parmak
    if (o.bakan && k === o.bakan[0] && i === o.bakan[1]) {
      const [cx, cy] = P(X, y1, m), h = (P(X, y1, m)[1] - P(X, y0, m)[1]);
      fill(limb([[cx, cy], [cx, cy - h * 0.42]], [h * 0.13, h * 0.12]), '#17323a');
      for (const d of [-1, 1]) fill(ell(cx + d * h * 0.05, cy - h * 0.4, h * 0.032), '#fff3c9');
    }
    fill(wall(X - s * 14, a - 0.03, b + 0.03, y1 + 10, y1 + 26), '#0f2d35');
  }
  fill(wall(X, z0, z1, top, GY), { hatch: 1, a: P(X, top, z0), b: P(X, top + (GY - top) * 0.75, z0), c: [INK] }, 0.34);
}
function dukkan(s, z0, z1, tente, isim) {
  const X = s * 560;
  fill(wall(X, z0, z1, 470, GY), INK);
  fill(wall(X, z0 + 0.03, z1 - 0.03, 545, 740), { a: P(X, 545, z0), b: P(X, 740, z0), c: ['#ffe9a0', '#f2963c'] });
  for (const t of [0.33, 0.66]) { const m = z0 + (z1 - z0) * t; fill(wall(X, m - 0.008, m + 0.008, 545, 740), INK); }
  // tente: duvardan sokağa eğik
  const n = 7, xo = X - s * 100;
  for (let i = 0; i < n; i++) {
    const a = z0 + (z1 - z0) * i / n, b = z0 + (z1 - z0) * (i + 1) / n, c = i % 2 ? '#f4e2b5' : tente;
    fill(poly([P(X, 440, a), P(X, 440, b), P(xo, 535, b), P(xo, 535, a)]), c);
    const p = P(xo, 535, a), q = P(xo, 535, b), h = 34 / a;
    fill(`M${p}L${q}V${q[1] + h * 0.6}Q${(p[0] + q[0]) / 2} ${q[1] + h * 1.7} ${p[0]} ${p[1] + h * 0.6}Z`, c); fill(`M${p}L${q}V${q[1] + h * 0.6}Q${(p[0] + q[0]) / 2} ${q[1] + h * 1.7} ${p[0]} ${p[1] + h * 0.6}Z`, INK, 0.28);
  }
  tex(1024, 200, (g, w, h) => {
    g.fillStyle = '#0f2d35'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffd36b'; g.lineWidth = 10; g.strokeRect(16, 16, w - 32, h - 32);
    g.fillStyle = '#ffe9a8'; g.font = '132px Lilita'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(isim, w / 2, h / 2 + 8, w - 90);
  }, (u, v) => { const i0 = 1 / z0, i1 = 1 / z1, t = s > 0 ? 1 - u : u; const z = z0 + (z1 - z0) * t; return P(X - s * 8, 335 + v * 100, z); }, 20);
}

function sokak() {
  const X = 560;
  fill(poly([P(-X, GY, 1), P(X, GY, 1), P(X, GY, 7), P(-X, GY, 7)]), { a: [0, 1240], b: [0, 1920], c: ['#d99d4e', '#4b6f66', '#1d434a', '#0f2b33'], s: [0, 0.22, 0.6, 1] });
  // arnavut kaldırımı
  for (let r = 0; r < 26; r++) {
    const i0 = 1 - r * 0.034, i1 = i0 - 0.034; if (i1 < 0.14) break; const z0 = 1 / i0, z1 = 1 / i1, n = 11;
    for (let c = 0; c < n; c++) {
      const w = 2 * X / n, x0 = -X + (c + (r % 2) * 0.5 - 0.25) * w, g = 7;
      const a = P(x0 + g, GY, z0 * 0.997), b = P(x0 + w - g, GY, z0 * 0.997), d = P(x0 + w - g, GY, z1 * 1.006), e = P(x0 + g, GY, z1 * 1.006), k = (a[1] - e[1]) * 0.3;
      fill(`M${a[0] + k} ${a[1]}L${b[0] - k} ${b[1]}Q${b} ${b[0]} ${b[1] - k}L${d[0]} ${d[1] + k}Q${d} ${d[0] - k} ${d[1]}L${e[0] + k} ${e[1]}Q${e} ${e[0]} ${e[1] + k}L${a[0]} ${a[1] - k}Q${a} ${a[0] + k} ${a[1]}Z`, rnd() < 0.5 ? '#8fb09a' : '#0b1d24', R(0.05, 0.2));
    }
  }
  // ıslak zemindeki ay ve lamba yansıması
  for (let i = 0; i < 44; i++) { const y = 1290 + i * 14 + R(-4, 4), k = (y - 1250) / 640; const w = R(30, 130) * (0.5 + k); fill(ell(565 + R(-70, 70) * (0.6 + k), y, w, 2.2 + 3 * k), '#ffe7a0', 0.42 * (1 - k * 0.55)); }
  for (let i = 0; i < 24; i++) { const y = 1580 + i * 13, k = i / 24; fill(ell(842 + R(-16, 16) + k * 40, y, R(20, 62), 3 + 2 * k), '#ffab4a', 0.6 * (1 - k)); }
  for (const s of [-1, 1]) { // kaldırım
    fill(poly([P(s * 560, GY - 25, 1), P(s * 440, GY - 25, 1), P(s * 440, GY - 25, 7), P(s * 560, GY - 25, 7)]), { a: [0, 1240], b: [0, 1900], c: ['#b98b4f', '#3c6562', '#1b3f47'] });
    fill(wall(s * 440, 1, 7, GY - 25, GY), INK, 0.8);
    for (let i = 0.95; i > 0.16; i -= 0.085) { const a = P(s * 560, GY - 25, 1 / i), b = P(s * 440, GY - 25, 1 / i); stroke(`M${a}L${b}`, INK, 3, 0.4); }
  }
}

function lamba() {
  const x = 836, y0 = 1568, y = 1080;
  fill(ell(x, y, 330), { a: [x, y], r: [330, 330], c: ['#ffc255', '#ff9d3a'], al: [0.55, 0] }, 1, 'add');
  fill(ell(x + 6, y0, 150, 26), { a: [x, y0], r: [150, 26], c: ['#ffc766'], al: [0.75, 0], s: [0, 1] });
  fill(`M${x - 8} ${y + 50}H${x + 8}L${x + 11} ${y0 - 50}H${x - 11}Z`, INK); fill(smooth([[x - 26, y0], [x - 18, y0 - 34], [x - 11, y0 - 74], [x + 11, y0 - 74], [x + 18, y0 - 34], [x + 26, y0]]), INK);
  fill(rect(x - 17, y0 - 180, 34, 13), INK); fill(rect(x - 24, y + 88, 48, 9), INK);
  fill(`M${x - 34} ${y - 42}H${x + 34}L${x + 22} ${y + 48}H${x - 22}Z`, { a: [x, y - 40], b: [x, y + 48], c: ['#fff8d8', '#ffcf5e'] });
  stroke(`M${x - 34} ${y - 42}H${x + 34}L${x + 22} ${y + 48}H${x - 22}Z`, INK, 7); stroke(`M${x} ${y - 42}V${y + 48}`, INK, 4);
  fill(`M${x - 46} ${y - 40}Q${x - 14} ${y - 60} ${x - 10} ${y - 82}H${x + 10}Q${x + 14} ${y - 60} ${x + 46} ${y - 40}Z`, INK); fill(ell(x, y - 88, 8), INK);
}

// ---- dev el ----
function tirnak(cx, cy, ang, w, h, c, line, lw) { // uç +y yönünde
  const T = (x, y) => [cx + x * Math.cos(ang) - y * Math.sin(ang), cy + x * Math.sin(ang) + y * Math.cos(ang)];
  const d = smooth([[-w * 0.72, -h * 0.72], [0, -h], [w * 0.72, -h * 0.72], [w, 0], [w * 0.86, h * 0.72], [0, h], [-w * 0.86, h * 0.72], [-w, 0]].map((p) => T(...p)));
  fill(d, c[0]);
  clipped(d, () => { const l = T(0, -h * 1.02); fill(ell(l[0], l[1], w * 0.72, h * 0.5), c[1]); fill(limb([T(w * 0.55, -h * 0.35), T(w * 0.55, h * 0.4)], [w * 0.12, w * 0.12], true), '#ffffff', 0.5); });
  stroke(d, line, lw);
}
function dev() {
  const L = '#2a1c22', skin = { a: [0, 60], b: [0, 900], c: ['#6d4440', '#a7664d', '#d98d5f'], s: [0, 0.5, 1] };
  const parmak = (c, r, na, nw, nh) => {
    const d = limb(c, r); fill(d, skin);
    clipped(d, () => {
      const q = c.map((p, i) => [p[0] - r[i] * 0.95, p[1]]); fill(limb(q, r.map((x) => x * 0.72)), '#3f2a33', 0.5);
      fill(d, { hatch: 1, a: [c[0][0] - 60, 300], b: [c[0][0] + 70, 760], c: [L] }, 0.55);
      fill(limb(c.map((p, i) => [p[0] + r[i] * 0.97, p[1]]), r.map((x) => x * 0.15)), '#ffd98f', 0.9);
    });
    stroke(d, L, 9);
    // boğum kırışıkları
    for (const i of [1, 2]) { const [x, y] = c[i], w = r[i] * 0.52; for (const k of [-12, 2, 15]) ink(`M${x - w} ${y + k}Q${x} ${y + k + 11} ${x + w} ${y + k - 1}`, L, 6, 0.85); }
    const t = c.at(-1); tirnak(t[0] + na * -8, t[1] + 6, na, nw, nh, ['#e9b18a', '#f6d2ae'], L, 6);
  };
  // kol
  fill(poly([[300, -10], [830, -10], [800, 100], [330, 100]]), '#13262e');
  parmak([[300, 330], [222, 520], [206, 650], [226, 752]], [60, 50, 46, 37], -0.15, 21, 28);
  parmak([[405, 370], [338, 590], [326, 752], [352, 876]], [66, 57, 52, 42], -0.16, 25, 34);
  // başparmak
  parmak([[765, 250], [868, 420], [878, 590], [812, 716]], [84, 66, 62, 50], 0.42, 30, 40);
  // el sırtı
  const el = smooth([[352, 70], [560, 60], [775, 70], [822, 190], [806, 320], [735, 400], [660, 462], [560, 480], [440, 462], [330, 420], [246, 368], [268, 240], [322, 150]]);
  fill(el, skin);
  parmak([[520, 400], [472, 640], [466, 812], [486, 934]], [70, 62, 55, 45], -0.13, 27, 37);
  clipped(el, () => {
    fill(ell(250, 260, 190, 330), '#3f2a33', 0.45); fill(el, { hatch: 1, a: [360, 60], b: [600, 470], c: [L] }, 0.6);
  });
  // yalnız dış kontur: parmak köklerini kapatmadan
  ink('M330 95Q262 230 244 372', L, 11); ink('M786 92Q812 130 842 226', L, 11);
  ink('M568 474Q640 474 736 400Q776 366 800 300', L, 11);
  for (const [a, b] of [['M400 150Q345 260 318 372', 0], ['M490 140Q445 270 424 392', 0], ['M565 140Q535 270 522 400', 0], ['M650 150Q640 260 640 372', 0]]) ink(a, L, 9, 0.6);
  for (const [x, y] of [[312, 380], [418, 402], [524, 414]]) ink(`M${x - 34} ${y + 6}Q${x} ${y - 22} ${x + 34} ${y + 4}`, L, 8, 0.85);
  // BOŞLUK: eksik parmağın yerinde sargı
  const b = smooth([[586, 440], [592, 398], [645, 378], [702, 392], [712, 436], [704, 492], [652, 516], [598, 496]]);
  fill(b, { a: [590, 400], b: [710, 500], c: ['#cfc3a4', '#fff4d6'] });
  clipped(b, () => { for (const y of [408, 442, 476]) ink(`M578 ${y + 14}Q650 ${y + 34} 722 ${y - 10}`, '#9c8a72', 7); fill(ell(588, 470, 34, 90), '#5c4a4c', 0.35); });
  stroke(b, L, 9); fill(poly([[632, 420], [672, 420], [672, 460], [632, 460]]), '#e6d5ac', 0);
  ink('M636 430L668 462', '#c8412f', 11); ink('M668 430L636 462', '#c8412f', 11);
  ink('M704 404Q742 392 752 420', L, 14); ink('M704 404Q742 392 752 420', '#fff4d6', 7);
  // manşet + kol düğmesi
  const m = 'M312 42Q560 84 812 42L806 124Q560 168 322 124Z';
  fill(m, { a: [312, 0], b: [812, 0], c: ['#8fa79c', '#f7ecc9'] }); stroke(m, L, 9);
  fill('M286 -10H842L828 58Q560 102 300 58Z', '#15303a'); stroke('M300 58Q560 102 828 58', L, 9);
  for (let x = 330; x < 830; x += 44) ink(`M${x} -8L${x + (x - 560) * -0.04} 74`, '#2a5560', 5);
  fill(ell(748, 100, 19), '#f0b23c'); stroke(ell(748, 100, 19), L, 6); fill(ell(742, 94, 5), '#fff6d5');
}

// ---- kahraman: Parmak ----
function kahraman() {
  const L = '#2b1716', S = '#f6b58b', K = '#8f3f3c';
  const uzuv = (c, r, renk, lw = 9) => { const d = limb(c, r, true); fill(d, renk); stroke(d, L, lw); return d; };
  // zemin gölgesi
  fill(smooth([[640, 1762], [560, 1790], [400, 1822], [230, 1850], [250, 1812], [420, 1770], [560, 1748]]), INK, 0.6);
  // arka bacak (geride, havada)
  uzuv([[640, 1590], [698, 1648], [742, 1628]], [25, 22, 19], '#c97f62');
  const bot = (d, taban) => { fill(d, '#1f6f6b'); clipped(d, () => fill(taban, '#f2e3bb')); stroke(d, L, 9); };
  bot('M722 1600Q752 1590 772 1612L806 1668Q826 1700 798 1712Q776 1720 760 1696L716 1642Q706 1616 722 1600Z', 'M826 1650L840 1720L780 1730L752 1694Q790 1704 796 1640Z');
  // arka kol (savrulan)
  uzuv([[680, 1424], [752, 1462], [796, 1408]], [21, 19, 17], '#d98d6b');
  const yumruk = (x, y, a, c) => {
    const T = (u, v) => [x + u * Math.cos(a) - v * Math.sin(a), y + u * Math.sin(a) + v * Math.cos(a)];
    const d = smooth([[-28, 24], [-36, -4], [-26, -32], [0, -40], [27, -31], [35, -2], [26, 25], [0, 32]].map((p) => T(...p))); fill(d, c); stroke(d, L, 9);
    for (const k of [-11, 8]) ink(`M${T(k, -37)}L${T(k - 1, -14)}`, L, 6);
    const t = limb([T(-26, 8), T(-4, 2), T(12, 2)], [11, 11, 10], true); fill(t, c); stroke(t, L, 7);
  };
  yumruk(808, 1378, 0.25, S);
  // ön bacak
  uzuv([[548, 1590], [518, 1668], [536, 1736]], [27, 24, 21], S);
  bot('M504 1702Q536 1690 566 1704L570 1744Q580 1790 548 1796H452Q424 1794 432 1766Q440 1744 486 1742Z', 'M400 1774H600V1810H400Z');
  // atkı kuyruğu (gövdenin arkasında, rüzgârda)
  const kuy = 'M660 1360Q740 1300 812 1330Q872 1352 938 1290L968 1352Q900 1420 818 1398Q748 1380 690 1420Z';
  fill(kuy, '#d23c2c'); clipped(kuy, () => { fill('M650 1420Q740 1350 818 1372Q900 1392 980 1330V1440H650Z', '#8e2026'); fill('M876 1300L908 1420L934 1410L900 1290Z', '#f7dfae'); }); stroke(kuy, L, 9);

  // gövde
  const c = [[592, 1610], [588, 1480], [594, 1330], [590, 1190], [578, 1078]], r = [104, 116, 118, 122, 108];
  const g = limb(c, r, true); fill(g, { a: [470, 0], b: [710, 0], c: ['#ea9d78', S, '#ffcda0'] });
  clipped(g, () => {
    fill('M440 940H540Q492 1010 506 1130Q520 1240 500 1330Q520 1460 512 1560Q530 1680 600 1740H440Z', '#c2665a', 0.62);
    fill(g, { hatch: 1, a: [478, 1300], b: [600, 1330], c: [K] }, 0.6);
    fill(limb([[704, 1600], [708, 1470], [716, 1330], [716, 1190], [690, 1060], [610, 974]], [9, 11, 12, 15, 13, 6]), '#fff0c4', 0.95);
    // boğum çizgileri
    for (const [y, w] of [[1470, 60], [1486, 78], [1502, 54]]) ink(`M${590 - w} ${y}Q590 ${y + 16} ${590 + w} ${y - 2}`, K, 6, 0.8);
  });
  stroke(g, L, 11);
  // tırnak = saç/kasket
  const n = 'M498 1112Q490 1000 520 976Q574 942 636 974Q670 996 666 1108Q660 1140 582 1142Q504 1140 498 1112Z';
  fill(n, { a: [498, 0], b: [668, 0], c: ['#eda99c', '#ffdccb'] });
  clipped(n, () => { fill('M480 940H690V990Q582 962 480 996Z', '#fff7e6'); fill(ell(582, 1146, 56, 36), '#fff0e2'); fill(limb([[634, 1012], [642, 1050], [640, 1090]], [8, 9, 6], true), '#ffffff', 0.9); fill('M480 990Q520 1040 510 1150H480Z', '#c2665a', 0.35); });
  stroke(n, L, 8); ink('M488 1132Q582 1180 676 1128', K, 8, 0.75);

  // yüz: gözler yukarıdaki ele kaçıyor
  const goz = (x, y, rx, ry) => {
    const d = ell(x, y, rx, ry); fill(d, '#fffdf2');
    clipped(d, () => { fill(ell(x - 4, y - ry - 6, rx * 1.2, 22), '#d9a88f', 0.6); fill(ell(x - 6, y - 14, 19, 22), '#1d5a56'); fill(ell(x - 6, y - 16, 11, 13), '#0b1417'); fill(ell(x - 1, y - 24, 6), '#ffffff'); fill(ell(x - 12, y - 5, 3.5), '#ffffff'); });
    stroke(d, L, 8);
  };
  goz(536, 1230, 41, 49); goz(638, 1228, 44, 52);
  const kas = (d) => { fill(d, '#4a2320'); stroke(d, L, 5); };
  kas('M484 1178Q500 1148 552 1148Q556 1160 548 1168Q512 1168 492 1190Z'); kas('M690 1172Q672 1142 620 1146Q614 1158 624 1166Q660 1164 682 1184Z');
  const agiz = 'M536 1312Q590 1290 644 1308Q654 1352 624 1364Q584 1374 552 1362Q526 1346 536 1312Z';
  fill(agiz, '#5a1420'); clipped(agiz, () => { fill('M520 1280H660V1322Q590 1312 520 1328Z', '#fff9e8'); fill(ell(594, 1370, 34, 19), '#e0574e'); for (const x of [562, 590, 618]) ink(`M${x} 1296V1324`, '#a88f86', 4); }); stroke(agiz, L, 8);
  ink('M580 1268Q592 1278 604 1267', K, 8);
  for (const x of [498, 676]) fill(ell(x, 1296, 20, 12), '#ee6f5e', 0.5);

  // atkı
  const at = 'M466 1384Q590 1432 712 1376Q734 1396 720 1432Q590 1486 470 1440Q450 1408 466 1384Z';
  fill(at, '#e24a33'); clipped(at, () => { fill('M440 1424Q590 1466 740 1410V1500H440Z', '#a32828'); for (const x of [500, 566, 634, 690]) ink(`M${x} 1392Q${x + 12} 1420 ${x - 4} 1460`, '#7d1a20', 6, 0.8); }); stroke(at, L, 9);

  // yüzük = kemer
  const y = 'M476 1534Q590 1578 700 1530L704 1572Q592 1622 480 1576Z';
  fill(y, { a: [476, 0], b: [704, 0], c: ['#a86418', '#f2b133', '#fff0a4', '#e0962a'], s: [0, 0.4, 0.72, 1] }); ink('M484 1548Q590 1588 696 1544', '#fff6c8', 5); stroke(y, L, 9);
  const tas = 'M560 1546L590 1528L624 1544L630 1578L596 1608L562 1582Z';
  fill(tas, '#d92b45'); fill('M560 1546L590 1528L624 1544L594 1560Z', '#ff8b8f'); fill('M594 1560L624 1544L630 1578L596 1608Z', '#a3142f'); stroke(tas, L, 8);
  fill('M660 1500L666 1522L688 1528L666 1534L660 1556L654 1534L632 1528L654 1522Z', '#fffbe0');

  // ön kol (öne savrulan)
  uzuv([[492, 1470], [414, 1520], [366, 1462]], [23, 21, 19], S); yumruk(352, 1428, -0.3, S);
  // ter damlaları
  for (const [x, yy, a, k] of [[446, 1168, -40, 1], [420, 1236, -65, 0.8], [752, 1150, 40, 1], [772, 1222, 65, 0.75]]) {
    const q = a * Math.PI / 180, T = (u, v) => [x + k * (u * Math.cos(q) - v * Math.sin(q)), yy + k * (u * Math.sin(q) + v * Math.cos(q))].map((n) => n.toFixed(1));
    const d = `M${T(0, -28)}C${T(6, -8)} ${T(14, 0)} ${T(12, 10)}C${T(9, 24)} ${T(-9, 24)} ${T(-12, 10)}C${T(-14, 0)} ${T(-6, -8)} ${T(0, -28)}Z`; fill(d, '#dff6ee'); stroke(d, L, 6);
  }
  // botun altındaki su sıçraması
  for (const [a, b] of [['M430 1806Q392 1792 372 1752Q408 1770 446 1796Z'], ['M462 1812Q420 1826 380 1816Q420 1806 462 1804Z'], ['M566 1802Q606 1790 624 1754Q596 1766 552 1792Z']]) fill(a, '#e4f3dc', 0.9);
  for (const [x, yy, s] of [[356, 1738, 7], [388, 1722, 5], [636, 1736, 7], [612, 1722, 4], [348, 1786, 5]]) fill(ell(x, yy, s), '#e4f3dc', 0.95);
}

function ilan(cx, cy, w, ang, bend) { // KAYIP ilanı
  const h = w * 1.36, map = (u, v) => { const x = (u - 0.5) * w, y = (v - 0.5) * h + Math.sin(u * Math.PI * 1.3 + 0.4) * bend * (0.4 + v); return [cx + x * Math.cos(ang) - y * Math.sin(ang), cy + x * Math.sin(ang) + y * Math.cos(ang)]; };
  const kenar = []; for (let i = 0; i <= 20; i++) kenar.push(map(i / 20, 0)); for (let i = 0; i <= 20; i++) kenar.push(map(1 - i / 20, 1));
  fill(poly(kenar.map(([x, y]) => [x - 14, y + 16])), INK, 0.4);
  tex(512, 696, (g, W1, H1) => {
    const k = g.createLinearGradient(0, 0, W1, 0); k.addColorStop(0, '#cdbd8f'); k.addColorStop(0.5, '#fbeec4'); k.addColorStop(1, '#e2cf9b'); g.fillStyle = k; g.fillRect(0, 0, W1, H1);
    g.textAlign = 'center'; g.fillStyle = '#c23224'; g.font = '158px Lilita'; g.fillText('KAYIP', 256, 158, 440);
    g.fillStyle = '#1d4a50'; g.fillRect(96, 196, 320, 324); g.save(); g.beginPath(); g.rect(96, 196, 320, 324); g.clip();
    g.lineWidth = 9; g.strokeStyle = '#2b1716'; g.fillStyle = '#f6b58b'; g.beginPath(); g.roundRect(182, 226, 148, 420, 74); g.fill(); g.stroke();
    g.fillStyle = '#ffdccb'; g.beginPath(); g.roundRect(208, 240, 96, 90, 36); g.fill(); g.stroke();
    for (const x of [230, 284]) { g.fillStyle = '#fff'; g.beginPath(); g.ellipse(x, 384, 23, 27, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#0b1417'; g.beginPath(); g.arc(x, 386, 9, 0, 7); g.fill(); }
    g.beginPath(); g.moveTo(236, 440); g.quadraticCurveTo(258, 456, 280, 438); g.stroke(); g.restore();
    g.strokeRect(96, 196, 320, 324);
    g.fillStyle = '#2b1716'; g.font = '62px Lilita'; g.fillText('1 ADET PARMAK', 256, 602, 420); g.font = '46px Lilita'; g.fillStyle = '#c23224'; g.fillText('ÖDÜL VAR!', 256, 660);
  }, map, 20);
  stroke(poly(kenar), '#2b1716', 7);
}

function yagmur() {
  for (let i = 0; i < 150; i++) { const x = R(-60, 1150), y = R(-40, 1800), l = R(36, 120), k = R(0.12, 0.42); ink(`M${x} ${y}L${x - l * 0.2} ${y + l}`, '#f3f3d2', R(2, 4), k); }
  for (let i = 0; i < 26; i++) { const x = R(60, 1020), y = R(1560, 1900), s = R(8, 20); if (x > 400 && x < 700 && y < 1800) continue; stroke(ell(x, y, s, s * 0.3), '#e4f3dc', 2.5, 0.5); }
}

async function main() {
  await document.fonts.load('100px Lilita', 'KAYIPÖDÜLİğş');
  gokyuzu(); ufuk(); 
  bina(-1, 3.1, 4.6, -330, '#4f8071', '#2b5f60', 3, 2); bina(1, 3.0, 4.6, -250, '#5a8772', '#2f6260', 3, 2);
  bina(-1, 2.05, 3.1, -560, '#7a7a5a', '#23525a', 4, 2); bina(1, 1.95, 3.0, -640, '#a3714a', '#2b5257', 4, 2, { bakan: [2, 0] });
  bina(-1, 1.38, 2.05, -760, '#3f6e69', '#143c45', 4, 2, { bakan: [3, 1] }); bina(1, 1.32, 1.95, -560, '#35645f', '#133b44', 4, 2);
  bina(-1, 0.9, 1.38, -1010, '#6b5a4d', '#1a3942', 5, 2); bina(1, 0.88, 1.32, -940, '#7a5345', '#1c3841', 5, 2);
  sokak();
  dukkan(1, 1.32, 1.95, '#c8412f', 'YÜZÜKÇÜ'); dukkan(-1, 1.38, 2.05, '#1f6f6b', 'ELDİVENCİ');
  lamba(); dev();
  // elin arkasından sızan sis: figürü arka plandan ayırır
  fill(ell(590, 1230, 420, 330), { a: [590, 1230], r: [420, 330], c: ['#ffd98a', '#ffd98a'], al: [0.42, 0] });
  yagmur(); ilan(170, 1640, 218, -0.22, 14); ilan(948, 850, 96, 0.38, 9); kahraman();
  fill(full, { a: [560, 1050], r: [900, 1250], c: ['#06151b', '#06151b', '#06151b'], s: [0, 0.62, 1.1], al: [0, 0, 0.62] });
  grain(0.13); render(); document.title = 'hazir';
}
main();
