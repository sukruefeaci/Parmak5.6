// SIRA NUMARASI meme'i (7 sn, konuşmasız): sayı geri gider; üst yazı zaman dosyasından gelir
window.DONGU = 1;
import { F, L, T, S, ic, at, saydam, fon, arka, rect, rr, ell, limb, yazi } from './motor.js';
import { el } from './karakter.js';
import { memur, GT } from './karakter2.js';
import { saat } from './mekan.js';
import { Z, cl, yum, ara, mix, geri, yz, kam, karanlik, n0, hazirla2, baslat } from './ortak.js';
const P = {}, EL = '700 $px El', MONT = '800 $px Mont';
function ofis() { F(rect(-200, -200, 1500, 1000), { a: [540, 300], r: [1000, 1200], c: ['#d8e4c8', '#b4c8ac', '#7f9a88'] }); F(rect(-200, 800, 1500, 1200), { a: [0, 800], b: [0, 1500], c: ['#7fa890', '#4f7a6c'] }); F(rect(-200, 790, 1500, 18), '#3f6258');
  for (const x of [150, 720]) { S(rect(x, 640, 230, 700), { a: [x, 0], b: [x + 230, 0], c: ['#a8a49a', '#7a766e'] }, 7); for (let i = 0; i < 3; i++) { S(rr(x + 18, 660 + i * 170, 194, 150, 6), '#b8b4a8', 5); S(rr(x + 80, 700 + i * 170, 70, 22, 6), '#5a564e', 4); S(rect(x + 70, 740 + i * 170, 90, 34), '#f4ecd0', 3); } } saat(810, 610, 0.42, 72); }
const kagit = (x, y, r) => at(x, y, 1, r, () => { F(rect(-222, -150, 460, 330), '#0a0a14', 0.35); S(rect(-230, -165, 460, 330), '#fbf6e6', 7);
  yazi(0, -120, 440, 60, 'SIRA NUMARANIZ', 40, '#1f2438'); yazi(0, -20, 450, 170, '9847', 150, '#1f2438'); L('M-190 66H190', '#a8b4c4', 4); yazi(-46, 108, 340, 60, 'Önünüzde 9.844 kişi', 32, '#b0121c'); });
