import * as THREE from 'three';
const GUR = `float hs(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);} float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}`;
const DOKU = {
  orgu: `vec2 q=vec2(vOp.x+vOp.z*.55,vOp.y)*vec2(95.,75.); float c=abs(fract(q.x)-.5); return .9*sqrt(max(0.,1.-4.*pow(fract(q.y+c*1.1)-.5,2.)))*(1.-1.6*c*c)+.3*ns(vOp*400.);`,
  kumas: `return .5*ns(vOp*vec3(600.,600.,600.))+.6*ns(vOp*vec3(9.,3.,9.)*3.);`,
  ten: `return .35*ns(vOp*70.)+.2*ns(vOp*24.);`,
  sac: `return .8*ns(vec3(atan(vOp.x,vOp.z)*26.,vOp.y*2.,length(vOp.xz)*14.))+.5*ns(vOp*vec3(30.,5.,30.));`,
  deri: `return .7*ns(vOp*260.)+.5*ns(vOp*60.);`, siva: `return ns(vOp*14.)+.4*ns(vOp*70.);`,
};
export function mat(o = {}, doku, guc = 0.0015, yikanma) {
  const m = new THREE.MeshPhysicalMaterial({ roughness: 0.7, ...o }); m.userData.id = { ten: 1, sac: 3, orgu: 4, kumas: 4, deri: 5 }[doku] || 0; doku = null;
  if (doku) { m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOp;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvOp=position;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vOp; ${GUR} float hg(){ ${DOKU[doku]} }
vec3 kabart(vec3 P,vec3 N,vec2 d,float f){ vec3 X=dFdx(P),Y=dFdy(P),A=cross(Y,N),B=cross(N,X); float t=dot(X,A)*f; return normalize(abs(t)*N-sign(t)*(d.x*A+d.y*B)); }`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n{ float h=hg(); normal=kabart(-vViewPosition,normal,vec2(dFdx(h),dFdy(h))*${guc.toFixed(5)},faceDirection); }`);
    if (doku === 'ten') s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `{ float fr=pow(1.-saturate(dot(normal,normalize(vViewPosition))),2.); float l=dot(outgoingLight,vec3(.33)); outgoingLight+=diffuseColor.rgb*vec3(.30,.07,.03)*smoothstep(.0,.12,l)*(1.-smoothstep(.12,.5,l))*.6+vec3(.1,.02,.01)*fr*l; }\n#include <opaque_fragment>`);
  }; m.customProgramCacheKey = () => doku + guc; }
  return m;
}
export function tuval(w, h, f, rep) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } return t; }
let s = 7; export const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647); export const R = (a, b) => a + (b - a) * rnd();
