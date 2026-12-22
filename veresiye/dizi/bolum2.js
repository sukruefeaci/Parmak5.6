// VERESİYE DEFTERİ – 2. bölüm: Mürekkep
import { F, L, T, S, ic, at, saydam, fon, arka, rect, rr, ell, smooth, limb, poly, yazi, KON } from './motor.js';
import { elif, tahsildar, el, ELT, defterKapak } from './karakter.js';
import { hale, saat, siluet, ucRaf, gizliDuvar, gizliKapi, rafUnite, arkadanElif, eskiDukkan } from './mekan.js';
import { Z, cl, yum, ara, mix, geri, yz, konus, kam, yagmur, toz, tezgah, B, karanlik, PE, yagmurCam, sayfa, n0, korku, ESKIZ, GECE, TH, telefon, hazirla2, baslat } from './ortak.js';
const P = {}, K = (i, n) => B(i) + Z.rep[i].kel[n].s, EL = '700 $px El', kan = '#a30f19';
// ---- imzaya dönüşen mürekkep ----
const leke = (r) => { F(smooth([[-90, 0], [-64, -44], [-20, -60], [14, -78], [44, -50], [92, -30], [70, 10], [84, 46], [30, 54], [0, 76], [-36, 52], [-78, 44]]), kan); if (r) for (const [x, y, q] of [[-128, -40, 12], [118, -64, 9], [130, 40, 14], [-60, 98, 10], [40, 108, 7]]) F(ell(x, y, q), kan); F(ell(-26, -26, 20, 10), '#e8605a', 0.6); };
function imza(v, l) { if (l > 0.02) at(-250, 210, l, 0, () => leke(1)); if (v <= 0) return; ic(rect(-340, 30, Math.max(4, n0(640 * cl(v * 1.35))), 330), () => yazi(-20, 190, 640, 330, 'Elif', 290, kan, EL, 1, 1)); const f = cl(v * 3 - 2); if (f > 0) { let d = 'M250 300'; const n = Math.max(1, n0(24 * f)); for (let i = 1; i <= n; i++) { const q = i / 24; d += `L${n0(250 - 560 * q)} ${n0(300 + 34 * Math.sin(q * 5) + 14 * q)}`; } L(d, kan, 11); } if (v < 1) { const x = f > 0 ? 250 - 560 * f : -320 + 600 * cl(v * 1.35), y = f > 0 ? 306 : 190 + Math.sin(v * 46) * 70; F(ell(n0(x), n0(y), 90), { a: [n0(x), n0(y)], r: [90, 90], c: ['#ff5a3a'], al: [0.85, 0] }, 1, true); } }
const TAM = { gor: [1, 1, 1, 1], ciz: 1 };
const SF = (s0, ds, y, fn) => (t, u) => kam(540, 960 + y, s0 + u * ds, 0.03, () => { fon('alt'); at(552, 1010, 1, 0, () => F(rr(-520, -760, 1040, 1560, 20), '#05040a', 0.5)); at(540, 990, 1, 0, () => { sayfa({ ...TAM, nabiz: t }); fn(t, u); }); karanlik(0.16, '#2a1210'); hale(300, 420, 700, 0.1); toz(t, 18); });
P.imza = SF(1.3, 0.045, 130, (t, u) => imza(cl((u - 0.55) / 2.5), u < 0.6 ? 1 + 0.35 * yum(u / 0.6) : 1.35 * (1 - ara(u, 0.7, 2.4))));
P.panik = PE(1, 'dukkan60', 520, 860, 1.42, (u) => ({ ...korku, yas: 0, sin: 0.3, kas: [0.6, 0.6], yaw: 0.05 + 0.3 * ara(u, 0.1, 0.4), bak: [0.45 * ara(u, 0.1, 0.35), 0.5 - 0.5 * ara(u, 0.1, 0.35)], rot: Math.sin(u * 8) * 0.02 }), GECE(0.45));
P.kabul = (t, u) => TH(2, 1.2 + 0.12 * ara(u, 2.6, 3.4), { gul: 0.55, kas: [0, 0.45], kalem: 1 - ara(u, 1.5, 2.1), rot: 0.03, yaw: -0.25 })(t, u);
P.damla = PE(3, 'dukkan60', 520, 860, 1.5, (u) => ({ ...korku, yas: 0.9, yaw: 0.3, bak: [0.42, 0], rot: Math.sin(u * 9) * 0.02 }), GECE(0.45));
P.gider = (t, u) => TH(4, 1.55 + u * 0.03, { gul: 0.35, kas: [-0.2, 0.3], parla: 0.75 * (1 - ara(u, 2.4, 3.2)), rot: -0.02 })(t, u);
P.kart = (t, u) => kam(540, 960, 1 + u * 0.03, 0, () => { karanlik(1, '#0b0710'); hale(540, 860, 720, 0.28); yazi(540, 800, 1000, 220, 'VERESİYE', 164, '#f4dca0', '700 $px Yazma'); yazi(540, 950, 1000, 200, 'DEFTERİ', 118, '#d8433a', '700 $px Yazma'); const w = n0(300 * ara(u, 0.1, 0.7)); if (w > 6) L(`M${540 - w} 1060H${540 + w}`, '#d9a441', 5); saydam(ara(u, 0.4, 0.7), () => yazi(540, 1160, 960, 100, '2. BÖLÜM: MÜREKKEP', 52, '#ffffff')); });
// ---- pazarlık ----
P.tel = (t, u) => telefon(t, u + 0.6, true, 4 + Math.floor(u), 5);
P.kapat = TH(6, 1.6, { gul: -0.6, sin: 1, kas: [-0.6, -0.6], goz: 1.02, bak: [-0.3, 0.45] });
P.sure = PE(7, 'dukkan60', 520, 860, 1.36, (u) => ({ kas: [0.1, 0.1], end: 0.7, sin: 0.5, goz: 1.06, yas: 0.5, yaw: 0.34, bak: [0.45, 0], gul: -0.15 }), GECE(0.42));
P.ikili = (t, u) => kam(540, 1010, 1.06 + u * 0.05, 0, () => { fon('dukkan60'); karanlik(0.48); at(835, 860, 0.68, 0, () => tahsildar(yz(t, { f: 0.4, yaw: -0.6, bak: [-0.7, 0.15], goz: 0.8, gul: -0.3, kas: [-0.3, -0.3], parla: 0.5 }))); at(235, 985, 0.64, 0, () => elif(yz(t, { yaw: 0.6, bak: [0.75, -0.2], end: 0.6, sin: 0.5, goz: 1.08, gul: -0.2 }))); tezgah(1540); at(500, 1512, [0.42, 0.13], 0, defterKapak); F(ell(270, 1520, 190, 60), { a: [270, 1520], r: [190, 60], c: ['#60e0a0'], al: [0.5, 0] }, 1, true); at(270, 1518, 1, 0, () => S(rr(-62, -9, 124, 18, 7), '#1a1a26', 5)); const f = Math.max(0, 1 - Math.abs(u - 0.7) / 0.12); if (f) F(rect(-200, -200, 1500, 2400), '#cfe6ff', 0.45 * f); toz(t, 14); });
P.kim = (t, u) => TH(8, 1.42, { gul: -0.45, kas: [0.15, -0.4], goz: 0.68, bak: [-0.35, 0] })(t, u);
P.zorunda = PE(9, 'dukkan60', 520, 860, 1.5, (u) => ({ kas: [0.05, 0.55 * ara(u, 1.2, 1.6)], end: 0.35, sin: 0.7, goz: 1.0, yaw: 0.34, bak: [0.45, 0], gul: 0.25 * ara(u, 1.3, 1.8) }), GECE(0.38));
P.kural = TH(21, 1.3, { gul: -0.35, sin: 0.6, kas: [-0.35, -0.35], goz: 0.74 });
P.gunes = TH(10, 1.45, { gul: -0.1, sin: 0.5, kas: [-0.4, -0.3] });
P.saatler = (t, u) => kam(540, 960, 1.12 + u * 0.05, 0, () => { fon('dukkan60'); karanlik(0.6); const a = yum(u / 1.15); F(rect(-200, -200, 1500, 2350), '#ff9a4a', 0.3 * a); hale(540, 940, 850, 0.2 + 0.3 * a); saat(540, 940, 3.5, mix(60, 460, a)); });
P.burada = TH(10, 1.68, { gul: 0.35, kas: [-0.2, 0.35], goz: 0.78 });
const kapida = (t, u, var_, sm, kr = 0.3) => { fon('giris60'); ic(rect(272, 422, 536, 1090), () => { karanlik(0.35); yagmur(t, 250, 830, 400, 1520, 50, 0.55); F(rect(270, 420, 540, 1090), '#cfe6ff', sm * 0.9); }); karanlik(kr); if (var_) var_(); toz(t, 10); };
P.selam = (t, u) => kam(540, mix(930, 850, yum(u / 5.5)), 1.1 + u * 0.065, 0, () => kapida(t, u, () => { F(ell(545, 1500, 170, 24), '#05040a', 0.7); at(540, 640, 0.5, 0, () => tahsildar(konus(11, t, { f: 0.4, boy: 1, yaw: -0.15, bak: [-0.2, 0.1], kas: [0, 0.3], goz: 0.76, gul: 0.7, parla: 0.8 * ara(u, 3.2, 4.2) }))); }, 0));
P.yok = (t, u) => { const sm = Math.max(0, 1 - Math.abs(u - 0.32) / 0.12); kam(540, 900, 1.24 + u * 0.03, 0, () => kapida(t, u, u < 0.32 ? () => at(540, 640, 0.5, 0, () => tahsildar(yz(t, { f: 0.9, boy: 1, gul: 0.8, goz: 0.7, kas: [0, 0.3], parla: 1 }))) : null, sm)); F(rect(0, 0, 1080, 1920), '#e8f4ff', sm * 0.75); };
P.hesap = SF(1.2, 0.05, 60, (t, u) => { imza(1, 0); });
// ---- telefon ----
const TEL = (i, o, s = 1.36) => PE(i, 'dukkan60', 520, 860, s, (u, t) => ({ ...korku, tel: 1, yas: 1, goz: 1.08, yaw: -0.15, bak: [-0.3, 0.2], rot: 0.04, ...(typeof o === 'function' ? o(u, t) : o) }), GECE(0.42));
P.dede = TEL(12, (u) => ({ bak: [-0.3 + 0.2 * Math.sin(u * 1.3), 0.3 - 0.4 * ara(u, 1.6, 2.2)], gul: -0.2 }));
P.fisilti = (t, u) => telefon(t, u + 1, true, 9, 13);
const isikli = (x, y, r = 430) => { hale(x, y, r, 0.7); hale(x, y, r * 0.5, 0.25); };
P.rafgor = (t, u) => kam(mix(620, 700, yum(u / 3)), 900, 1.12 + u * 0.05, 0, () => { fon('uc'); karanlik(0.62); isikli(n0(mix(500, 950, ara(u, 0.1, 0.9))), 860, 480); toz(t, 24); });
P.ne = TEL(14, { yaw: 0.2, bak: [0.4, -0.1], goz: 1.18, kas: [0.8, 0.8] }, 1.5);
P.bitti = (t, u) => { telefon(t, u + 1, true, 9, null, 1); F(rect(0, 0, 1080, 1920), '#020208', 0.92 * ara(u, 0.85, 1.25)); };
// ---- üçüncü raf ----
P.say = (t, u) => { const n = t >= K(15, 2) - 0.12 ? 2 : t >= K(15, 1) - 0.12 ? 1 : 0, b = K(15, n) - 0.12, on = [110, 110, 530], h = [110, 530, 950], x = mix(n ? h[n - 1] : -200, h[n], yum((t - b) / 0.38)); kam(540 + (x - 540) * 0.12, 930, 1.04 + u * 0.025, 0, () => { fon('uc'); karanlik(0.66); isikli(n0(x), 860, 460); at(540, 1500, 1, (x - 540) * 0.00008, () => arkadanElif(t)); toz(t, 26); }); };
const RAF = [620, 900, 1180, 1460], rafk = (x) => { F(rect(x - 60, 300, 700, 1310), '#05040a', 0.35); rafUnite(x, 580, RAF, 339, 1.15); };
P.cek = (t, u) => { const k = yum((u - 0.55) / 1.9), sar = u > 0.4 && u < 2.45 ? Math.sin(t * 60) * 2.5 : 0; kam(540 + sar, 990, 1.02 + u * 0.02, 0, () => { fon('gizli'); gizliKapi(t, { isik: 0.85 * ara(u, 1.2, 2.4) }); at(sar, 0, 1, 0, () => rafk(250 + n0(k * 640))); karanlik(0.34); hale(400, 900, 760, 0.42);
  const x = 214 + n0(k * 640); for (const [y, r] of [[880, 0], [1120, 0.1]]) { S(limb([[-420, y + 1500], [n0(mix(-160, x - 420, 0.55)), y + 620], [x - 60, y + 20]], [150, 120, 60]), { a: [x - 500, y], b: [x, y + 300], c: ['#8f5424', '#e8ab48'] }, 7); at(x - 66, y + 16, 1, 0.75 + r, () => S(rr(-26, -74, 52, 148, 16), '#efb95a', 6)); el(x - 4, y - 24, -0.45, 1.35, ELT[0], ELT[1], 0.85); }
  for (let i = 0; i < 40; i++) { const q = (u * 0.7 + i * 0.137) % 1; if (u > 0.5) saydam(0.5 * (1 - q), () => at((i * 263) % 1080, 330 + q * 1300 + (i % 5) * 40, 1, 0, () => F(ell(0, 0, 3 + (i % 4) * 2), '#ffdca0', 0.7))); } }); };