const tut = (y) => { S(limb([[950, y + 750], [915, y + 470], [826, y + 240]], [100, 92, 66]), { a: [700, 0], b: [960, 0], c: ['#7a86b8', '#48507e', '#2a2e52'] }, 7); at(800, n0(y + 150), [-1, 1], 0.5, () => el(0, 0, 0, 1.7, GT[0], GT[1], 0.6)); };
// yedi parçalı kırmızı rakam
const PAR = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd' }, YER = { a: [0, -50, 1], g: [0, 0, 1], d: [0, 50, 1], f: [-27, -25, 0], b: [27, -25, 0], e: [-27, 25, 0], c: [27, 25, 0] };
const rakam = (x, y, n) => { for (const k in YER) { const [dx, dy, yat] = YER[k], on = n !== null && PAR[n].includes(k); F(yat ? rr(x + dx - 23, y + dy - 6, 46, 12, 5) : rr(x + dx - 6, y + dy - 21, 12, 42, 5), on ? '#ff3a2a' : '#3a1218'); } };
const TEN = ['#e2ad8a', '#a86f58'], B1 = 3.0, B2 = 5.1;
P.tek = (t, u) => { const giris = mix(2150, 1560, geri(cl(u / 0.45))), cikis = 600 * yum((u - 6.55) / 0.4), sarkma = ara(u, 3.6, 4.5), ky = giris + cikis + 40 * sarkma, titre = u > 5.3 && u < 5.8 ? Math.sin(u * 60) * 5 : 0;
  const bas = (b) => (u < b ? yum((u - b + 0.16) / 0.14) : 1 - yum((u - b - 0.18) / 0.25)), p = Math.max(bas(B1), bas(B2)), kalk = ara(u, 2.35, 2.75) * (1 - ara(u, 6.2, 6.6));
  const son = u < B1 + 0.12 ? 3 : u < B2 + 0.12 ? 2 : 1, son0 = [B1, B2].some((b) => u > b + 0.02 && u < b + 0.12) || [B1, B2].some((b) => u > b + 0.32 && u < b + 0.44);
  const asagi = ara(u, 0.7, 0.9) * (1 - ara(u, 1.7, 1.9)), dugme = ara(u, 2.5, 2.7) * (1 - ara(u, 3.35, 3.5)) , kap = u > 2.05 && u < 2.35 ? Math.sin((u - 2.05) / 0.3 * Math.PI) : u > 4.3 && u < 4.6 ? Math.sin((u - 4.3) / 0.3 * Math.PI) : 0, kasv = ara(u, 3.7, 3.95) * (1 - ara(u, 6.3, 6.6));
  kam(540, 885, 1, 0, () => {
    F(rect(-200, -200, 1500, 2400), { a: [0, 400], b: [0, 1900], c: ['#8a5a3c', '#6a4030', '#3a2220'] }); for (let i = 0; i < 9; i++) T(`M-200 ${460 + i * 170}Q500 ${440 + i * 172} 1300 ${466 + i * 168}`, '#4a2a22', 5, 0.45);
    ic(rect(130, 520, 820, 800), () => { fon('ofis'); at(540, 900, 0.88, 0, () => memur(yz(t, { goz: 0.62 + 0.06 * kasv, kirp: kap, bak: [0.7 * dugme, 0.95 * Math.max(asagi, dugme * 0.8)], pit: asagi * 0.9, kas: [-0.1, -0.1 + 0.75 * kasv], gul: -0.35, end: 0.2 }))); F(rect(130, 520, 820, 800), '#d8f0f4', 0.08);
      S(rr(700, 1246, 160, 64, 14), '#4a5464', 7); S(rr(738, n0(1214 + 18 * p), 84, 46, 16), { a: [738, 0], b: [822, 0], c: ['#ff6a50', '#d0121e', '#8a0c18'] }, 6);
      if (kalk > 0) { const y = 1110 + 62 * p + 420 * (1 - kalk); S(limb([[960, y + 330], [930, y + 170], [826, y + 34]], [96, 88, 62]), '#26242e', 7); at(792, n0(y), [-1, 1], 0.2, () => el(0, 0, 0, 1.35, TEN[0], TEN[1], 0.6)); } });
    L(rect(130, 520, 820, 800), '#1a0f16', 30); L(rect(130, 520, 820, 800), '#c9a050', 16);
    // sıra göstergesi
    S(rr(150, 428, 780, 168, 22), '#2a2430', 10); F(rr(172, 448, 736, 128, 12), '#14080c'); yazi(330, 512, 290, 90, 'SIRADAKİ', 56, '#ffb04a'); [0, 0, 0, son].forEach((n, i) => rakam(560 + i * 92, 512, son0 ? null : n)); if (!son0) F(ell(700, 512, 260, 110), { a: [700, 512], r: [260, 110], c: ['#ff3a2a'], al: [0.22, 0] }, 1, true);
    S(rect(-60, 1300, 1200, 74), { a: [0, 1300], b: [0, 1374], c: ['#c08a5c', '#7a4a34'] }, 8); F(rect(-60, 1374, 1200, 700), { a: [0, 1374], b: [0, 1900], c: ['#7a4a34', '#3f2620'] }); F(rect(-60, 1374, 1200, 34), '#1a0c10', 0.4);
    kagit(540 + titre, n0(ky), 0.02 + 0.05 * sarkma); at(titre, 0, 1, 0, () => tut(n0(ky))); }); };
window.UST = (g) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 1080, 490); g.fillStyle = '#14121a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 76px Mont'; Z.metin.forEach((m, i) => g.fillText(m, 540, 275 + i * 98)); g.font = '800 26px Mont'; g.fillStyle = '#9a96a0'; g.fillText('@birivayetstudio', 540, 455); g.textBaseline = 'alphabetic'; };
baslat(P);
hazirla2(() => { arka('ofis', ofis, 3); });
