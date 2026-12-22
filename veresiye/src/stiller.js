import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { elif, tahsildar } from './karakter.js';
import { dukkan } from './dukkan.js';
import { film } from './film.js';
const W = 1080, H = 1920;
export async function kur() {
  await document.fonts.load('800 100px Baloo', 'VERESİYEŞĞÇ'); await document.fonts.load('800 100px Baloo', 'ABC');
  const ren = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true }); ren.setSize(W, H, false); ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFShadowMap; document.body.appendChild(ren.domElement);
  const s = new THREE.Scene(); s.background = new THREE.Color('#0d2a40'); s.environment = new THREE.PMREMGenerator(ren).fromScene(new RoomEnvironment(), 0.04).texture; s.environmentIntensity = 0.13;
  s.add(dukkan()); const e = elif(); e.grup.position.set(-0.12, 0, 0.02); e.grup.rotation.y = 0.12; s.add(e.grup); const t = tahsildar(); t.grup.position.set(0.58, 0, -2.6); t.grup.rotation.y = -0.12; s.add(t.grup);
  s.add(new THREE.HemisphereLight('#8fb8c8', '#5a2f22', 0.35));
  const spot = (c, g, p, h, a, pn, sm = 2048, r = 5) => { const l = new THREE.SpotLight(c, g, 0, a, pn, 2); l.position.set(...p); l.target.position.set(...h); l.castShadow = true; l.shadow.mapSize.set(sm, sm); l.shadow.bias = -0.0004; l.shadow.normalBias = 0.012; l.shadow.radius = r; l.shadow.camera.near = 0.2; s.add(l, l.target); return l; };
  spot('#ffc489', 13, [-1.0, 2.35, 1.75], [-0.1, 1.3, 0], 0.6, 0.8);              // ana ışık: sıcak
  spot('#7fd8ea', 85, [1.0, 2.7, -6.4], [0.3, 0.7, -1.2], 0.42, 0.4, 2048, 3);   // kapının ardı: soğuk
  spot('#8fe0ef', 16, [1.25, 2.3, -1.3], [-0.1, 1.45, 0], 0.5, 0.7);            // Elif'e soğuk kenar ışığı
  spot('#ffb765', 9, [-0.08, 2.16, -1.35], [-0.08, 0, -1.45], 1.25, 0.6, 2048, 6); // sarkan lamba
  e.grup.traverse((o) => { o.userData.kim = 0.4; }); t.grup.traverse((o) => { o.userData.kim = 0.8; });
  const pl = new THREE.PointLight('#ffb060', 0.9, 4, 2); pl.position.set(-0.08, 2.0, -1.35); s.add(pl);
  const cam = new THREE.PerspectiveCamera(41, W / H, 0.1, 12); cam.position.set(0.06, 1.36, 2.12); cam.lookAt(0.06, 1.3, -0.5); cam.updateMatrixWorld();
  if (window.YAKIN) { cam.setViewOffset(W, H, ...window.YAKIN); }
  window.bitir = film(ren, s, cam, W, H); document.title = 'hazir';
}
kur();
