// EVDE HAVA DURUMU meme'i (7 sn, konuşmasız)
import { F, L, T, S, ic, at, saydam, fon, arka, rect, rr, ell, smooth, limb, yazi } from './motor.js';
import { el } from './karakter.js';
import { memur } from './karakter2.js';
import { cl, yum, ara, mix, geri, yz, kam, n0, hazirla2, baslat } from './ortak.js';
import { bant } from './memeortak.js';
const P = {}, TEN = ['#e2ad8a', '#a86f58'];
function studyo() { F(rect(-200, -200, 1500, 2350), { a: [0, 400], b: [0, 1900], c: ['#4a9ad0', '#2a5a9a', '#142a5a'] }); for (let i = 0; i < 7; i++) L(ell(1000, 1500, 200 + i * 170), '#8fd0ff', 8, 0.16); }
const bulut = (x, y, k, c) => at(x, y, k, 0, () => S(smooth([[-120, 36], [-138, -8], [-100, -40], [-62, -84], [0, -98], [52, -74], [98, -50], [134, -12], [120, 36], [0, 46]]), { a: [0, -90], b: [0, 50], c }, 7));
const oda = (x, y, w, h, c, ad, alt, k) => { S(rect(x, y, w, h), k > 0 ? { a: [x, y], b: [x, y + h], c: ['#e8505a', '#a81c30'] } : c, 9); yazi(x + w / 2, y + 40, w - 20, 56, ad, 42, k > 0 ? '#ffffff' : '#1f2438'); if (alt) yazi(x + w / 2, y + h - 36, w - 20, 56, alt, 38, k > 0 ? '#ffffff' : '#1f2438'); };
const simsek = (x, y, g) => { if (g) S(`M${x} ${y}L${x - 44} ${y + 78}H${x - 8}L${x - 34} ${y + 148}L${x + 48} ${y + 54}H${x + 12}L${x + 38} ${y}Z`, '#ffe04a', 6); };
P.tek = (t, u) => { // fırtınanın yolu: mutfak → salon → odan
  const s1 = yum((u - 1.5) / 0.8), s2 = yum((u - 3.0) / 1.0), geriD = yum((u - 6.6) / 0.38); let fx = mix(mix(290, 790, s1), 790, s2), fy = mix(700, 1010, s2); const kirm = u > 4.1 && u < 6.7, dev = 1 + 0.18 * s2; const cak = (u * 1.55) % 1 < 0.2 || (u * 1.55 + 0.42) % 1 < 0.1; if (geriD > 0.5) { fx = 290; fy = 700; }
  const buy = geriD > 0 ? Math.abs(1 - 2 * geriD) : 1, sem = u > 4.9 ? geri(cl((u - 4.9) / 0.3)) * (1 - yum((u - 6.6) / 0.25)) : 0, bakE = ara(u, 0.1, 0.3) * (1 - ara(u, 4.3, 4.5)), sar = kirm ? Math.exp(-(u - 4.1) * 6) * 14 : 0;
  kam(540 + sar * Math.sin(u * 90), 960, 1, 0, () => { fon('studyo');
    F(rect(66, 548, 976, 640), '#0a1430', 0.4); oda(50, 530, 480, 320, '#ffd0a0', 'MUTFAK', u > 2.0 && u < 6.8 ? 'Sessiz. Şüpheli.' : '41°', 0); oda(530, 530, 500, 320, '#c8e4f4', 'SALON', u < 1.7 || u > 6.8 ? 'Buz gibi' : '', 0); oda(50, 850, 480, 310, '#d4ecd0', 'KORİDOR', 'Kayganlık var', 0); oda(530, 850, 500, 310, '#fff0b0', 'SENİN ODAN', kirm ? '' : '24° Huzurlu', kirm && (u * 3) % 1 < 0.6 ? 1 : kirm ? 1 : 0);
    if (u < 1.9 || u > 6.8) at(780, 690, 1, u * 0.4, () => { for (let i = 0; i < 3; i++) at(0, 0, 1, i * Math.PI / 3, () => { L('M-64 0H64M-46 -18L-28 0L-46 18M46 -18L28 0L46 18', '#1a0f16', 20); L('M-64 0H64M-46 -18L-28 0L-46 18M46 -18L28 0L46 18', '#ffffff', 11); }); });
    at(290, 1002, 1, 0, () => { S('M0 -60L66 52H-66Z', '#ffc830', 7); yazi(0, 18, 50, 80, '!', 66, '#1f2438'); });
    if (!kirm) { const kac = ara(u, 3.6, 4.05); at(n0(790 + 330 * kac), 1004, 1 - 0.3 * kac, u * 0.5, () => { for (let i = 0; i < 8; i++) at(0, 0, 1, i * Math.PI / 4, () => T('M62 0H92', '#e8901a', 14)); S(ell(0, 0, 50), '#ffd040', 7); }); }
    at(n0(fx), n0(fy + 6 * Math.sin(u * 5)), dev * buy, 0, () => { simsek(-20, 20, cak); for (let i = 0; i < 6; i++) { const q = (u * 2.2 + i * 0.37) % 1; T(`M${-90 + i * 36} ${n0(34 + q * 56)}l-10 26`, '#3a7ae0', 7); } bulut(-34, 6, 0.8, ['#6a6a80', '#3a3a50']); bulut(24, 12, 0.95, ['#8a8aa0', '#4a4a60']); });
    if (cak) F(rect(-100, 400, 1300, 1600), '#eaf0ff', 0.1);
    // hissedilen kutusu
    S(rr(620, 1220, 410, 216, 20), '#ffffff', 8); yazi(825, 1272, 380, 60, 'HİSSEDİLEN', 44, '#2a5a9a'); yazi(825, 1360, 390, 100, kirm ? 'SUÇLULUK' : 'GERGİN', 58, '#d0121e');
    at(290, 1390, 0.7, 0, () => memur(yz(t, { goz: 0.62, kirp: u > 4.6 && u < 4.85 ? 1 : 0, yaw: 0.35 * bakE, bak: [0.55 * bakE, -0.6 * bakE], pit: -0.4 * bakE, kas: [-0.1, -0.1 + 0.6 * ara(u, 4.5, 4.7) * (1 - ara(u, 6.5, 6.7))], gul: -0.35, end: 0.2 })));
    const ucx = fx - 30, ucy = fy + 150, hx = mix(560, 520, sem > 0 ? 1 : 0), hy = 1520, ind = 1 - yum((u - 4.55) / 0.25) + yum((u - 6.75) / 0.2);
    if (sem > 0) { L(`M${hx - 16} ${hy + 30}V1150`, '#1a0f16', 18); L(`M${hx - 16} ${hy + 30}V1150`, '#c98a4a', 9); at(hx - 146, 1206, [0.15 + 0.85 * sem, sem], 0, () => { S('M-330 0Q-300 -190 0 -200Q300 -190 330 0Q270 -44 220 0Q160 -44 110 0Q50 -44 0 0Q-50 -44 -110 0Q-160 -44 -220 0Q-270 -44 -330 0Z', { a: [-330, -100], b: [330, 0], c: ['#f05a4a', '#d0121e', '#8a0c18'] }, 8); T('M0 -198Q-90 -120 -110 0M0 -198Q90 -120 110 0', '#7a0c18', 6); }); }
    else if (ind > 0) L(`M${hx} ${hy}L${n0(mix(hx + 40, ucx, ind))} ${n0(mix(hy - 90, ucy, ind))}`, '#1a0f16', 12);
    S(limb([[470, 1960], [560, 1760], [hx + 30, hy + 60]], [100, 88, 60]), '#26242e', 7); at(hx - 4, hy + 10, [-1, 1], 0.1, () => el(0, 0, 0, 1.3, TEN[0], TEN[1], 0.6));
    if (sem > 0.5) for (let i = 0; i < 26; i++) { const x = (i * 173) % 1080, q = (u * 1.9 + i * 0.31) % 1, y = 1180 + q * 760; if (x > 60 && x < 690 && y > 1130) continue; T(`M${x} ${n0(y)}l-14 48`, '#bfe4ff', 6, 0.8); } });
  bant(1610, u, 'EVDE HAVA', '', [[0, 'FIRTINA MUTFAKTAN GELİYOR', 58], [4.1, 'ODANIZDAN ÇIKMAYIN', 74], [6.65, 'FIRTINA MUTFAKTAN GELİYOR', 58]], -1, 99); };
baslat(P); hazirla2(() => arka('studyo', studyo, 3));
