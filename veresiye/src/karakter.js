import * as THREE from 'three';
import { smin, sph, el, box, tube, uni, cut, inter, mesh } from './sdf.js';
import { mat, tuval, R } from './malzeme.js';
const C = (h) => new THREE.Color(h), mix = (c, h, t) => c.lerp(C(h), Math.max(0, Math.min(1, t))), ss = (a, b, x) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const ekle = (g, geo, m) => { const o = new THREE.Mesh(geo, m); o.castShadow = o.receiveShadow = true; g.add(o); return o; };

function goz(x, bak, iris, kapak) {
  const g = new THREE.Group(); g.position.set(x, 0.03, 0.585);
  const t = tuval(1024, 512, (c) => { c.fillStyle = '#f6efe6'; c.fillRect(0, 0, 1024, 512); c.save(); c.translate(256, 256); 
    let q = c.createRadialGradient(0, 0, 60, 0, 0, 230); q.addColorStop(0, '#f8f2ea00'); q.addColorStop(1, '#d9a79a'); c.fillStyle = q; c.fillRect(-256, -256, 512, 512);
    c.fillStyle = '#1b1210'; c.beginPath(); c.arc(0, 0, 79, 0, 7); c.fill(); q = c.createRadialGradient(0, 14, 10, 0, 0, 74); q.addColorStop(0, iris[0]); q.addColorStop(1, iris[1]); c.fillStyle = q; c.beginPath(); c.arc(0, 0, 72, 0, 7); c.fill();
    c.strokeStyle = iris[0]; c.globalAlpha = 0.5; for (let i = 0; i < 70; i++) { const a = i * 0.0898 + R(-0.03, 0.03); c.lineWidth = R(1, 3); c.beginPath(); c.moveTo(Math.cos(a) * 34, Math.sin(a) * 34); c.lineTo(Math.cos(a) * R(50, 68), Math.sin(a) * R(50, 68)); c.stroke(); } c.globalAlpha = 1;
    c.fillStyle = '#0b0707'; c.beginPath(); c.arc(0, 0, 36, 0, 7); c.fill(); c.restore(); });
  const k = new THREE.Mesh(new THREE.SphereGeometry(0.335, 64, 48), mat({ map: t, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.03 })); k.material.userData.id = 2; k.rotation.order = 'YXZ'; k.rotation.set(-bak[1], bak[0], 0); g.add(k);
  // ışık yansıması: göze hayat veren iki parlak nokta
  for (const [a, b, r] of [[-0.3, 0.3, 0.043], [0.26, -0.2, 0.02]]) { const p = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), new THREE.MeshBasicMaterial({ color: '#fffaf0' })); const X = bak[0] * 0.55 + a, Y = bak[1] * 0.55 + b; p.position.set(Math.sin(X) * Math.cos(Y) * 0.335, Math.sin(Y) * 0.335, Math.cos(X) * Math.cos(Y) * 0.335); p.scale.z = 0.3; p.lookAt(p.position.clone().multiplyScalar(2)); g.add(p); }
  const ten = mat({ color: '#d98e72', roughness: 0.55 }, 'ten', 0.0003);
  const ust = ekle(g, new THREE.SphereGeometry(0.36, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), ten); ust.rotation.set(Math.PI / 2 - Math.PI / 2 - kapak[0], 0, Math.sign(x) * -0.08);
  const alt = ekle(g, new THREE.SphereGeometry(0.343, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), ten); alt.rotation.set(Math.PI + kapak[1], 0, 0);
  // kirpik
  const s = Math.sign(x), P = []; for (let i = 0; i <= 12; i++) { const a = -1.18 + i * 2.36 / 12; P.push([Math.sin(a) * 0.368, 0, Math.cos(a) * 0.368]); }
  const kir = [tube(P, [0.014, 0.03, 0.034, 0.03, 0.014], 18)]; for (let i = 0; i < 3; i++) { const a = s * (0.86 + i * 0.17), r = 0.37; kir.push(tube([[Math.sin(a) * r, 0, Math.cos(a) * r], [Math.sin(a) * (r + 0.06) + s * 0.02, 0.03, Math.cos(a) * (r + 0.05)], [Math.sin(a) * (r + 0.09) + s * 0.05, 0.085, Math.cos(a) * (r + 0.06)]], [0.02, 0.014, 0.004], 5)); }
  const m = ekle(g, mesh(uni(0.01, kir), [-0.56, -0.08, 0], [0.56, 0.14, 0.5], 0.012), mat({ color: '#1d1013', roughness: 0.6 })); m.rotation.copy(ust.rotation);
  return g;
}

