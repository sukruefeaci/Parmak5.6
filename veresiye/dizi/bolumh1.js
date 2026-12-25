// BASIN AÇIKLAMASI meme'i (7 sn, konuşmasız)
import { F, L, T, S, ic, at, saydam, fon, arka, rect, rr, ell, limb, yazi } from './motor.js';
import { genc } from './karakter2.js';
import { cl, yum, ara, mix, geri, yz, kam, n0, hazirla2, baslat } from './ortak.js';
import { bant } from './memeortak.js';
const P = {};
function salon() { F(rect(-200, -200, 1500, 2350), { a: [540, 700], r: [900, 1300], c: ['#3f6ab0', '#264a86', '#122450'] }); for (let i = -2; i < 14; i++) F(rect(i * 100, -200, 34, 2350), '#0e1e48', 0.28); }
const mik = (x, y, r, c, w) => { T(`M${540 + (x - 540) * 0.5} 1290Q${x} 1260 ${x} ${y + 40}`, '#1a1a26', 13); S(rr(x - 25, y - 44, 50, 92, 25), c, 6, () => { for (let i = -3; i < 4; i++) L(`M${x - 30} ${y + i * 13}H${x + 30}`, '#000000', 3, 0.3); }); if (w) { S(rr(x - 44, y + 34, 88, 46, 8), w[1], 5); yazi(x, y + 59, 84, 40, w[0], 30, '#ffffff'); } };
const FL = [0.25, 0.62, 1.7, 1.85, 2.4, 3.0, 3.55, 3.75, 4.5, 5.25, 5.45, 6.0], FX = [150, 940, 820, 230, 980, 110, 260, 900, 160, 860, 130, 950];
P.tek = (t, u) => { const uyu = yum((u - 3.7) / 0.8) * (1 - yum((u - 6.72) / 0.22)), eg = ara(u, 0.75, 1.0) * (1 - ara(u, 1.5, 1.8)), kon = u > 0.95 && u < 1.55 ? 0.12 + 0.3 * Math.abs(Math.sin((u - 0.95) * 13)) : 0, dus = u < 3.7 && u > 3.0 ? Math.sin(cl((u - 3.0) / 0.35) * Math.PI) * 18 : 0;
  kam(540, 960, 1 + 0.03 * Math.min(1, u / 6) * (1 - ara(u, 6.7, 7)), 0, () => { fon('salon'); for (let y = 560; y < 1300; y += 190) for (let x = 0; x < 4; x++) saydam(0.32, () => yazi(130 + x * 280 + ((y / 190 | 0) % 2 ? 0 : -140), y, 230, 60, 'UYKU A.Ş.', 38, '#cfe0ff'));
    ic(rect(-100, 400, 1300, 868), () => at(540, n0(850 + 24 * eg + dus + 200 * uyu + (uyu > 0.9 ? 5 * Math.sin(u * 4) : 0)), 0.92, 0.13 * uyu, () => genc(yz(t, { a: kon, goz: mix(0.42, 0.05, uyu), kirp: Math.max(uyu, dus / 18), sin: 0, end: 0.2, kas: [0.1 + 0.4 * eg, -0.2], bak: [0, 0.15], gul: mix(-0.35, 0.25, uyu), yaw: 0 }))));
    if (uyu > 0.9) for (let i = 0; i < 3; i++) { const q = ((u - 4.6) * 0.55 + i / 3) % 1; saydam(Math.sin(q * Math.PI), () => at(n0(760 + q * 130), n0(960 - q * 300), 0.6 + q * 0.8, 0.15, () => yazi(0, 0, 120, 120, 'Z', 100, '#ffffff'))); }
    mik(318, 1158, 0, '#3a3a4a', ['KHV', '#8a5a2a']); mik(432, 1190, 0, '#2a2a36', null); mik(545, 1162, 0, '#4a3a3a', ['ANNE', '#d0121e']); mik(660, 1190, 0, '#2a2a36', null); mik(778, 1158, 0, '#3a3a4a', ['İŞ', '#1f6a4a']);
    S('M190 1270H890L850 2000H230Z', { a: [190, 0], b: [890, 0], c: ['#a8704a', '#80502f', '#4a2a22'] }, 9, () => F('M700 1270H890V2000H740Z', '#1a0c10', 0.3)); S(rr(160, 1246, 760, 54, 12), '#c08a5c', 8); S(rr(300, 1330, 480, 92, 12), '#f4e0a8', 6); yazi(540, 1378, 460, 80, 'BASIN AÇIKLAMASI', 46, '#3a2420');
    FL.forEach((f, i) => { const k = u - f; if (k > 0 && k < 0.22) F(ell(FX[i], 1500, 900), { a: [FX[i], 1500], r: [900, 900], c: ['#f4f8ff'], al: [0.8 * (1 - k / 0.22), 0] }, 1, true); });
    for (const [x, m] of [[70, 1], [1010, -1]]) at(x, 1790 + 5 * Math.sin(t * 2 + x), [m, 1], 0, () => { S(limb([[-60, 320], [-20, 160], [40, 60]], [110, 90, 50]), '#10142a', 6); S(rr(-40, -60, 170, 120, 16), '#1a1e36', 6); S(ell(78, 0, 44), '#2e3a66', 6); S(rr(-10, -98, 70, 44, 8), '#dfe8ff', 5); }); });
  bant(1470, u, 'SON DAKİKA', u > 3.4 && u < 6.9 ? '07.05' : '07.00', [[1.6, 'UYKU 5 DAKİKA UZATILDI'], [3.4, 'KARAR OY BİRLİĞİYLE ALINDI', 56], [5.2, 'SORU ALINMAYACAKTIR']], 1.6, 6.7); };
baslat(P); hazirla2(() => arka('salon', salon, 3));
