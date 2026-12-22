// Kâğıt tiyatrosu motoru: her şekil bir yükseklikte duran kâğıt; gölge tek geçişte yükseklik haritasından hesaplanır.
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
export const W = 1080, H = 1920;
export const scene = new THREE.Scene();
const loader = new SVGLoader(); let order = 0, clip = 0, M = new THREE.Matrix4(), Y = 0, tohum = 1;
const col = (c) => { if (c.length === 4) c = '#' + [...c.slice(1)].map((x) => x + x).join(''); const n = parseInt(c.slice(1), 16); return new THREE.Vector3((n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255).multiplyScalar(1); };
const V2 = (p) => new THREE.Vector2(p[0], p[1]);
const vert = 'out vec2 p; out vec2 vU; void main(){ p=position.xy; vU=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }';
const frag = `layout(location=0) out vec4 oC; layout(location=1) out vec4 oH; in vec2 p; in vec2 vU; uniform int mode; uniform vec2 a,b; uniform vec3 c[4]; uniform float s[4],al[4]; uniform float alpha,yuk,em,id,sheet; uniform sampler2D t;
void main(){ if(mode==3){ vec4 k=texture(t,vU); oC=vec4(k.rgb/max(k.a,.001),k.a*alpha); oH=vec4(0.); return; }
 float q=mode==1?length((p-a)/b):dot(p-a,b-a)/max(dot(b-a,b-a),1e-4); vec3 k=c[0]; float o=al[0]; for(int i=1;i<4;i++){ float f=clamp((q-s[i-1])/max(s[i]-s[i-1],1e-4),0.,1.); k=mix(k,c[i],f); o=mix(o,al[i],f);} oC=vec4(k,o*alpha); oH=vec4(yuk,em,id,sheet); }`;
function mat(paint, { alpha = 1, y = 0, em = 0, sheet = 0, tex = null } = {}) {
  const g = typeof paint === 'string' ? { c: [paint] } : paint, n = Math.max(g.c.length, g.al ? g.al.length : 1), I = [0, 1, 2, 3], pk = (r, i, d) => (r ? r[Math.min(i, r.length - 1)] : d);
  return new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: vert, fragmentShader: frag, transparent: true, depthTest: false, depthWrite: false, side: 2, uniforms: { mode: { value: tex ? 3 : g.r ? 1 : 0 }, a: { value: V2(g.a || [0, 0]) }, b: { value: V2(g.r || g.b || [0, 1]) }, c: { value: I.map((i) => col(pk(g.c, i))) }, s: { value: I.map((i) => (g.s && i < g.s.length ? g.s[i] : i < n && !g.s ? i / Math.max(n - 1, 1) : 9 + i)) }, al: { value: I.map((i) => pk(g.al, i, 1)) }, alpha: { value: alpha }, yuk: { value: y }, em: { value: em }, id: { value: (tohum++ * 0.618) % 1 }, sheet: { value: sheet }, t: { value: tex } } });
}
function add(geo, m) { if (clip) { m.stencilWrite = true; m.stencilRef = clip; m.stencilFunc = THREE.EqualStencilFunc; } const o = new THREE.Mesh(geo, m); o.renderOrder = order++; o.frustumCulled = false; o.matrixAutoUpdate = false; o.matrix.copy(M); scene.add(o); return o; }
const yol = (d) => loader.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}"/></svg>`).paths[0], geo = (d) => new THREE.ShapeGeometry(yol(d).toShapes(), 32);
export const at = (x, y, s, r, fn) => { const o = M; M = o.clone().multiply(new THREE.Matrix4().makeTranslation(x, y, 0)).multiply(new THREE.Matrix4().makeRotationZ(r)).multiply(new THREE.Matrix4().makeScale(...(Array.isArray(s) ? s : [s, s]), 1)); fn(); M = o; };
export const taban = (y, fn) => { const o = Y; Y = y; fn(); Y = o; };
// K: kâğıt parça (h: tabandan yükseklik), B: kâğıda sürülmüş boya, C: ince çizgi
export const K = (d, paint, h = 0, o = {}) => add(geo(d), mat(paint, { y: Y + h, em: o.em || 0, sheet: 1 }));
export const B = (d, paint, alpha = 1) => add(geo(d), mat(paint, { alpha }));
export function C(d, color, w, alpha = 1, h = null) { for (const s of yol(d).subPaths) { const q = s.getSpacedPoints(40), ps = [], ix = []; q.forEach((p, i) => { const a = q[Math.max(i - 1, 0)], b = q[Math.min(i + 1, 40)], l = Math.hypot(b.x - a.x, b.y - a.y) || 1, r = (w / 2) * Math.pow(Math.sin(Math.PI * (0.05 + 0.9 * i / 40)), 0.55), nx = -(b.y - a.y) / l * r, ny = (b.x - a.x) / l * r; ps.push(p.x + nx, p.y + ny, 0, p.x - nx, p.y - ny, 0); if (i) ix.push(2 * i - 2, 2 * i - 1, 2 * i, 2 * i - 1, 2 * i + 1, 2 * i); }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(ps, 3)); g.setIndex(ix); add(g, mat(color, h === null ? { alpha } : { alpha, y: Y + h, sheet: 1 })); } }
export function ic(d, fn) { const g = geo(d), b = clip, yaz = (r, op) => { const m = mat('#000000'); clip = 0; Object.assign(m, { colorWrite: false, stencilWrite: true, stencilRef: r, stencilFunc: THREE.EqualStencilFunc, stencilZPass: op }); add(g, m); }; yaz(b, THREE.IncrementStencilOp); clip = b + 1; fn(); yaz(b + 1, THREE.DecrementStencilOp); clip = b; }
export function yaziBas(w, h, cw, ch, f, alpha = 1) { const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch; f(cv.getContext('2d'), cw, ch); const t = new THREE.CanvasTexture(cv); t.anisotropy = 8; t.flipY = false; const g = new THREE.PlaneGeometry(w, h); return add(g, mat('#000000', { tex: t, alpha })); }
export const poly = (a) => 'M' + a.map((p) => p.map((v) => v.toFixed(2)).join(' ')).join('L') + 'Z';
export const rect = (x, y, w, h) => poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);
export const rr = (x, y, w, h, r) => `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;
export const ell = (x, y, rx, ry = rx) => `M${x - rx} ${y}A${rx} ${ry} 0 1 0 ${x + rx} ${y}A${rx} ${ry} 0 1 0 ${x - rx} ${y}Z`;
export function smooth(p, kapali = true) { const c = new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(q[0], q[1], 0)), kapali, 'centripetal'); return c.getPoints(p.length * 12).map((q, i) => (i ? 'L' : 'M') + q.x.toFixed(2) + ' ' + q.y.toFixed(2)).join('') + (kapali ? 'Z' : ''); }
export function limb(ct, rad, bas = false) { const c = new THREE.CatmullRomCurve3(ct.map((p) => new THREE.Vector3(p[0], p[1], 0)), false, 'centripetal'), rc = new THREE.CatmullRomCurve3(rad.map((r, i) => new THREE.Vector3(i, r, 0))), L = [], R = []; const kp = (p, t, r) => { const o = [], a = Math.atan2(t.y, t.x); for (let i = 1; i < 16; i++) { const k = a + Math.PI / 2 - Math.PI * i / 16; o.push([p.x + Math.cos(k) * r, p.y + Math.sin(k) * r]); } return o; }; for (let i = 0; i <= 50; i++) { const p = c.getPoint(i / 50), g = c.getTangent(i / 50), r = rc.getPoint(i / 50).y; L.push([p.x - g.y * r, p.y + g.x * r]); R.push([p.x + g.y * r, p.y - g.x * r]); } return poly([...L, ...kp(c.getPoint(1), c.getTangent(1), rad.at(-1)), ...R.reverse(), ...(bas ? kp(c.getPoint(0), c.getTangent(0).negate(), rad[0]) : [])]); }

export function render(S, lamba) {
  const w = W * S, h = H * S, ren = new THREE.WebGLRenderer({ preserveDrawingBuffer: true }); ren.setSize(w, h, false); ren.outputColorSpace = THREE.LinearSRGBColorSpace; document.body.appendChild(ren.domElement);
  const G = new THREE.WebGLRenderTarget(w, h, { count: 2, type: THREE.HalfFloatType, samples: 4, stencilBuffer: true }), cam = new THREE.OrthographicCamera(0, W, 0, H, -10, 10); ren.setClearColor(0, 1); ren.setRenderTarget(G); ren.clear(); ren.render(scene, cam);
  const b1 = new THREE.WebGLRenderTarget(270, 480, { type: THREE.HalfFloatType }), b2 = b1.clone(), Is = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType }), U = { tC: { value: G.textures[0] }, tH: { value: G.textures[1] }, tB: { value: null }, tL: { value: Is.texture }, lam: { value: V2(lamba) }, yon: { value: new THREE.Vector2() } };
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), qs = new THREE.Scene(); q.frustumCulled = false; qs.add(q);
  const bas = `varying vec2 u; uniform sampler2D tC,tH,tB,tL; uniform vec2 lam,yon; float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);} vec4 hh(vec2 p){return texture2D(tH,vec2(p.x/1080.,1.-p.y/1920.));}`;
  const gec = (k, t) => { q.material = new THREE.ShaderMaterial({ vertexShader: 'varying vec2 u; void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: bas + k, uniforms: U, depthTest: false }); ren.setRenderTarget(t); ren.render(qs, new THREE.Camera()); };
  // gölge + temas karartması
  gec(`void main(){ vec2 p=vec2(u.x*1080.,(1.-u.y)*1920.); float h0=hh(p).x; vec2 d=lam-p; float L=length(d); d/=max(L,1.); d=normalize(d+vec2(-.35,-.25)); float eg=.62, o=0., j=hs(gl_FragCoord.xy); for(int i=0;i<56;i++){ float f=(float(i)+j)/56.; float t=2.+330.*f*f; float dh=hh(p+d*t).x-h0-eg*t; o=max(o,smoothstep(0.,1.,(dh+t*.10)/(2.+t*.30))); }
    float a=0.; for(int i=0;i<40;i++){ float r=sqrt((float(i)+.5)/40.),k=float(i)*2.39996+j*6.28; vec2 s=vec2(cos(k),sin(k))*r*46.; a+=clamp((hh(p+s).x-h0)/34.,0.,1.)*(1.-r*.6); } gl_FragColor=vec4(o,a/40.,0.,1.); }`, Is);
  gec(`void main(){ vec2 p=vec2(u.x*1080.,(1.-u.y)*1920.); vec4 h=hh(p); vec3 c=texture2D(tC,u).rgb; gl_FragColor=vec4(c*c*smoothstep(.35,1.,h.y),1.); }`, b1);
  for (const s of [1, 2, 4]) { for (const [t, y, a] of [[b2, [s / 270, 0], b1], [b1, [0, s / 480], b2]]) { U.yon.value.set(...y); U.tB.value = a.texture; gec('void main(){ vec3 c=vec3(0.); float w=0.; for(int i=-14;i<=14;i++){ float k=exp(-float(i*i)/70.); c+=texture2D(tB,u+yon*float(i)).rgb*k; w+=k; } gl_FragColor=vec4(c/w,1.); }', t); } }
  U.tB.value = b1.texture;
  gec(`void main(){ vec2 p=vec2(u.x*1080.,(1.-u.y)*1920.); vec4 h=hh(p); vec3 c=texture2D(tC,u).rgb; c=pow(c,vec3(2.2));
    vec2 sh=vec2(0.); float w=0.; for(int i=-2;i<=2;i++)for(int j=-2;j<=2;j++){ vec2 k=vec2(i,j)*1.5; vec4 q=hh(p+k); float g=exp(-abs(q.x-h.x)*.6); sh+=texture2D(tL,u+k*vec2(1.,-1.)/vec2(1080.,1920.)).xy*g; w+=g; } sh/=w;
    float D=length((p-lam)*vec2(1.,.82)); vec3 sicak=vec3(1.,.83,.62), soguk=vec3(.26,.40,.56); float ana=.27+.62*exp(-D*D/(470.*470.))+.50*exp(-pow(length((p-vec2(400.,1230.))*vec2(1.,.75))/430.,2.)); 
    vec3 isik=soguk*.62*(1.-.8*sh.y)+sicak*ana*(1.-.86*sh.x)*(1.-.35*sh.y);
    // kapıdan taşan amber
    float kd=exp(-pow(length((p-vec2(780.,900.))*vec2(1.1,.62))/330.,2.)); isik+=vec3(1.,.55,.18)*kd*.16*(1.-h.y);
    isik=mix(isik,vec3(1.12)*(1.-.40*sh.x)*(1.-.3*sh.y),h.y);
    // kesik kenar: ışığa bakan taraf parlar, arkası koyulaşır
    vec2 L=normalize(lam-p+vec2(-300.,-200.)); float e1=h.x-hh(p+L*1.7).x, e2=h.x-hh(p-L*1.7).x; float kes=clamp(e1/5.,0.,1.); isik+=sicak*kes*.75*(1.-h.y*.8); isik*=1.-.28*clamp(e2/6.,0.,1.);
    // kâğıt lifi: her tabakada ayrı yön
    float an=h.z*6.283; mat2 R=mat2(cos(an),-sin(an),sin(an),cos(an)); vec2 f=R*p+h.z*900.; float lif=ns(f*vec2(.9,.09))*.4+ns(f*vec2(.07,.75)+50.)*.3+ns(f*1.1)*.3; float fx=ns((f+vec2(.8,.5))*1.1)-ns(f*1.1); float leke=ns(f*.012); isik*=1.+(lif-.5)*.24+fx*.20+(leke-.5)*.14; float ip=smoothstep(.93,.97,ns(f*vec2(.35,.03)))*.5; 
    c*=isik; c+=ip*.022*sicak*(1.-h.y); c+=pow(texture2D(tB,u).rgb,vec3(1.15))*vec3(.34,.22,.10);
    c+=vec3(1.,.62,.26)*.085*exp(-D*D/(330.*330.));
    { float m=max(c.r,max(c.g,c.b)); float y=m*1.12; y=y<.55?y:.55+.45*(1.-exp(-(y-.55)/.45)); c*=y/max(m,1e-4); } float v=length((u-vec2(.48,.52))*vec2(.95,1.)); c*=1.-.62*smoothstep(.40,.86,v); c=mix(vec3(dot(c,vec3(.3,.6,.1))),c,1.10); c=pow(clamp(c,0.,1.),vec3(1./2.2)); c+=(hs(gl_FragCoord.xy)-.5)*.016; gl_FragColor=vec4(c,1.); }`, null);
}