function el5(ten) { // rahat duran el, +x yönüne uzanır
  const f = [el([0, 0, 0], [0.047, 0.04, 0.02]), tube([[-0.07, 0, -0.004], [-0.03, 0, 0]], [0.026, 0.03], 3)];
  [[0.03, 0.06, 0.12], [0.011, 0.068, 0.03], [-0.0085, 0.064, -0.04], [-0.027, 0.05, -0.16]].forEach(([y, L, a], i) => { const c = Math.cos(a), s = Math.sin(a), b = [[0.022, 0, 0.004], [0.04 + L * 0.3, 0, 0.01], [0.04 + L * 0.72, 0, 0.002], [0.04 + L, 0, -0.012]].map(([u, , z]) => [u * c, y + u * s, z]); f.push(tube(b, i === 3 ? [0.0095, 0.0092, 0.0082, 0.0074] : [0.0112, 0.0108, 0.0098, 0.0088], 7, 0.004)); });
  const bas = tube([[-0.03, 0.028, 0.004], [-0.002, 0.052, 0.01], [0.03, 0.062, 0.004]], [0.017, 0.0135, 0.0105], 6, 0.006);
  const d = (x, y, z) => 0; const U = uni(0.0025, f);
  return mesh((x, y, z) => smin(U(x, y, z), bas(x, y, z), 0.008), [-0.1, -0.075, -0.04], [0.125, 0.09, 0.04], 0.0022, (c, x, y, z) => { c.set('#f0b592'); mix(c, '#e07a62', ss(0.06, 0.12, x) * 0.6 + ss(0.045, 0.07, y) * 0.25); });
}

