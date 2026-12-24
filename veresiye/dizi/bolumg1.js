// GİŞE meme şablonu (7 sn, konuşmasız): metin, tabela ve belge zaman dosyasından gelir
window.DONGU = 1;
import { F, L, T, S, ic, at, saydam, fon, arka, rect, rr, ell, limb, yazi } from './motor.js';
import { el } from './karakter.js';
import { memur, GT } from './karakter2.js';
import { saat } from './mekan.js';
import { Z, cl, yum, ara, mix, geri, yz, kam, karanlik, n0, hazirla2, baslat } from './ortak.js';
const P = {}, EL = '700 $px El', MONT = '800 $px Mont';
function ofis() { F(rect(-200, -200, 1500, 1000), { a: [540, 300], r: [1000, 1200], c: ['#d8e4c8', '#b4c8ac', '#7f9a88'] }); F(rect(-200, 800, 1500, 1200), { a: [0, 800], b: [0, 1500], c: ['#7fa890', '#4f7a6c'] }); F(rect(-200, 790, 1500, 18), '#3f6258');
  for (const x of [150, 720]) { S(rect(x, 640, 230, 700), { a: [x, 0], b: [x + 230, 0], c: ['#a8a49a', '#7a766e'] }, 7); for (let i = 0; i < 3; i++) { S(rr(x + 18, 660 + i * 170, 194, 150, 6), '#b8b4a8', 5); S(rr(x + 80, 700 + i * 170, 70, 22, 6), '#5a564e', 4); S(rect(x + 70, 740 + i * 170, 90, 34), '#f4ecd0', 3); } } saat(810, 610, 0.42, 72); }
const kepenk = (y) => { ic(rect(130, 520, 820, 800), () => at(0, n0(y - 800), 1, 0, () => { F(rect(120, 500, 840, 820), { a: [120, 0], b: [960, 0], c: ['#8f9aa4', '#c4ccd2', '#8a949e'] }); for (let i = 0; i < 17; i++) { const q = 520 + i * 48; F(rect(120, q + 32, 840, 14), '#4a5560', 0.75); F(rect(120, q + 2, 840, 7), '#f0f6fa', 0.65); } S(rect(120, 1284, 840, 36), '#5a6670', 7); S(rr(470, 1290, 140, 22, 8), '#2a3038', 4); })); };
const kagit = (x, y, r, dam) => at(x, y, 1, r, () => { F(rect(-222, -150, 460, 330), '#0a0a14', 0.35); S(rect(-230, -165, 460, 330), '#fbf6e6', 7);
  if (Z.belge === 'soru') { yazi(-120, -112, 200, 60, 'SORU 1', 44, '#b0121c'); yazi(0, -30, 440, 90, '∫ x² · e^(3x) dx', 58, '#1f2438', EL); yazi(0, 56, 440, 70, '= ?', 66, '#1f2438', EL); L('M-190 112H190', '#a8b4c4', 4); }
  if (Z.belge === 'mesaj') { F(rr(-190, -100, 380, 130, 36), '#d8f4c4'); L(rr(-190, -100, 380, 130, 36), '#1a0f16', 5); yazi(0, -56, 370, 60, 'Konuşmamız', 48, '#1f2438'); yazi(0, 0, 370, 60, 'lazım.', 48, '#1f2438'); yazi(110, 84, 180, 50, '23.47', 34, '#7a8494'); }
  if (Z.belge === 'acil') { S(rr(-170, -120, 340, 100, 12), '#d0121e', 5); yazi(0, -68, 330, 90, 'ÇOK ACİL', 60, '#ffffff'); yazi(0, 28, 420, 60, '40 sayfa sunum', 42, '#1f2438'); yazi(0, 90, 420, 60, 'Bugün bitecek', 42, '#1f2438'); }
  if (dam) at(-14, -14, 1, -0.12, () => { F(rr(-216, -72, 432, 144, 14), '#fff4e4', 0.88); L(rr(-216, -72, 432, 144, 14), '#d0121e', 14); yazi(0, 4, 420, 110, 'YARIN GEL', 64, '#d0121e'); }); });
