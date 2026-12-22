// Mesafe alanıyla yoğurma: yumuşak birleşen hacimler -> three.js geometrisi
import * as THREE from 'three';
const { min, max, abs, sqrt, hypot } = Math;
export const smin = (a, b, k) => { if (k <= 0) return min(a, b); const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * 0.25; };
export const smax = (a, b, k) => -smin(-a, -b, k);
export const sph = (c, r) => (x, y, z) => hypot(x - c[0], y - c[1], z - c[2]) - r;
export const el = (c, r) => (x, y, z) => { x -= c[0]; y -= c[1]; z -= c[2]; const a = hypot(x / r[0], y / r[1], z / r[2]), b = hypot(x / r[0] ** 2, y / r[1] ** 2, z / r[2] ** 2); return b < 1e-6 ? -min(...r) : a * (a - 1) / b; };
export const box = (c, h, r = 0) => (x, y, z) => { x = abs(x - c[0]) - h[0] + r; y = abs(y - c[1]) - h[1] + r; z = abs(z - c[2]) - h[2] + r; return hypot(max(x, 0), max(y, 0), max(z, 0)) + min(max(x, y, z), 0) - r; };
const seg = (a, b, ra, rb) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = d[0] ** 2 + d[1] ** 2 + d[2] ** 2 || 1e-9; return (x, y, z) => { const px = x - a[0], py = y - a[1], pz = z - a[2], t = min(1, max(0, (px * d[0] + py * d[1] + pz * d[2]) / L)); return hypot(px - d[0] * t, py - d[1] * t, pz - d[2] * t) - ra - (rb - ra) * t; }; };
// eğri boyunca değişen kalınlık
export function tube(pts, rad, n = 8, k = 0) {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, 'centripetal'), P = [], Q = [];
  for (let i = 0; i <= n; i++) { const t = i / n, f = t * (rad.length - 1), j = min(rad.length - 2, Math.floor(f)); P.push(c.getPoint(t).toArray()); Q.push(rad[j] + (rad[j + 1] - rad[j]) * (f - j)); }
  const S = []; for (let i = 0; i < n; i++) S.push(seg(P[i], P[i + 1], Q[i], Q[i + 1]));
  const m = P.reduce((a, p) => [a[0] + p[0] / (n + 1), a[1] + p[1] / (n + 1), a[2] + p[2] / (n + 1)], [0, 0, 0]), R = max(...P.map((p, i) => hypot(p[0] - m[0], p[1] - m[1], p[2] - m[2]) + Q[i]));
  const f = (x, y, z) => { let d = 1e9; for (const s of S) d = k ? smin(d, s(x, y, z), k) : min(d, s(x, y, z)); return d; };
  f.sinir = [m, R]; return f;
}
export const uni = (k, ...f) => { const F = f.flat(); return (x, y, z) => { let d = 1e9; for (const g of F) { if (g.sinir) { const [m, R] = g.sinir; if (hypot(x - m[0], y - m[1], z - m[2]) - R > d + k) continue; } d = smin(d, g(x, y, z), k); } return d; }; };
export const cut = (k, a, ...b) => (x, y, z) => { let d = a(x, y, z); for (const g of b) d = smax(d, -g(x, y, z), k); return d; };
export const inter = (k, a, b) => (x, y, z) => smax(a(x, y, z), b(x, y, z), k);

export function mesh(f, lo, hi, h, renk) {
  const n = [0, 1, 2].map((i) => Math.ceil((hi[i] - lo[i]) / h) + 1), [nx, ny, nz] = n, D = new Float32Array(nx * ny * nz).fill(1), id = (i, j, k) => i + nx * (j + ny * k), B = 6;
  for (let K = 0; K < nz; K += B) for (let J = 0; J < ny; J += B) for (let I = 0; I < nx; I += B) {
    const c = f(lo[0] + (I + B / 2) * h, lo[1] + (J + B / 2) * h, lo[2] + (K + B / 2) * h), kaba = abs(c) > B * h * 1.9;
    for (let k = K; k < min(K + B, nz); k++) for (let j = J; j < min(J + B, ny); j++) for (let i = I; i < min(I + B, nx); i++) D[id(i, j, k)] = kaba ? c : f(lo[0] + i * h, lo[1] + j * h, lo[2] + k * h);
  }
  const V = new Int32Array(nx * ny * nz).fill(-1), pos = [], idx = [];
  const E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    const v = []; let m = 0; for (let q = 0; q < 8; q++) { v[q] = D[id(i + (q & 1), j + ((q >> 1) & 1), k + (q >> 2))]; if (v[q] < 0) m++; } if (!m || m === 8) continue;
    let s = [0, 0, 0], c = 0; for (const [a, b] of E) if ((v[a] < 0) !== (v[b] < 0)) { const t = v[a] / (v[a] - v[b]); for (let q = 0; q < 3; q++) { const A = (a >> q) & 1, C = (b >> q) & 1; s[q] += A + (C - A) * t; } c++; }
    V[id(i, j, k)] = pos.length / 3; pos.push(lo[0] + (i + s[0] / c) * h, lo[1] + (j + s[1] / c) * h, lo[2] + (k + s[2] / c) * h);
  }
  const q4 = (a, b, c, d, fl) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; fl ? idx.push(a, b, c, a, c, d) : idx.push(a, c, b, a, d, c); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const a = D[id(i, j, k)] < 0;
    if (a !== D[id(i + 1, j, k)] < 0) q4(V[id(i, j - 1, k - 1)], V[id(i, j, k - 1)], V[id(i, j, k)], V[id(i, j - 1, k)], a);
    if (a !== D[id(i, j + 1, k)] < 0) q4(V[id(i - 1, j, k - 1)], V[id(i - 1, j, k)], V[id(i, j, k)], V[id(i, j, k - 1)], a);
    if (a !== D[id(i, j, k + 1)] < 0) q4(V[id(i - 1, j - 1, k)], V[id(i, j - 1, k)], V[id(i, j, k)], V[id(i - 1, j, k)], a);
  }
  const N = new Float32Array(pos.length), e = h * 0.6, C = renk ? new Float32Array(pos.length) : null, col = new THREE.Color();
  for (let p = 0; p < pos.length; p += 3) {
    const [x, y, z] = [pos[p], pos[p + 1], pos[p + 2]], a = f(x + e, y, z) - f(x - e, y, z), b = f(x, y + e, z) - f(x, y - e, z), c = f(x, y, z + e) - f(x, y, z - e), l = sqrt(a * a + b * b + c * c) || 1;
    N[p] = a / l; N[p + 1] = b / l; N[p + 2] = c / l; if (C) { renk(col, x, y, z); C[p] = col.r; C[p + 1] = col.g; C[p + 2] = col.b; }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(N, 3)); if (C) g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setIndex(idx); return g;
}
