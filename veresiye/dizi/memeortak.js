// meme ortakları: üst yazı ve televizyon alt bandı
import { F, S, ic, at, rect, rr, yazi } from './motor.js';
import { Z, cl, yum, mix, geri, n0 } from './ortak.js';
window.DONGU = 1;
window.UST = (g) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, 1080, 490); g.fillStyle = '#14121a'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '800 76px Mont'; const k = Z.metin.length; Z.metin.forEach((m, i) => g.fillText(m, 540, (k > 1 ? 275 : 325) + i * 98)); g.font = '800 26px Mont'; g.fillStyle = '#9a96a0'; g.fillText('@birivayetstudio', 540, 455); g.textBaseline = 'alphabetic'; };
// bant(y, u, etiket, saat, [[giriş sn, yazı]...], bas, son)
export const bant = (y, u, etiket, saat, satir, bas, son) => { const g = yum((u - bas) / 0.22) * (1 - yum((u - son) / 0.2)); if (g <= 0) return; at(n0(-1100 * (1 - g)), y, 1, 0, () => {
  S(rect(40, 0, 300, 62), '#d0121e', 6); yazi(190, 33, 280, 50, etiket, 36, '#ffffff'); if (saat) { S(rect(340, 0, 150, 62), '#1a1a26', 6); yazi(415, 33, 140, 50, saat, 38, '#ffffff'); }
  S(rect(40, 62, 1000, 124), '#ffffff', 7); ic(rect(44, 66, 992, 116), () => satir.forEach(([b, m, boy], i) => { const c = i + 1 < satir.length ? satir[i + 1][0] : 99; if (u < b || u > c + 0.2) return; const d = i ? 1 - yum((u - b) / 0.18) : 0, e = yum((u - c) / 0.18); yazi(540, n0(126 + 120 * d - 120 * e), 980, 110, m, boy || 62, '#14121a'); })); }); };