const tut = (y) => { S(limb([[950, y + 750], [915, y + 470], [826, y + 240]], [100, 92, 66]), { a: [700, 0], b: [960, 0], c: ['#7a86b8', '#48507e', '#2a2e52'] }, 7); at(800, n0(y + 150), [-1, 1], 0.5, () => el(0, 0, 0, 1.7, GT[0], GT[1], 0.6)); };
P.tek = (t, u) => { const IN = 3.55, KAP = 4.75, inis = u < IN ? 0 : u < KAP ? 800 * (0.86 * yum((u - IN) / 1.05) + 0.14 * cl((u - 4.6) / 0.15)) : 800, vur = u > KAP ? Math.exp(-(u - KAP) * 10) : 0;
  const y1 = mix(2150, 1560, geri(cl(u / 0.45))), al = yum((u - 0.75) / 0.35), geriV = yum((u - 5.75) / 0.4), yk = u < 5.7 ? mix(y1, 1130, al) : mix(1130, 1570, geriV);
  const asagi = ara(u, 0.8, 1.05) * (1 - ara(u, 1.75, 1.95)) + ara(u, 2.55, 2.7) * (1 - ara(u, 3.0, 3.15)), kap = u > 2.15 && u < 2.45 ? Math.sin((u - 2.15) / 0.3 * Math.PI) : 0;
  kam(540 + vur * 12 * Math.sin(u * 90), 885 + vur * 9, 1, 0, () => {
    F(rect(-200, -200, 1500, 2400), { a: [0, 400], b: [0, 1900], c: ['#8a5a3c', '#6a4030', '#3a2220'] }); for (let i = 0; i < 9; i++) T(`M-200 ${460 + i * 170}Q500 ${440 + i * 172} 1300 ${466 + i * 168}`, '#4a2a22', 5, 0.45);
    ic(rect(130, 520, 820, 800), () => { fon('ofis'); at(540, 860, 0.92, 0, () => memur(yz(t, { goz: mix(0.62, 0.7, ara(u, 1.75, 1.95)), kirp: kap, bak: [0, mix(0, 0.95, asagi)], pit: asagi * 0.9, kas: [-0.1, -0.1 + 0.55 * ara(u, 1.95, 2.15)], gul: -0.35, end: 0.2 }))); if (u > 0.5 && u < 5) ic(rect(130, 520, 820, 770), () => { if (al > 0) kagit(540, n0(yk + 95 * al), 0, 0); }); F(rect(130, 520, 820, 800), '#d8f0f4', 0.08); });
    kepenk(inis); L(rect(130, 520, 820, 800), '#1a0f16', 30); L(rect(130, 520, 820, 800), '#c9a050', 16);
    S(rr(330, 470, 420, 104, 14), '#1f3a5c', 8); yazi(540, 524, 400, 90, Z.tabela, 62, '#ffffff');
    S(rect(-60, 1300, 1200, 74), { a: [0, 1300], b: [0, 1374], c: ['#c08a5c', '#7a4a34'] }, 8); F(rect(-60, 1374, 1200, 700), { a: [0, 1374], b: [0, 1900], c: ['#7a4a34', '#3f2620'] }); F(rect(-60, 1374, 1200, 34), '#1a0c10', 0.4);
    if (u < 1.0) ic(rect(0, 1318, 1080, 900), () => kagit(540, n0(yk), 0.02, 0)); if (u < 1.3) tut(n0(u < 0.8 ? y1 : mix(1560, 2150, yum((u - 0.8) / 0.4)))); if (u > 5.7) ic(rect(0, 1318, 1080, 900), () => kagit(540, n0(yk), -0.03, 1)); if (u > 5.7) tut(n0(mix(2150, 1570, yum((u - 5.7) / 0.35))));
    const g = cl((u - KAP) / 0.16); if (g > 0) { const sal = 0.13 * Math.exp(-(u - KAP) * 1.5) * Math.sin((u - KAP) * 11); at(540, 620, 1, sal, () => at(0, (g - 1) * 60, 1, 0, () => { L('M0 -10L-190 150M0 -10L190 150', '#2a2430', 8); S(ell(0, -8, 15), '#d9a441', 5); S(rr(-310, 150, 620, 250, 20), '#fbf6e6', 10); L(rr(-288, 172, 576, 206, 12), '#d0121e', 8); yazi(0, 240, 560, 130, 'ÖĞLE', 92, '#d0121e'); yazi(0, 330, 560, 130, 'ARASI', 92, '#d0121e'); })); } });
};
window.UST = (g) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 1080, 490); g.fillStyle = '#14121a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 76px Mont'; Z.metin.forEach((m, i) => g.fillText(m, 540, 275 + i * 98)); g.font = '800 26px Mont'; g.fillStyle = '#9a96a0'; g.fillText('@birivayetstudio', 540, 455); g.textBaseline = 'alphabetic'; };
baslat(P);
hazirla2(() => { arka('ofis', ofis, 3); });