export function elif() {
  const g = new THREE.Group(), kafa = new THREE.Group();
  // ---- kafa (birim: kafa yarıçapı) ----
  const yuz = cut(0.07, cut(0.12, uni(0.32, el([0, 0.16, -0.06], [0.93, 0.98, 0.98]), el([0, -0.42, 0.22], [0.57, 0.52, 0.58]), sph([0.41, -0.27, 0.42], 0.34), sph([-0.41, -0.27, 0.42], 0.34)), el([0.37, 0.04, 1.02], [0.3, 0.27, 0.2]), el([-0.37, 0.04, 1.02], [0.3, 0.27, 0.2])));
  const ek = [[sph([0, -0.8, 0.52], 0.12), 0.24], [tube([[0, 0.12, 0.86], [0, -0.1, 0.985], [0, -0.2, 1.05]], [0.05, 0.055, 0.082], 6), 0.13], [el([0.075, -0.225, 0.965], [0.052, 0.045, 0.06]), 0.05], [el([-0.075, -0.225, 0.965], [0.052, 0.045, 0.06]), 0.05],
    [tube([[-0.17, -0.5, 0.845], [-0.05, -0.455, 0.925], [0, -0.468, 0.935], [0.05, -0.455, 0.925], [0.17, -0.5, 0.845]], [0.012, 0.036, 0.034, 0.036, 0.012], 10), 0.045], [tube([[-0.15, -0.535, 0.845], [0, -0.632, 0.915], [0.15, -0.535, 0.845]], [0.014, 0.052, 0.014], 10), 0.05],
    [cut(0.05, el([0.93, -0.06, -0.02], [0.09, 0.22, 0.16]), el([1.02, -0.04, 0.05], [0.05, 0.13, 0.09])), 0.05], [cut(0.05, el([-0.93, -0.06, -0.02], [0.09, 0.22, 0.16]), el([-1.02, -0.04, 0.05], [0.05, 0.13, 0.09])), 0.05],
    [tube([[0, -0.55, -0.08], [0, -1.15, -0.2], [0, -1.75, -0.25]], [0.34, 0.29, 0.36], 6), 0.12]];
  const agiz = el([0, -0.545, 0.95], [0.115, 0.05, 0.24]), gz = [sph([0.37, 0.03, 0.585], 0.35), sph([-0.37, 0.03, 0.585], 0.35)];
  const F = (x, y, z) => { let d = yuz(x, y, z); for (const [f, k] of ek) d = smin(d, f(x, y, z), k); for (const [q, k] of [[agiz, 0.03], [gz[0], 0.05], [gz[1], 0.05]]) d = -smin(-d, q(x, y, z), k); return d; };
  ekle(kafa, mesh(F, [-1.12, -1.8, -1.12], [1.12, 1.2, 1.2], 0.018, (c, x, y, z) => {
    c.set('#f3bd9b'); const a = Math.abs(x); mix(c, '#e8735f', 0.55 * Math.exp(-(((a - 0.52) / 0.24) ** 2 + ((y + 0.27) / 0.17) ** 2)) * ss(0.2, 0.6, z)); mix(c, '#e0705c', 0.5 * Math.exp(-((x / 0.13) ** 2 + ((y + 0.2) / 0.1) ** 2)) * ss(0.8, 1, z)); mix(c, '#c9705f', 0.4 * ss(0.85, 1.0, a));
    if (z > 0.7) { const ly = y + 0.54, w = 0.19; const e = (x / w) ** 2 + ((ly) / 0.105) ** 2; mix(c, '#b83f45', ss(1.05, 0.8, e)); if (agiz(x, y, z) < 0.012) c.set('#3a0f16'); }
    mix(c, '#c0694f', 0.35 * Math.exp(-(((a - 0.37) / 0.36) ** 2 + ((y - 0.04) / 0.36) ** 2)) * ss(0.4, 0.8, z)); mix(c, '#b06a55', ss(-0.85, -1.2, y) * 0.45);
  }), mat({ vertexColors: true, roughness: 0.52, sheen: 0.35, sheenRoughness: 0.5, sheenColor: C('#ff9a80') }, 'ten', 0.0005));
  ekle(kafa, new THREE.SphereGeometry(0.1, 24, 16), mat({ color: '#3a0f16' })).position.set(0, -0.54, 0.78);
  const dis = ekle(kafa, new THREE.CapsuleGeometry(0.03, 0.15, 6, 16), mat({ color: '#fff6ea', roughness: 0.25 })); dis.rotation.z = Math.PI / 2; dis.position.set(0, -0.505, 0.862);
  const bak = [0.5, 0.1]; for (const s of [-1, 1]) kafa.add(goz(s * 0.37, bak, ['#b8763a', '#4a2412'], [0.72, 0.6]));
  // kaşlar: iç uçlar kalkık = korku
  ekle(kafa, mesh(uni(0.02, ...[-1, 1].map((s) => tube([[s * 0.13, 0.53, 0.93], [s * 0.3, 0.56, 0.9], [s * 0.5, 0.49, 0.81], [s * 0.66, 0.37, 0.69]], [0.03, 0.05, 0.043, 0.012], 14))), [-0.75, 0.3, 0.55], [0.75, 0.68, 1.05], 0.014), mat({ color: '#2a1512', roughness: 0.8 }, 'sac', 0.01));
  // saç: kabuk + yontulmuş tutamlar
  const tut = [], kab = cut(0.1, el([0, 0.24, -0.12], [1.02, 1.03, 1.03]), el([0, -0.32, 0.86], [0.86, 1.02, 0.72]), box([0, -1.35, 0.3], [2, 0.75, 1.2]));
  const yer = (a, b, r) => [Math.sin(a) * Math.cos(b) * r, 0.24 + Math.sin(b) * r, -0.12 + Math.cos(a) * Math.cos(b) * r];
  // arkaya taranan tutamlar (alından topuza)
  for (let i = 0; i < 26; i++) { const a = -2.0 + i * 4.0 / 25; const b0 = Math.abs(a) < 1 ? 0.5 + 0.1 * Math.cos(a * 3) : 0.5 - (Math.abs(a) - 1) * 0.75; tut.push(tube([yer(a, b0, 1.0), yer(a * 0.97, b0 + 0.35, 1.05), yer(a * 0.9, b0 + (1.35 - b0) * 0.65, 1.055), yer(a * 0.8 + 3.1 * 0.05 * Math.sign(a), 1.35, 1.02)], [0.03, 0.085, 0.085, 0.05], 8)); }
  for (let i = 0; i < 16; i++) { const a = 2.0 + i * 2.28 / 15; tut.push(tube([yer(a, -0.72, 0.93), yer(a, -0.2, 1.05), yer(a, 0.5, 1.06), yer(a, 1.3, 1.02)], [0.04, 0.09, 0.09, 0.05], 8)); }
  // perçem: ortadan yana ayrılan serbest tutamlar
  const per = (s, pts, r) => tut.push(tube(pts.map(([x, y, z]) => [s * x, y, z]), r, 12));
  per(1, [[-0.12, 1.16, 0.5], [0.2, 1.05, 0.86], [0.58, 0.72, 0.88], [0.86, 0.2, 0.66], [0.96, -0.3, 0.5]], [0.05, 0.12, 0.13, 0.08, 0.012]);
  per(1, [[-0.12, 1.14, 0.52], [0.12, 0.98, 0.95], [0.4, 0.66, 1.02], [0.62, 0.34, 0.95]], [0.05, 0.1, 0.085, 0.01]);
  per(-1, [[0.12, 1.16, 0.5], [0.38, 1.02, 0.76], [0.74, 0.62, 0.74], [0.94, 0.1, 0.56], [0.97, -0.5, 0.46], [0.86, -0.92, 0.52]], [0.05, 0.12, 0.12, 0.085, 0.06, 0.008]);
  per(-1, [[0.12, 1.14, 0.52], [0.3, 0.94, 0.92], [0.55, 0.6, 0.95], [0.8, 0.26, 0.78]], [0.05, 0.1, 0.08, 0.01]);
  per(1, [[0.9, 0.2, 0.36], [0.99, -0.25, 0.32], [0.95, -0.75, 0.36], [1.02, -1.12, 0.42]], [0.07, 0.065, 0.045, 0.006]);
  // dağınık topuz
  const T = [0.05, 1.42, -0.34]; const top = [sph(T, 0.36)]; for (let i = 0; i < 9; i++) { const o = i * 0.7, p = []; for (let j = 0; j <= 7; j++) { const t = o + j * 0.52, h = -0.26 + j * 0.075; const r = Math.sqrt(Math.max(0.02, 0.17 - h * h)) * 0.98; p.push([T[0] + Math.cos(t) * r, T[1] + h, T[2] + Math.sin(t) * r]); } top.push(tube(p, [0.05, 0.085, 0.08, 0.03], 12)); }
  for (const [a, b] of []) top.push(tube([[T[0] + Math.cos(a) * 0.3, T[1] + 0.2, T[2] + Math.sin(a) * 0.3], [T[0] + Math.cos(a) * 0.46, T[1] + 0.3, T[2] + Math.sin(a) * 0.4], [T[0] + Math.cos(a) * 0.68, T[1] + b, T[2] + Math.sin(a) * 0.5]], [0.045, 0.03, 0.005], 7));
  ekle(kafa, mesh(uni(0.035, kab, tut, top), [-1.25, -1.2, -1.3], [1.25, 2.05, 1.18], 0.026, (c, x, y, z) => { c.set('#3a1d18'); mix(c, '#7a3d22', 0.5 * ss(0.2, 1.5, y) + 0.25 * Math.sin(x * 21 + z * 13 + y * 3)); }), mat({ vertexColors: true, roughness: 0.5, sheen: 0.5, sheenRoughness: 0.4, sheenColor: C('#b0623c') }, 'sac', 0.0016));
  // kurdele (kırmızı tek vurgu) ve küpe
  const kur = ekle(kafa, new THREE.TorusGeometry(0.3, 0.055, 12, 40), mat({ color: '#c22a2a', roughness: 0.6 }, 'kumas', 0.001)); kur.position.set(0.03, 1.17, -0.27); kur.rotation.x = Math.PI / 2 - 0.12;
  for (const s of [-1, 1]) { const k = ekle(kafa, new THREE.SphereGeometry(0.045, 16, 12), mat({ color: '#e8b04a', metalness: 1, roughness: 0.25 })); k.position.set(s * 0.95, -0.31, 0.03); }
  kafa.scale.setScalar(0.172); kafa.position.set(0.004, 1.5, 0.02); kafa.rotation.set(0.03, 0.1, 0.075); g.add(kafa);

  // ---- gövde (metre) ----
  const kiv = (x, y, z) => 0.0035 * Math.sin(y * 46 + x * 22 + Math.sin(x * 30) * 1.3) * ss(0.12, 0.2, Math.abs(x)) + 0.003 * Math.sin(x * 40 + y * 18);
  const govde = uni(0.09, el([0, 1.03, -0.01], [0.185, 0.24, 0.115]), tube([[-0.15, 1.195, -0.02], [0, 1.225, -0.025], [0.15, 1.195, -0.02]], [0.062, 0.07, 0.062], 6), el([0, 0.74, 0], [0.205, 0.26, 0.14]));
  const kolA = tube([[-0.178, 1.185, -0.015], [-0.262, 1.06, 0.02], [-0.272, 0.92, 0.085], [-0.2, 0.862, 0.17], [-0.1, 0.862, 0.212]], [0.066, 0.063, 0.06, 0.053, 0.043], 14, 0.02), kolB = tube([[0.178, 1.185, -0.015], [0.262, 1.075, 0.02], [0.276, 0.94, 0.085], [0.215, 0.918, 0.175], [0.13, 0.943, 0.218]], [0.066, 0.063, 0.06, 0.053, 0.043], 14, 0.02);
  const bant = (a, b, r) => tube([a, b], [r, r], 2);
  const hirka0 = uni(0.03, govde, kolA, kolB, bant([-0.118, 0.861, 0.207], [-0.092, 0.862, 0.215], 0.047), bant([0.148, 0.937, 0.213], [0.122, 0.946, 0.221], 0.047));
  const yaka = uni(0.01, ...[-1, 1].map((s) => tube([[s * 0.075, 1.29, -0.07], [s * 0.088, 1.25, 0.02], [s * 0.066, 1.17, 0.092], [s * 0.034, 1.07, 0.122], [s * 0.03, 0.42, 0.15]], [0.02, 0.022, 0.021, 0.019, 0.018], 16)));
  const acik = (x, y, z) => Math.max(Math.abs(x) - (0.032 + Math.max(0, y - 1.07) * 0.3), 0.02 - z, 0.4 - y);
  ekle(g, mesh((x, y, z) => smin(Math.max(hirka0(x, y, z) + kiv(x, y, z), -acik(x, y, z), -(Math.hypot(x, z + 0.02) - 0.07) - Math.max(0, 1.2 - y)), yaka(x, y, z), 0.008), [-0.36, 0.55, -0.2], [0.36, 1.34, 0.3], 0.0058, (c, x, y) => { c.set('#d9962b'); mix(c, '#b06a1c', 0.4 * ss(1.0, 0.7, y)); }), mat({ vertexColors: true, roughness: 0.95, sheen: 1, sheenRoughness: 0.6, sheenColor: C('#ffcf7a') }, 'orgu', 0.0015));
  ekle(g, mesh(uni(0.02, (x, y, z) => govde(x, y, z) + 0.01, tube([[-0.06, 1.285, -0.05], [-0.062, 1.262, 0.015], [0, 1.225, 0.055], [0.062, 1.262, 0.015], [0.06, 1.285, -0.05]], [0.012, 0.012, 0.012], 12)), [-0.24, 0.6, -0.16], [0.24, 1.32, 0.18], 0.0085), mat({ color: '#efe3cd', roughness: 0.9 }, 'kumas', 0.0012));
  // defter
  const d = new THREE.Group(); d.position.set(0.0, 0.965, 0.185); d.rotation.set(-0.1, 0.03, 0.1); g.add(d);
  const kirmizi = mat({ color: '#a81d20', roughness: 0.42, clearcoat: 0.25, clearcoatRoughness: 0.5 }, 'deri', 0.0005);
  ekle(d, mesh(uni(0.004, box([0, 0, 0.021], [0.13, 0.172, 0.0045], 0.004), box([0, 0, -0.021], [0.13, 0.172, 0.0045], 0.004), tube([[-0.126, -0.17, 0], [-0.126, 0.17, 0]], [0.0245, 0.0245], 2), ...[-0.12, -0.05, 0.05, 0.12].map((y) => tube([[-0.13, y, 0.016], [-0.151, y, 0], [-0.13, y, -0.016]], [0.005, 0.006, 0.005], 6))), [-0.17, -0.2, -0.04], [0.145, 0.2, 0.04], 0.0032), kirmizi);
  ekle(d, new THREE.BoxGeometry(0.242, 0.33, 0.036), mat({ roughness: 0.95, map: tuval(256, 256, (c) => { c.fillStyle = '#e8d5a8'; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 256; i += 3) { c.fillStyle = `rgba(110,75,35,${R(0.05, 0.4)})`; c.fillRect(0, i, 256, 1.4); } }) })).position.x = 0.004;
  const et = ekle(d, new THREE.PlaneGeometry(0.165, 0.088), mat({ roughness: 0.85, map: tuval(1024, 546, (c, w, h) => { const q = c.createRadialGradient(512, 273, 100, 512, 273, 620); q.addColorStop(0, '#f8eccb'); q.addColorStop(1, '#cfae73'); c.fillStyle = q; c.fillRect(0, 0, w, h); c.strokeStyle = '#5a1a12'; c.lineWidth = 9; c.strokeRect(32, 32, w - 64, h - 64); c.lineWidth = 3; c.strokeRect(50, 50, w - 100, h - 100); c.fillStyle = '#3c120e'; c.textAlign = 'center'; c.font = '800 172px Baloo'; c.fillText('VERESİYE', 512, 262, 860); c.font = '800 128px Baloo'; c.fillText('DEFTERİ', 512, 426, 800); }) })); et.position.set(0.012, 0.1, 0.0262);
  for (const s of [-1, 1]) for (const y of [-1, 1]) { const k = ekle(d, new THREE.SphereGeometry(0.0065, 12, 8), mat({ color: '#d9a441', metalness: 1, roughness: 0.3 })); k.position.set(0.012 + s * 0.112, y * 0.156, 0.025); k.scale.z = 0.5; }
  // eller
  const tm = mat({ vertexColors: true, roughness: 0.5, sheen: 0.4, sheenColor: C('#ff9a80') }, 'ten', 0.0001), eg = el5();
  const e1 = ekle(g, eg, tm); e1.position.set(-0.03, 0.862, 0.236); e1.rotation.set(0.05, 0.08, 0.05); e1.scale.setScalar(1.04);
  const e2 = ekle(g, eg.clone().scale(-1, 1, 1), tm); { const ix = e2.geometry.index.array; for (let i = 0; i < ix.length; i += 3) [ix[i], ix[i + 1]] = [ix[i + 1], ix[i]]; } e2.position.set(0.06, 0.948, 0.242); e2.rotation.set(0.05, -0.06, -0.04); e2.scale.setScalar(1.04);
  return { grup: g, kafa };
}

