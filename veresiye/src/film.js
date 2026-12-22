// Işıklı 3B sahneyi üç ayrı görsel dile çeviren film katmanı
import * as THREE from 'three';
const V = 'varying vec2 u; void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}';
const ORTAK = `varying vec2 u; uniform sampler2D tR,tN,tA,tD,tB,tI; uniform vec2 px; uniform float nr,fr,odak;
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);} float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){return .5*ns(p)+.25*ns(p*2.03)+.125*ns(p*4.1)+.0625*ns(p*8.2);}
float Z(vec2 q){ float d=texture2D(tD,q).x; return nr*fr/(fr-d*(fr-nr)); } float lu(vec3 c){return dot(c,vec3(.25,.65,.1));}
vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); } vec3 sg(vec3 c){return pow(clamp(c,0.,1.),vec3(1./2.2));}
vec3 doy(vec3 c,float k){return mix(vec3(lu(c)),c,k);}`;
export function film(ren, scene, cam, W, H) {
  const hf = { type: THREE.HalfFloatType }, rt = (w, h, o = {}) => new THREE.WebGLRenderTarget(w, h, { ...hf, ...o });
  const A = rt(W, H, { samples: 4 }), N = rt(W, H), F = rt(W, H, { samples: 4 }), I = rt(W, H), O = rt(W, H), T = rt(W, H), T2 = rt(W, H), b1 = rt(W / 4, H / 4), b2 = rt(W / 4, H / 4);
  N.depthTexture = new THREE.DepthTexture(W, H, THREE.FloatType); for (const x of [I]) x.texture.minFilter = x.texture.magFilter = THREE.NearestFilter; N.texture.minFilter = N.texture.magFilter = THREE.NearestFilter;
  const U = { tR: { value: A.texture }, tN: { value: N.texture }, tA: { value: F.texture }, tD: { value: N.depthTexture }, tI: { value: I.texture }, tB: { value: b1.texture }, tX: { value: null }, px: { value: new THREE.Vector2(1 / W, 1 / H) }, nr: { value: cam.near }, fr: { value: cam.far }, odak: { value: 1.93 }, yon: { value: new THREE.Vector2() }, pi: { value: cam.projectionMatrixInverse }, pj: { value: cam.projectionMatrix } };
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), qs = new THREE.Scene(), qc = new THREE.Camera(); q.frustumCulled = false; qs.add(q);
  const gec = (kod, hedef) => { q.material = new THREE.ShaderMaterial({ vertexShader: V, fragmentShader: ORTAK + kod, uniforms: U, depthTest: false, depthWrite: false }); ren.setRenderTarget(hedef); ren.render(qs, qc); };
  // geçişler: güzel / normal / düz renk
  ren.toneMapping = THREE.NoToneMapping; ren.setRenderTarget(A); ren.render(scene, cam);
  const eski = [], gizli = []; scene.traverse((o) => { if (!o.isMesh) return; const m = [].concat(o.material)[0]; if (m.userData.saydam) { o.visible = false; gizli.push(o); } else eski.push([o, o.material]); });
  const bg = scene.background; scene.background = null; for (const [o] of eski) o.material = new THREE.MeshNormalMaterial({ side: 2 }); ren.setClearColor(0x8080ff, 1); ren.setRenderTarget(N); ren.clear(); ren.render(scene, cam);
  for (const [o, m] of eski) o.material = Array.isArray(m) ? m.map(duz) : duz(m); function duz(m) { return new THREE.MeshBasicMaterial({ color: m.color, map: m.map, vertexColors: m.vertexColors, side: m.side }); }
  ren.setClearColor(0, 1); ren.setRenderTarget(F); ren.clear(); ren.render(scene, cam); let sira = 0; for (const [o, m0] of eski) { const m = [].concat(m0)[0], i = m.isMeshBasicMaterial ? 2 : m.userData.id || 0; o.material = new THREE.MeshBasicMaterial({ side: 2 }); o.material.color.setRGB(i / 8, o.userData.kim || 0, ((sira++ * 37) % 101) / 101, THREE.LinearSRGBColorSpace); } ren.setRenderTarget(I); ren.clear(); ren.render(scene, cam); for (const [o, m] of eski) o.material = m; for (const o of gizli) o.visible = true; scene.background = bg;
  // temas gölgesi (SSAO)
  gec(`uniform mat4 pi,pj; vec3 P(vec2 q){ float d=texture2D(tD,q).x; vec4 v=pi*vec4(vec3(q,d)*2.-1.,1.); return v.xyz/v.w; }
  void main(){ vec3 p=P(u),n=normalize(texture2D(tN,u).xyz*2.-1.); float o=0.,r0=hs(gl_FragCoord.xy)*6.283; for(int i=0;i<28;i++){ float t=(float(i)+.5)/28.,a=float(i)*2.39996+r0; float y=1.-t; vec3 s=vec3(cos(a)*sqrt(1.-y*y),sin(a)*sqrt(1.-y*y),y); vec3 T=normalize(abs(n.y)<.9?cross(n,vec3(0,1,0)):cross(n,vec3(1,0,0))),B=cross(n,T); vec3 w=p+(T*s.x+B*s.y+n*s.z)*(.01+.13*t*t)+n*.003; vec4 c=pj*vec4(w,1.); vec2 k=c.xy/c.w*.5+.5; float z=P(k).z; o+=step(w.z+.002,z)*smoothstep(.22,.0,abs(p.z-z)); } gl_FragColor=vec4(vec3(1.-o/28.),1.); }`, T);
  U.tX.value = T.texture; gec(`uniform sampler2D tX; void main(){ float s=0.,w=0.,z=Z(u); for(int i=-3;i<=3;i++)for(int j=-3;j<=3;j++){ vec2 q=u+vec2(i,j)*px*1.3; float k=exp(-abs(Z(q)-z)*60.); s+=texture2D(tX,q).x*k; w+=k; } float a=pow(s/w,1.7); gl_FragColor=vec4(texture2D(tR,u).rgb*mix(vec3(.5,.32,.36),vec3(1.),a),a); }`, O);
  // ışıma
  U.tX.value = O.texture; gec(`uniform sampler2D tX; void main(){ vec3 c=vec3(0.); for(int i=-1;i<=2;i++)for(int j=-1;j<=2;j++) c+=min(texture2D(tX,u+(vec2(i,j)-.5)*px).rgb,vec3(6.)); c/=16.; gl_FragColor=vec4(c*smoothstep(.75,1.8,max(c.r,max(c.g,c.b))),1.); }`, b1);
  const bul = 'uniform sampler2D tX; uniform vec2 yon; void main(){ vec3 c=vec3(0.); float w=0.; for(int i=-16;i<=16;i++){ float k=exp(-float(i*i)/90.); c+=texture2D(tX,u+yon*float(i)).rgb*k; w+=k; } gl_FragColor=vec4(c/w,1.); }';
  for (const s of [1, 2.6]) { U.yon.value.set(s * 4 / W, 0); U.tX.value = b1.texture; gec(bul, b2); U.yon.value.set(0, s * 4 / H); U.tX.value = b2.texture; gec(bul, b1); }
  const bulanik = (k) => { U.tX.value = O.texture; gec(`uniform sampler2D tX; float C(vec2 q){ return clamp(abs(1.-odak/Z(q))*${k.toFixed(1)},0.,16.); } void main(){ float c0=C(u),z0=Z(u); vec3 s=texture2D(tX,u).rgb; float w=1.,r0=hs(gl_FragCoord.xy)*.6; for(int i=1;i<110;i++){ float t=sqrt(float(i)/110.),a=float(i)*2.39996+r0; vec2 q=u+vec2(cos(a),sin(a))*t*16.*px; float c=C(q); if(Z(q)>z0+.05) c=min(c,c0*1.1); float k=smoothstep(t*16.-1.5,t*16.+.5,c); vec3 v=min(texture2D(tX,q).rgb,vec3(9.)); s+=v*k*(1.+lu(v)*.5); w+=k*(1.+lu(v)*.5);} gl_FragColor=vec4(s/w,1.); }`, T); };
  // ---- 2B ortak: temiz çizgi, çözümlemeli gölge ----
  const IKI = `uniform sampler2D tX; vec3 nn(vec2 q){return texture2D(tN,q).xyz*2.-1.;} int kimlik(vec2 q){return int(texture2D(tI,q).r*8.+.5);} float kim(vec2 q){return texture2D(tI,q).g;}
  vec3 yumN(vec2 q,float r){ float k0=texture2D(tI,q).b; vec3 s=vec3(0.); for(int i=-3;i<=3;i++)for(int j=-3;j<=3;j++){ vec2 k=q+vec2(i,j)*px*r; if(abs(texture2D(tI,k).b-k0)<.004) s+=nn(k);} return normalize(s+1e-5); }
  float dis(vec2 q,float r){ float z=Z(q),b=texture2D(tI,q).b,kq=kim(q),e=0.; for(int i=0;i<12;i++){ float a=float(i)*.5236; vec2 k=q+vec2(cos(a),sin(a))*px*r; float z2=Z(k); float f=step(.004,abs(texture2D(tI,k).b-b)); e+=max(f*step(z,z2+.002)*.0+f*smoothstep(.0,.004,z2-z),smoothstep(.03,.06,(z2-z)/z)); } return smoothstep(1.2,3.2,e); }
  float ic(vec2 q,float r){ vec3 n=yumN(q,.8); float e=0.; float k0=texture2D(tI,q).b; for(int i=0;i<8;i++){ float a=float(i)*.7854; vec2 k=q+vec2(cos(a),sin(a))*px*r; if(abs(texture2D(tI,k).b-k0)<.004) e+=smoothstep(.1,.45,1.-dot(n,nn(k))); } return smoothstep(.9,2.,e); }
  float renkK(vec2 q,float r){ vec3 a=sqrt(texture2D(tA,q).rgb); float e=0.; for(int i=0;i<4;i++){ float t=float(i)*1.5708; vec3 b=sqrt(texture2D(tA,q+vec2(cos(t),sin(t))*px*r).rgb); e=max(e,lu(b)-lu(a)); } return smoothstep(.18,.34,e); }
  float isikC(vec2 q){ vec3 L=vec3(0.); float w=0.,z=Z(q); for(int i=-5;i<=5;i++)for(int j=-5;j<=5;j++){ vec2 k=q+vec2(i,j)*px*2.2; float g=exp(-abs(Z(k)-z)*30.); L+=texture2D(tX,k).rgb/(texture2D(tA,k).rgb+.06)*g; w+=g; } float l=lu(L/w); return l/(l+.5); }
  float kenarIsik(vec2 q,vec2 d){ float z=Z(q); return smoothstep(.12,.3,Z(q+d*px)-z); }
  `;
  const bitir = (stil) => {
    U.tX.value = O.texture;
    if (stil === 1) { // SİNEMA ANİME: temiz iki ton, ince çizgi, boyalı arka plan
      bulanik(6); U.tX.value = T.texture;
      gec(IKI + `vec3 fon(vec2 q){ vec3 m[4]; float en=1e9; vec3 r=vec3(0.); for(int s=0;s<4;s++){ vec2 y=vec2(s==0||s==2?1.:-1.,s<2?1.:-1.); vec3 a=vec3(0.),b=vec3(0.); for(int i=0;i<=5;i++)for(int j=0;j<=5;j++){ vec3 c=texture2D(tX,q+y*vec2(i,j)*px*1.7).rgb; c=c/(1.+c); a+=c;b+=c*c; } a/=36.; b=b/36.-a*a; float v=b.r+b.g+b.b; if(v<en){en=v;r=a;} } return r/(1.-min(r,.98)); }
      void main(){ float k=kim(u); int id=kimlik(u); vec3 c; float bl=0.;
        if(k<.2){ vec2 g=gl_FragCoord.xy; vec2 w=u+(vec2(fb(g/16.),fb(g/16.+5.))-.47)*px*7.; c=sg(aces(fon(w)*1.25)); c=doy(c,1.2); c=mix(c,vec3(.10,.24,.36),.10); }
        else { vec3 a=sg(texture2D(tA,u).rgb); vec3 n=yumN(u,k>.6?1.5:4.); float l=dot(n,normalize(vec3(-.62,.42,.66)));
          if(id==2) c=a; else { vec3 golge=id==1?a*vec3(.86,.60,.66):id==3?a*vec3(.50,.42,.62):a*vec3(.66,.52,.68); float e=id==1?.16:.22; c=mix(golge,a,smoothstep(e-.02,e+.02,l)); if(id==1) c=mix(c,mix(a*vec3(1.,.72,.68),c,.35),smoothstep(.055,.0,abs(l-e-.02))*.7);
            if(id==3){ float h=dot(n,normalize(vec3(-.25,.72,.6))); c=mix(c,vec3(.93,.58,.36),smoothstep(.955,.965,h+.012*sin(gl_FragCoord.x*.35))*.85);} 
            if(k>.6){ c=a*vec3(.55,.62,.9); c=mix(c,a*1.35+vec3(.02,.04,.07),smoothstep(.45,.49,l)); if(id==1) c=mix(vec3(.27,.31,.47),vec3(.45,.52,.66),smoothstep(.2,.24,l)); }
            float r=kenarIsik(u,k>.6?vec2(7.,3.):vec2(13.,5.)); c=mix(c,vec3(.62,.95,1.),r*(id==1?.75:.6)); if(k>.6) c=mix(c,vec3(.5,.85,.95),kenarIsik(u,vec2(-6.,3.))*.6); }
          float ln=max(dis(u,k>.6?1.6:2.5),max(ic(u,1.7)*(id==1?.55:.8),id==2?0.:renkK(u,1.2)*.0)); vec3 lc=id==1?vec3(.42,.13,.13):id==3?vec3(.13,.05,.08):a*vec3(.22,.12,.2); c=mix(c,lc,ln*.95); }
        c+=texture2D(tB,u).rgb*vec3(.34,.30,.24); c=mix(c,c*vec3(1.05,.99,.93),.6); float v=length((u-vec2(.5,.52))*vec2(.95,1.)); c*=1.-.5*smoothstep(.42,.85,v); c+=(hs(gl_FragCoord.xy)-.5)*.018; gl_FragColor=vec4(c,1.); }`, null); }
    if (stil === 2) { // MÜREKKEPLİ ÇİZGİ ROMAN: kalın fırça çizgi, dolu siyah, noktalı ton
      gec(IKI + `void main(){ vec2 g=gl_FragCoord.xy; vec2 w=u+(vec2(ns(g/30.),ns(g/30.+9.))-.5)*px*2.4; float k=kim(w); int id=kimlik(w); vec3 a=sg(texture2D(tA,w).rgb); a=doy(a,1.35); float l,z=Z(w);
        if(k>.2){ vec3 n=yumN(w,k>.6?1.5:4.); l=dot(n,normalize(vec3(-.62,.42,.66)))*.5+.42; if(k>.6) l-=.27; } else l=isikC(w)*1.02+.02;
        vec2 p=mat2(.7071,-.7071,.7071,.7071)*g/8.5; float nk=length(fract(p)-.5); float mid=1.-smoothstep(.40,.60,l); float nokta=1.-smoothstep(-.05,.05,nk-mid*.62); if(l>.62) nokta=0.;
        vec3 kg=a*vec3(.50,.42,.72); vec3 c=mix(a*1.04+.02,kg,nokta*(k>.2&&id==1?.62:.85)); float kara=1.-smoothstep(.27,.29,l+(ns(vec2(g.x*.12+g.y*.12,g.y*.012-g.x*.012))-.5)*.09); if(id==1&&k<.6) kara*=.0; vec3 mk=vec3(.055,.04,.13); c=mix(c,mk,kara);
        if(id==2) c=a; if(texture2D(tR,u).r>2.2&&k<.2) c=vec3(1.,.93,.62);
        if(k>.2&&k<.6&&id==3){ vec3 n=yumN(w,2.); c=mix(c,vec3(.98,.62,.28),smoothstep(.955,.96,dot(n,normalize(vec3(-.25,.72,.6))))); }
        if(k>.2) c=mix(c,vec3(.55,.95,.98),kenarIsik(w,k>.6?vec2(8.,3.):vec2(15.,5.))*step(.0,1.)*(id==2?0.:1.));
        if(k<.2&&z>6.2){ c=mix(vec3(.10,.42,.60),vec3(.45,.86,.90),smoothstep(.75,.25,u.y+.12*fb(g/120.))); float y=fract(g.x/46.+g.y*.004+hs(vec2(floor(g.x/46.+g.y*.004),1.))); float b=hs(vec2(floor(g.x/46.+g.y*.004),floor(g.y/170.))); if(b>.45) c=mix(c,vec3(1.),smoothstep(.06,.03,abs(y-.5))*smoothstep(0.,.3,fract(g.y/170.))*step(fract(g.y/170.),.75)); }
        float kal=(k>.2&&k<.6?4.6:mix(3.2,1.7,smoothstep(1.4,4.,z)))*(.7+.6*ns(g/60.)); float e=max(dis(w,kal),max(ic(w,k>.2?2.6:1.3)*(id==1?.8:1.),k<.2?0.:0.)); c=mix(c,mk,e);
        float kag=fb(g/2.6); c=mix(c,c*vec3(1.02,.98,.88),.6)*(.95+.1*kag); vec2 m=min(g,vec2(1080.,1920.)-g); float cer=min(m.x,m.y)+ns(g/25.)*4.; c=mix(vec3(.97,.93,.83)*(.96+.06*kag),mix(mk,c,smoothstep(33.,34.,cer)),smoothstep(25.,26.,cer)); gl_FragColor=vec4(c,1.); }`, null); }
    if (stil === 3) { // KUMLU AFİŞ: çizgisiz, sınırlı mürekkep, püskürtme gren gölge
      gec(IKI + `vec3 P0(int i){ return i==0?vec3(.965,.90,.76):i==1?vec3(.965,.69,.52):i==2?vec3(.96,.68,.20):i==3?vec3(.86,.23,.17):i==4?vec3(.20,.52,.50):i==5?vec3(.09,.29,.36):i==6?vec3(.34,.13,.17):vec3(.05,.09,.18); }
      vec3 yak(vec3 a){ float en=9.; vec3 r=a; for(int i=0;i<8;i++){ vec3 d=P0(i)-a; float x=dot(d*d,vec3(1.,1.1,.9)); if(x<en){en=x;r=P0(i);} } return r; }
      void main(){ vec2 g=gl_FragCoord.xy; float k=kim(u); int id=kimlik(u); float z=Z(u); vec3 a=vec3(0.); for(int i=0;i<4;i++){ vec2 q=u+(vec2(mod(float(i),2.),float(i/2))-.5)*px*.7; vec3 h=sg(texture2D(tA,q).rgb); if(kimlik(q)==1&&kim(q)<.6&&kim(q)>.2) h=lu(h)>.55?mix(P0(1),h,.35):yak(h); else if(kimlik(q)==2) h=h; else h=yak(h); a+=h; } a*=.25;
        vec3 n=yumN(u,k>.6?1.5:4.); float l=k>.2?dot(n,normalize(vec3(-.68,.42,.6))):isikC(u)*1.9-.35; if(k>.6){ a=id==2?a:id==1?vec3(.30,.42,.52):lu(a)>.3?a:P0(7); l=l*.6-.1; }
        float gr=fract(52.9829189*fract(dot(floor(g/1.7),vec2(.06711056,.00583715)))+hs(floor(g/1.7)+.37)*.8); float gol=smoothstep(.62,-.35,l+(id==1?.22:0.)); vec3 ko=id==1&&k<.6?vec3(.80,.32,.28):mix(a*vec3(.38,.30,.48),P0(7),.35); vec3 c=mix(a,ko,step(gr,gol*(id==1?.72:.95))*(id==2?0.:1.));
        float hi=smoothstep(.72,1.05,l); vec3 par=id==3?P0(3)*1.1:min(a*1.12+vec3(.08,.06,.02),1.); if(k>.2&&id!=2) c=mix(c,par,step(gr,hi*.9));
        if(k<.2&&z>6.2){ float d=length((u-vec2(.70,.62))*vec2(1.,1.78)); c=mix(P0(4),P0(5),step(gr,smoothstep(.05,.55,d))); c=mix(c,P0(0),step(gr,smoothstep(.36,.05,d)*.95)); float s=floor(g.x/27.+g.y*.0035); if(hs(vec2(s,floor(g.y/210.)))>.55&&abs(fract(g.x/27.+g.y*.0035)-.5)<.05) c=P0(0); }
        else if(k<.2){ float d=length((u-vec2(.40,.86))*vec2(1.,1.4)); c=mix(c,P0(2),step(gr,smoothstep(.36,.0,d)*.6)); if(texture2D(tR,u).r>2.2) c=P0(0); c=mix(c,P0(7),step(hs(floor(g/1.7)+3.13),smoothstep(.55,.95,length((u-vec2(.55,.5))*vec2(1.1,1.)))*.9)); }
        if(k>.2&&id!=2){ float r=kenarIsik(u,k>.6?vec2(7.,2.):vec2(18.,6.)); c=mix(c,k>.6?P0(0):P0(0),step(gr,r*.95)); if(k>.6) c=mix(c,P0(0),step(gr,kenarIsik(u,vec2(-7.,2.))*.9)); float e=ic(u,1.8); c=mix(c,c*vec3(.45,.3,.4),e*.7); float yk=dis(u,2.); c=mix(c,c*vec3(.55,.4,.5),yk*.5); }
        float kag=fb(g/3.); c*=.95+.1*kag; c=mix(c,P0(0),step(.9965,hs(floor(g/2.2)+11.))*.55); gl_FragColor=vec4(c,1.); }`, null); }
  };
  return bitir;
}