P.tozu = PE(16, 'uc', 520, 860, 1.42, (u) => ({ kas: [0.7, 0.7], end: 0.7, goz: 1.12, yaw: 0.28, bak: [0.45, 0.1], gul: -0.1 }), { arka: () => karanlik(0.62), on: () => hale(1000, 1100, 700, 0.22) });
P.ani = ESKIZ('eski', (t, u) => { siluet(800, 700, 1.15, { kasket: 1, m: -1, c: '#2c1614', r: '#fff0b8' }); at(300, 1210, 1, 0, () => { siluet(0, 0, 0.62, { sac: 1, c: '#1c1016', r: '#ffd890' }); F(ell(-18, -88, 34, 30), '#1c1016'); const k = ara(u, 0.4, 1.4) - 0.7 * ara(u, 2.6, 3.0); L(`M50 190Q${n0(130 + 40 * k)} ${n0(150 - 60 * k)} ${n0(170 + 60 * k)} ${n0(120 - 190 * k)}`, '#1c1016', 44); }); const a = ara(u, 2.5, 3.0); if (a > 0) { S(limb([[720, 1010], [600, 1060], [n0(mix(760, 520, a)), n0(mix(1140, 1010, a))]], [78, 60, 44], true), '#2c1614', 0); } S(rect(-200, 1560, 1500, 800), { a: [0, 1560], b: [0, 1900], c: ['#8a4a28', '#3a1a16'] }, 7); });
// ---- kapı ----
const VUR = [0.75, 1.2, 1.65], vur = (u) => VUR.reduce((a, b) => a + (u > b && u < b + 0.22 ? Math.exp(-(u - b) * 16) : 0), 0);
const KAPIP = (fn, s0, ds, x = 540, y = 1040) => (t, u) => { const o = fn(t, u), v = o.v || 0; kam(x + v * 10 * Math.sin(t * 90), y + v * 7, s0 + u * ds, 0, () => { fon('gizli'); gizliKapi(t, { isik: 0.8 + 0.2 * Math.sin(t * 7), ...o, dx: v * 9 }); rafk(900); karanlik(0.3); hale(540, 1560, 620, 0.3); if (o.toz) for (let i = 0; i < 46; i++) { const q = u - o.toz - (i % 5) * 0.05; if (q > 0) saydam(Math.max(0, 0.75 - q * 0.45), () => at(290 + (i * 97) % 500, 612 + 260 * q * q + (i % 7) * 16 * q, 1, 0, () => F(ell(0, 0, 2.5 + (i % 4) * 2), '#ffdca0', 0.8))); } toz(t, 14); }); };
P.kapi = KAPIP((t, u) => ({ v: vur(u), toz: 0.75, isik: 0.85 + 0.15 * Math.sin(t * 7) }), 1.02, 0.09);
P.kimvar = PE(17, 'uc', 520, 860, 1.58, { ...korku, yas: 0.3, goz: 1.26, yaw: 0.22, bak: [0.4, 0.05] }, { arka: () => karanlik(0.64), on: () => hale(1000, 1150, 700, 0.26) });
P.ses = KAPIP((t, u) => ({ ayak: n0(mix(300, 540, yum(u / 1.0))), isik: 1 }), 1.5, 0.05, 540, 1290);
P.goz = PE(22, 'uc', 520, 860, 1.72, { ...korku, yas: 1, goz: 1.3, yaw: 0.18, bak: [0.35, 0], }, { arka: () => karanlik(0.66), on: () => hale(1000, 1150, 700, 0.3) });
P.kol = KAPIP((t, u) => ({ kol: -0.75 * ara(u, 0.35, 1.0), ac: 0.16 * ara(u, 1.15, 1.85), isik: 1 }), 1.75, 0.14, 600, 1090);
P.son = (t, u) => kam(540, 960, 1 + u * 0.012, 0, () => { karanlik(1, '#0b0710'); hale(540, 820, 760, 0.24); saydam(ara(u, 0.15, 0.6), () => { yazi(540, 740, 1000, 190, 'DEVAM', 156, '#f4dca0', '700 $px Yazma'); yazi(540, 900, 1000, 190, 'EDECEK', 132, '#d8433a', '700 $px Yazma'); }); saydam(ara(u, 0.9, 1.3), () => { L('M260 1020H820', '#d9a441', 5); yazi(540, 1120, 980, 90, 'Sen olsan açar mıydın?', 56, '#ffffff'); yazi(540, 1220, 900, 80, 'YORUMA YAZ', 40, '#ffc95c'); }); });
baslat(P);
hazirla2(() => { arka('uc', ucRaf, 2.5); arka('gizli', gizliDuvar, 1); arka('eski', eskiDukkan, 5); });
