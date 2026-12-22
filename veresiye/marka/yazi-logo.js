const fs=require("fs"),{chromium}=require("/opt/node22/lib/node_modules/playwright");
const F={abril:"abril-fatface",yeseva:"yeseva-one",lobster:"lobster",berk:"berkshire-swash"};
const html=(f,bg)=>`<!DOCTYPE html><meta charset="utf-8"><style>body{margin:0;background:transparent}@font-face{font-family:L;src:url(data:font/woff2;base64,${fs.readFileSync(`node_modules/@fontsource/${F[f]}/files/${F[f]}-latin-400-normal.woff2`).toString("base64")})}text{font-family:L}</style>
<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080"><defs><radialGradient id="g" cx=".5" cy=".46" r=".7"><stop offset="0" stop-color="#2a4672"/><stop offset=".55" stop-color="#14203d"/><stop offset="1" stop-color="#080b1a"/></radialGradient>
<linearGradient id="c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#ecd6a8"/></linearGradient><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffdf94"/><stop offset=".55" stop-color="#f0ae40"/><stop offset="1" stop-color="#c47a2a"/></linearGradient></defs>
${bg?'<rect width="1080" height="1080" fill="url(#g)"/>':''}<g id="s"></g></svg><script>
document.fonts.load("100px L").then(()=>{const S=document.getElementById("s"),N="http://www.w3.org/2000/svg",mk=(n,a,p=S)=>{const e=document.createElementNS(N,n);for(const k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e};
const G=mk("g",{}),line=(str,w,cx,base,fill)=>{const t=mk("text",{"font-size":100},G);t.textContent=str;const z=100*w/t.getComputedTextLength();t.remove();const at={x:cx-w/2,y:base,"font-size":z};
 for(const [dy,st] of [[16,"#05060f"],[0,"#120a14"]]){const e=mk("text",{...at,y:base+dy,fill:st,stroke:st,"stroke-width":34,"stroke-linejoin":"round"},G);e.textContent=str}
 const e=mk("text",{...at,fill},G);e.textContent=str;return {e,z}};
 const b=line("Bı",430,530,535,"url(#c)"),r=line("Rivayet",850,540,800,"url(#a)");
 const drop=(l,i,k,col)=>{const q=l.e.getExtentOfChar(i),x=q.x+q.width/2,h=l.z*k,y=(+l.e.getAttribute("y"))-l.z*${{abril:.56,yeseva:.56,lobster:.56,berk:.56}[f]};const d="M0 "+(-1.25)+"C.2 -.8 .62 -.5 .62 -.02A.62 .62 0 0 1 -.62 -.02C-.62 -.5 -.2 -.8 0 -1.25Z";for(const w of [1,0])mk("path",{d,transform:"translate("+x+" "+(y-h*.75)+") scale("+h+")",fill:"#e0342e",stroke:"#120a14","stroke-width":w?34/h:0,"stroke-linejoin":"round"},G);mk("ellipse",{cx:x-h*.22,cy:y-h*.8,rx:h*.12,ry:h*.2,fill:"#ff9a88"},G)};
 drop(b,1,.155);document.title="ok"});</script>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1080}});const go=async(f,bg,o)=>{fs.writeFileSync("yl.html",html(f,bg));await p.goto("file://"+process.cwd()+"/yl.html");await p.waitForFunction("document.title=='ok'");await p.screenshot({path:o,omitBackground:!bg})};
const a=process.argv.slice(2);if(a.length)for(const bg of [1,0])await go(a[0],bg,a[1]+(bg?".png":"-seffaf.png"));else for(const f in F)await go(f,1,"y_"+f+".png");await b.close()})()