export function tahsildar() {
  const g = new THREE.Group(), siyah = mat({ color: '#1a1c2a', roughness: 0.75, sheen: 0.5, sheenColor: C('#5a78a8') }, 'kumas', 0.0008);
  const kat = (x, y, z) => 0.012 * Math.sin(Math.atan2(x, z) * 9 + 1) * ss(1.2, 0.2, y);
  const govde = uni(0.12, el([0, 1.3, 0], [0.235, 0.36, 0.15]), tube([[-0.19, 1.55, -0.01], [0, 1.6, -0.02], [0.19, 1.55, -0.01]], [0.07, 0.08, 0.07], 5), tube([[0, 1.15, 0], [0, 0.6, 0], [0, 0.12, 0.01]], [0.17, 0.23, 0.29], 5));
  const kol = [tube([[-0.23, 1.53, 0], [-0.31, 1.25, 0], [-0.32, 0.98, 0.03]], [0.078, 0.07, 0.062], 8), tube([[0.23, 1.53, 0], [0.33, 1.3, 0.02], [0.27, 1.14, 0.19], [0.2, 1.2, 0.26]], [0.078, 0.07, 0.062, 0.055], 10)];
  const on = uni(0.02, ...[-1, 1].map((s) => tube([[s * 0.1, 1.72, -0.05], [s * 0.135, 1.64, 0.07], [s * 0.1, 1.45, 0.16], [s * 0.02, 1.22, 0.155]], [0.035, 0.045, 0.045, 0.012], 12)));
  ekle(g, mesh((x, y, z) => Math.max(smin(uni(0.05, govde, kol)(x, y, z) + kat(x, y, z), on(x, y, z), 0.012), 0.06 - y), [-0.45, 0.03, -0.36], [0.45, 1.8, 0.36], 0.0135), siyah);
  for (const y of [1.12, 0.97, 0.82]) { const d = ekle(g, new THREE.CylinderGeometry(0.015, 0.015, 0.01, 20), mat({ color: '#caa04a', metalness: 1, roughness: 0.3 })); d.rotation.x = Math.PI / 2; d.position.set(0.05, y, 0.2); }
  // yüz: uzun, kemikli
  const y0 = 1.83; ekle(g, mesh(uni(0.05, el([0, y0, 0], [0.098, 0.13, 0.11]), el([0, y0 - 0.1, 0.03], [0.058, 0.075, 0.07]), tube([[0, y0 + 0.02, 0.1], [0, y0 - 0.035, 0.135]], [0.013, 0.02], 3), sph([-0.06, y0 - 0.03, 0.06], 0.035), sph([0.06, y0 - 0.03, 0.06], 0.035), tube([[0, 1.75, -0.01], [0, 1.6, -0.02]], [0.055, 0.06], 2)), [-0.14, 1.55, -0.15], [0.14, 2, 0.18], 0.007, (c, x, y) => { c.set('#8e94a6'); mix(c, '#4a4458', ss(1.86, 1.95, y)); }), mat({ vertexColors: true, roughness: 0.6 }, 'ten', 0.001));
  const kt = tuval(256, 256, (c) => { const q = c.createRadialGradient(128, 128, 20, 128, 128, 128); q.addColorStop(0, '#fff6cf'); q.addColorStop(1, '#ffb52e'); c.fillStyle = q; c.beginPath(); c.arc(128, 128, 126, 0, 7); c.fill(); c.strokeStyle = '#3a1a00'; c.lineCap = 'round'; for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; c.lineWidth = 9; c.beginPath(); c.moveTo(128 + Math.cos(a) * 98, 128 + Math.sin(a) * 98); c.lineTo(128 + Math.cos(a) * 112, 128 + Math.sin(a) * 112); c.stroke(); } c.lineWidth = 16; c.beginPath(); c.moveTo(122, 70); c.lineTo(128, 128); c.lineTo(126, 34); c.stroke(); });
  const isik = (r) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 40), new THREE.MeshBasicMaterial({ map: kt })); m.material.color.setScalar(2.6); return m; };
  for (const s of [-1, 1]) { const e = isik(0.0215); e.position.set(s * 0.04, y0 + 0.012, 0.109); e.rotation.y = s * 0.2; g.add(e); }
  ekle(g, mesh(tube([[-0.04, y0 - 0.092, 0.092], [0.005, y0 - 0.1, 0.104], [0.05, y0 - 0.075, 0.088]], [0.003, 0.005, 0.002], 8), [-0.06, y0 - 0.12, 0.07], [0.07, y0 - 0.05, 0.12], 0.0025), mat({ color: '#1a0d14' }));
  // fötr şapka
  const sap = (p) => ekle(g, new THREE.LatheGeometry(p.map((q) => new THREE.Vector2(...q)), 64), siyah);
  const ke = sap([[0.0, 0.205], [0.04, 0.2], [0.075, 0.215], [0.1, 0.19], [0.112, 0.1], [0.122, 0.02], [0.14, 0.004], [0.205, 0.0], [0.232, 0.012], [0.236, 0.02], [0.2, 0.012], [0.12, 0.016]]); ke.material = siyah.clone(); ke.material.side = THREE.DoubleSide; ke.position.set(0, y0 + 0.055, -0.005); ke.rotation.set(0.1, 0, -0.07); { const p = ke.geometry.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = Math.hypot(x, z); if (r > 0.13) p.setY(i, y - Math.max(0, z) * 0.18 + Math.abs(x) * 0.12); else if (y > 0.12) { p.setX(i, x * (z > 0 ? 0.78 : 0.95)); p.setY(i, y - 0.03 * Math.exp(-((x / 0.03) ** 2))); } } ke.geometry.computeVertexNormals(); }
  const sr = ekle(g, new THREE.CylinderGeometry(0.119, 0.126, 0.042, 48, 1, true), mat({ color: '#9c1a1e', roughness: 0.5 })); sr.position.set(0, y0 + 0.092, -0.005); sr.rotation.copy(ke.rotation);
  // eldivenli elde asılı köstekli saat
  const ed = mat({ color: '#2a1a1c', roughness: 0.45 }, 'deri', 0.001), eg = el5(); eg.deleteAttribute('color'); const el1 = ekle(g, eg, ed); el1.position.set(0.17, 1.235, 0.29); el1.rotation.set(0.4, 0.2, 2.6); el1.scale.setScalar(1.15); const el2 = ekle(g, eg, ed); el2.position.set(-0.325, 0.9, 0.035); el2.rotation.set(0, 1.2, -1.5); el2.scale.setScalar(1.2);
  const altin = mat({ color: '#e0a83c', metalness: 1, roughness: 0.22 }); for (let i = 0; i < 9; i++) { const z = ekle(g, new THREE.TorusGeometry(0.008, 0.0022, 8, 16), altin); z.position.set(0.12, 1.2 - i * 0.0135, 0.31); z.rotation.y = i % 2 ? Math.PI / 2 : 0; }
  const sa = ekle(g, new THREE.TorusGeometry(0.043, 0.008, 16, 48), altin); sa.position.set(0.12, 1.03, 0.31); const ka = isik(0.041); ka.material.color.setScalar(1.7); ka.position.set(0.12, 1.03, 0.312); g.add(ka);
  return { grup: g };
}
