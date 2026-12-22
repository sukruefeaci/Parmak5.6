// Three.js üstünde küçük 2D çizim motoru: dolgu, geçiş, tarama, kontur, kırpma.
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
export const W = 1080, H = 1920;
export const scene = new THREE.Scene();
let order = 0, clipId = 0, clip = 0;
const loader = new SVGLoader();
const V = (p) => new THREE.Vector2(p[0], p[1]);
const col = (c) => { const n = parseInt(c.slice(1), 16); return new THREE.Vector3((n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255); };
const vert = `varying vec2 p; varying vec2 vUv; void main(){ p=position.xy; vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`;
const frag = `varying vec2 p; uniform int mode; uniform vec2 a,b; uniform vec3 c[4]; uniform float s[4]; uniform float al[4]; uniform float alpha;
void main(){
  float t = mode==1 ? length((p-a)/b) : dot(p-a,b-a)/max(dot(b-a,b-a),1e-4);
  vec3 k=c[0]; float o=al[0];
  for(int i=1;i<4;i++){ float f=clamp((t-s[i-1])/max(s[i]-s[i-1],1e-4),0.,1.); k=mix(k,c[i],f); o=mix(o,al[i],f);}
  if(mode==2){ // tarama: a'da kalın, b'ye doğru incelip biten çizgiler
    float w=(1.-clamp(t,0.,1.))*.62; vec2 d=normalize(vec2(1.,.62));
    float u=dot(p,d)/13.+sin(dot(p,vec2(-d.y,d.x))*.018)*.35; float f=abs(fract(u)-.5)*2.; float e=fwidth(u)*2.;
    o*=smoothstep(1.-w-e,1.-w+e,f)*step(.02,w); }
  gl_FragColor=vec4(k,o*alpha); }`;
function material(paint, alpha = 1, blend) {
  let g = typeof paint === 'string' ? { c: [paint] } : paint;
  const n = g.c.length, pick = (arr, i, d) => (arr ? arr[Math.min(i, arr.length - 1)] : d);
  const ix = [0, 1, 2, 3];
  return new THREE.ShaderMaterial({
    vertexShader: vert, fragmentShader: frag, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide,
    blending: blend === 'add' ? THREE.AdditiveBlending : THREE.NormalBlending,
    uniforms: {
      mode: { value: g.r ? 1 : g.hatch ? 2 : 0 }, a: { value: V(g.a || [0, 0]) }, b: { value: V(g.r || g.b || [0, 1]) },
      c: { value: ix.map((i) => col(pick(g.c, i))) }, s: { value: ix.map((i) => (g.s ? (i < g.s.length ? g.s[i] : 9 + i) : i < n ? i / Math.max(n - 1, 1) : 9 + i)) },
      al: { value: ix.map((i) => pick(g.al, i, 1)) }, alpha: { value: alpha },
    },
  });
}
function add(geo, mat) {
  if (clip) { mat.stencilWrite = true; mat.stencilRef = clip; mat.stencilFunc = THREE.EqualStencilFunc; }
  const m = new THREE.Mesh(geo, mat); m.renderOrder = order++; m.frustumCulled = false; scene.add(m); return m;
}
const paths = (d) => loader.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`).paths[0];
const geoOf = (d) => new THREE.ShapeGeometry(paths(d).toShapes(), 28);
export const fill = (d, paint, alpha, blend) => add(geoOf(d), material(paint, alpha, blend));
export function stroke(d, color, width, alpha = 1) {
  const st = SVGLoader.getStrokeStyle(width, color, 'round', 'round', 4);
  for (const s of paths(d).subPaths) { const g = SVGLoader.pointsToStroke(s.getPoints(28), st); if (g) add(g, material(color, alpha)); }
}
// uçları incelen fırça çizgisi
export function ink(d, color, width, alpha = 1) {
  for (const s of paths(d).subPaths) {
    const q = s.getSpacedPoints(48), pos = [], idx = [];
    q.forEach((p, i) => {
      const a = q[Math.max(i - 1, 0)], b = q[Math.min(i + 1, 48)], l = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const w = (width / 2) * Math.pow(Math.sin(Math.PI * (0.04 + 0.92 * i / 48)), 0.6);
      const nx = -(b.y - a.y) / l * w, ny = (b.x - a.x) / l * w;
      pos.push(p.x + nx, p.y + ny, 0, p.x - nx, p.y - ny, 0);
      if (i) idx.push(2 * i - 2, 2 * i - 1, 2 * i, 2 * i - 1, 2 * i + 1, 2 * i);
    });
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
    add(g, material(color, alpha));
  }
}
export function clipped(d, fn) {
  const m = material('#000000'); clip = 0; const id = ++clipId; if (id > 255) throw Error('çok fazla kırpma');
  Object.assign(m, { colorWrite: false, stencilWrite: true, stencilRef: id, stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp });
  add(geoOf(d), m); clip = id; fn(); clip = 0;
}
export const poly = (pts) => 'M' + pts.map((p) => p.map((v) => v.toFixed(2)).join(' ')).join('L') + 'Z';
export const ell = (x, y, rx, ry = rx) => `M${x - rx} ${y}A${rx} ${ry} 0 1 0 ${x + rx} ${y}A${rx} ${ry} 0 1 0 ${x - rx} ${y}Z`;
export function smooth(pts, closed = true) {
  const c = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], 0)), closed, 'centripetal');
  return c.getPoints(pts.length * 10).map((p, i) => (i ? 'L' : 'M') + p.x.toFixed(2) + ' ' + p.y.toFixed(2)).join('') + (closed ? 'Z' : '');
}
// merkez çizgisi + yarıçaplardan organik uzuv; ucu yuvarlak
export function limb(center, radii, capStart = false) {
  const c = new THREE.CatmullRomCurve3(center.map((p) => new THREE.Vector3(p[0], p[1], 0)), false, 'centripetal');
  const rc = new THREE.CatmullRomCurve3(radii.map((r, i) => new THREE.Vector3(i, r, 0)));
  const N = 50, L = [], R = [];
  const cap = (p, t, r, s) => { const o = [], a = Math.atan2(t.y, t.x); for (let i = 1; i < 16; i++) { const k = a + s * (Math.PI / 2 - Math.PI * i / 16) + (s < 0 ? Math.PI : 0) * 0; o.push([p.x + Math.cos(k) * r, p.y + Math.sin(k) * r]); } return o; };
  for (let i = 0; i <= N; i++) { const t = i / N, p = c.getPoint(t), g = c.getTangent(t), r = rc.getPoint(t).y; L.push([p.x - g.y * r, p.y + g.x * r]); R.push([p.x + g.y * r, p.y - g.x * r]); }
  const end = cap(c.getPoint(1), c.getTangent(1), radii.at(-1), 1);
  const st = capStart ? cap(c.getPoint(0), c.getTangent(0).negate(), radii[0], 1) : [];
  return poly([...L, ...end, ...R.reverse(), ...st]);
}
// canvas dokusunu herhangi bir yüzeye oturt
export function tex(w, h, draw, map, n = 14, alpha = 1) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(cv); t.anisotropy = 8; t.generateMipmaps = true;
  const g = new THREE.PlaneGeometry(1, 1, n, n), p = g.attributes.position, u = g.attributes.uv;
  for (let i = 0; i < p.count; i++) { const [x, y] = map(u.getX(i), 1 - u.getY(i)); p.setXYZ(i, x, y, 0); }
  add(g, new THREE.ShaderMaterial({ uniforms: { t: { value: t }, alpha: { value: alpha } }, vertexShader: vert, fragmentShader: `varying vec2 vUv; uniform sampler2D t; uniform float alpha; void main(){ gl_FragColor=texture2D(t,vUv); gl_FragColor.a*=alpha; }`, transparent: true, depthTest: false, side: THREE.DoubleSide }));
}
export function grain(k) {
  add(new THREE.ShapeGeometry(new THREE.Shape([V([0, 0]), V([W, 0]), V([W, H]), V([0, H])])), new THREE.ShaderMaterial({
    vertexShader: vert, transparent: true, depthTest: false, side: THREE.DoubleSide,
    fragmentShader: `varying vec2 p; float h(vec2 q){ return fract(sin(dot(floor(q),vec2(12.9898,78.233)))*43758.5453);} void main(){ float n=h(p*1.0)*.6+h(p*.5+7.)*.4; gl_FragColor=vec4(vec3(step(.5,n)),abs(n-.5)*${k.toFixed(3)}); }`,
  }));
}
export function render() {
  const r = new THREE.WebGLRenderer({ antialias: true, stencil: true, preserveDrawingBuffer: true });
  r.setPixelRatio(2); r.setSize(W, H, false); r.outputColorSpace = THREE.LinearSRGBColorSpace; document.body.appendChild(r.domElement);
  const cam = new THREE.OrthographicCamera(0, W, 0, H, -10, 10); r.render(scene, cam);
}
