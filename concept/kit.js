import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const Q = new URLSearchParams(location.search);
const SC = Q.get('s') || 'thawaf-third';
const SHOWHUD = Q.get('hud') !== '0';
const W = innerWidth, H = innerHeight;

const renderer = new THREE.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(W, H);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.prepend(renderer.domElement);
const scene = new THREE.Scene();

let seed = 11;
const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const R = (a, b) => a + rnd() * (b - a);
const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: o.r ?? .85, metalness: o.m ?? 0, flatShading: o.flat ?? true, emissive: o.e ?? 0x000000, emissiveIntensity: o.ei ?? 1, transparent: !!o.op, opacity: o.op ?? 1, map: o.map || null, side: o.side ?? THREE.FrontSide });
const add = (geo, mat, x = 0, y = 0, z = 0, par = scene, cast = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; par.add(m); return m; };

/* ---------- vertex-coloured parts for merged characters ---------- */
function cg(geo, color, t = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) {
  let g = geo.index ? geo.toNonIndexed() : geo;
  g.applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(...t), new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)), new THREE.Vector3(...s)));
  const c = new THREE.Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  if (g.attributes.uv) g.deleteAttribute('uv');
  return g;
}
const Cyl = (a, b, h, n = 7) => new THREE.CylinderGeometry(a, b, h, n);
const Ico = (r, d = 1) => new THREE.IcosahedronGeometry(r, d);
const IH = '#f6f3ec';
// man in ihram: facing +z, his right side = -x (bare right shoulder: idhthiba)
function manGeo(skin, opt = {}) {
  const run = opt.run ? .22 : 0, raise = opt.raise;
  const p = [
    cg(Cyl(.25, .31, .92), IH, [0, .58, 0], [run * .3, 0, 0]),
    cg(Cyl(.06, .06, .16, 5), skin, [-.11, .08, 0]), cg(Cyl(.06, .06, .16, 5), skin, [.11, .08, opt.run ? .18 : 0]),
    cg(new THREE.BoxGeometry(.15, .04, .26), '#6b5a46', [-.11, .02, .05]), cg(new THREE.BoxGeometry(.15, .04, .26), '#6b5a46', [.11, .02, opt.run ? .23 : .05]),
    cg(Cyl(.23, .25, .58), IH, [0, 1.3, run * .2], [run, 0, 0]),
    cg(Ico(.17, 1), skin, [-.17, 1.53, run * .3], [0, 0, 0], [1, .75, 1]),
    raise ? cg(Cyl(.06, .055, .62, 5), skin, [-.33, 1.68, .18], [-.9, 0, -.5]) : cg(Cyl(.06, .055, .62, 5), skin, [-.3, 1.22, run * .2], [opt.run ? -.6 : 0, 0, .12]),
    cg(Cyl(.075, .065, .6, 5), IH, [.3, 1.22, run * .2], [opt.run ? .6 : 0, 0, -.12]),
    cg(Cyl(.07, .08, .12, 6), skin, [0, 1.63, run * .35]),
    cg(Ico(.155, 1), skin, [0, 1.8, run * .4]),
    cg(Ico(.158, 1), '#3a2d24', [0, 1.85, run * .4 - .02], [0, 0, 0], [1, .55, 1]),
  ];
  return mergeGeometries(p);
}
function womanGeo(robe, hij, skin) {
  const p = [
    cg(Cyl(.2, .37, 1.45, 8), robe, [0, .73, 0]),
    cg(Cyl(.07, .07, .65, 5), robe, [-.28, 1.12, .02], [0, 0, .15]), cg(Cyl(.07, .07, .65, 5), robe, [.28, 1.12, .02], [0, 0, -.15]),
    cg(Ico(.055, 0), skin, [-.33, .8, .03]), cg(Ico(.055, 0), skin, [.33, .8, .03]),
    cg(Cyl(.17, .33, .42, 8), hij, [0, 1.46, 0]),
    cg(Ico(.18, 1), hij, [0, 1.71, -.01]),
    cg(Ico(.1, 1), skin, [0, 1.7, .1], [0, 0, 0], [.85, 1.05, .55]),
  ];
  return mergeGeometries(p);
}
const SKINS = ['#c89770', '#a87453', '#ddb08a', '#87573a', '#d3a37a', '#b9845f'];
const figMat = new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: .85 });
function variants() {
  return [
    manGeo(SKINS[0]), manGeo(SKINS[1]), manGeo(SKINS[2]), manGeo(SKINS[3]), manGeo(SKINS[4]),
    womanGeo('#f3f0e8', '#f7f5ef', SKINS[2]), womanGeo('#262626', '#1d1d1d', SKINS[1]),
    womanGeo('#e9e1cf', '#ffffff', SKINS[5]), womanGeo('#9aa0a6', '#f2f2f2', SKINS[0]), womanGeo('#3c4a5a', '#f6f6f6', SKINS[4]),
  ];
}
function crowd(list) { // list: [{x,z,ry,s}]
  const V = variants(); const buckets = V.map(() => []);
  list.forEach(o => buckets[Math.floor(rnd() * V.length)].push(o));
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  buckets.forEach((b, i) => {
    if (!b.length) return;
    const im = new THREE.InstancedMesh(V[i], figMat, b.length);
    b.forEach((o, k) => { e.set(0, o.ry, 0); q.setFromEuler(e); const s = o.s || R(.92, 1.06); m4.compose(new THREE.Vector3(o.x, o.y || 0, o.z), q, new THREE.Vector3(s, s, s)); im.setMatrixAt(k, m4); });
    im.castShadow = true; im.receiveShadow = true; scene.add(im);
  });
}
function hero(geo, x, z, ry) {
  const m = new THREE.Mesh(geo, figMat); m.position.set(x, 0, z); m.rotation.y = ry; m.castShadow = true; scene.add(m);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.62, .05, 6, 40), new THREE.MeshBasicMaterial({ color: '#F2C95C' }));
  ring.rotation.x = Math.PI / 2; ring.position.set(x, .04, z); scene.add(ring);
  const glow = new THREE.Mesh(new THREE.CircleGeometry(.62, 32), new THREE.MeshBasicMaterial({ color: '#F2C95C', transparent: true, opacity: .25 }));
  glow.rotation.x = -Math.PI / 2; glow.position.set(x, .03, z); scene.add(glow);
  return m;
}

/* ---------- textures ---------- */
function canvasTex(w, h, draw, rep) { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); } t.anisotropy = 8; return t; }
const marbleTex = (rings) => canvasTex(2048, 2048, (g, w, h) => {
  g.fillStyle = '#f1eee7'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { g.strokeStyle = `rgba(150,140,125,${R(.03, .09)})`; g.lineWidth = R(.5, 2); g.beginPath(); let x = R(0, w), y = R(0, h); g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += R(-120, 120); y += R(-120, 120); g.lineTo(x, y); } g.stroke(); }
  if (rings) { g.strokeStyle = 'rgba(120,110,95,.18)'; g.lineWidth = 3; for (let r = 120; r < w / 2; r += 95) { g.beginPath(); g.arc(w / 2, h / 2, r, 0, 7); g.stroke(); } }
  else { g.strokeStyle = 'rgba(120,110,95,.16)'; g.lineWidth = 3; for (let x = 0; x < w; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); g.beginPath(); g.moveTo(0, x); g.lineTo(w, x); g.stroke(); } }
});
const bandTex = () => canvasTex(1024, 64, (g, w, h) => {
  g.fillStyle = '#1a1714'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d4af5a'; g.lineWidth = 2.2;
  g.strokeRect(2, 4, w - 4, h - 8);
  for (let x = 14; x < w; x += 22) { g.beginPath(); g.moveTo(x, 44); g.bezierCurveTo(x + 4, 14, x + 12, 14, x + 9, 34); g.quadraticCurveTo(x + 16, 46, x + 20, 26); g.stroke(); }
}, [3, 1]);

/* ---------- Ka'bah & Masjidil Haram ---------- */
const KW = 10.5, KD = 12, KH = 14; // x: Hajar Aswad corner = (+KW/2,+KD/2); door face = +x (NE); Hijir = -z face (NW)
function kaaba() {
  const g = new THREE.Group(); scene.add(g);
  add(new THREE.BoxGeometry(KW + .8, .55, KD + .8), M('#d9d3c6', { r: .5 }), 0, .27, 0, g);
  add(new THREE.BoxGeometry(KW, KH, KD), M('#121110', { r: .62 }), 0, .55 + KH / 2, 0, g);
  add(new THREE.BoxGeometry(KW + .06, 2.6, KD + .06), M('#f4f2ec', { r: .9 }), 0, .55 + 1.3, 0, g); // white cloth (kiswah raised)
  const band = M('#ffffff', { map: bandTex(), r: .45, m: .3, flat: false });
  add(new THREE.BoxGeometry(KW + .08, 1.0, KD + .08), band, 0, .55 + KH * .7, 0, g);
  add(new THREE.BoxGeometry(.2, 3.7, 2.2), M('#c9a24a', { m: .8, r: .3 }), KW / 2 + .05, 2.2 + 1.85, KD / 2 - 3.2, g); // door
  add(new THREE.BoxGeometry(.1, 4.1, 2.6), M('#1a1714', {}), KW / 2 + .02, 2.2 + 1.85, KD / 2 - 3.2, g);
  const hs = add(new THREE.TorusGeometry(.32, .08, 8, 20), M('#cfd2d6', { m: 1, r: .25 }), KW / 2 + .05, 1.5, KD / 2 + .05, g);
  hs.rotation.y = Math.PI / 4; add(Ico(.24, 1), M('#2a2522', { r: .3 }), KW / 2 + .02, 1.5, KD / 2 + .02, g);
  // Hijir Ismail (NW side = -x face)
  const sh = new THREE.Shape(); sh.absarc(0, 0, 8.3, -Math.PI / 2, Math.PI / 2, false); sh.absarc(0, 0, 7.6, Math.PI / 2, -Math.PI / 2, true);
  const hg = new THREE.ExtrudeGeometry(sh, { depth: 1.35, bevelEnabled: false, curveSegments: 40 });
  const hm = new THREE.Mesh(hg, M('#ece6d8', { r: .5, flat: false })); hm.rotation.x = -Math.PI / 2; hm.castShadow = hm.receiveShadow = true;
  const hgp = new THREE.Group(); hgp.add(hm); hgp.rotation.y = Math.PI / 2; hgp.position.z = -KD / 2; scene.add(hgp);
  // Maqam Ibrahim
  const mq = new THREE.Group(); mq.position.set(KW / 2 + 10, 0, KD / 2 - 3.5); scene.add(mq);
  add(Cyl(.9, 1.0, .5, 8), M('#e6e1d4'), 0, .25, 0, mq);
  add(Cyl(.75, .75, 2.0, 8), M('#e8c870', { m: .9, r: .25, op: .75 }), 0, 1.5, 0, mq);
  add(new THREE.SphereGeometry(.78, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), M('#d7b24f', { m: .9, r: .3 }), 0, 2.5, 0, mq);
  add(new THREE.ConeGeometry(.12, .7, 6), M('#d7b24f', { m: .9, r: .3 }), 0, 3.5, 0, mq);
  return g;
}
function haram(night, cut) {
  const floor = new THREE.Mesh(new THREE.CircleGeometry(80, 96), M('#ffffff', { map: marbleTex(true), r: .32, flat: false }));
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const RX = 46, RZ = 40, N = 84;
  const col = M('#e2d6bd', { r: .7 }), dome = M('#cfc2a6', { r: .6 }), lamp = M('#fff3d6', { e: '#ffe2a8', ei: night ? 2.2 : .2 });
  for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2, x = Math.cos(a) * RX, z = Math.sin(a) * RZ;
    add(Cyl(.45, .5, 7, 8), col, x, 3.5, z);
    const ax = Math.cos(a) * (RX + 3.5), az = Math.sin(a) * (RZ + 3.5);
    if (i % 2 === 0) add(new THREE.SphereGeometry(2.2, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), dome, ax, 8.2, az);
    const l = add(new THREE.SphereGeometry(.3, 8, 6), lamp, Math.cos(a) * (RX - .6), 6.2, Math.sin(a) * (RZ - .6), scene, false);
  }
  // arcade roof band
  const roof = new THREE.Mesh(new THREE.TorusGeometry(1, 1, 4, 96), col); // placeholder unused
  for (let i = 0; i < N; i++) {
    const a0 = i / N * Math.PI * 2, a1 = (i + 1) / N * Math.PI * 2;
    const x0 = Math.cos(a0) * (RX + 3.5), z0 = Math.sin(a0) * (RZ + 3.5), x1 = Math.cos(a1) * (RX + 3.5), z1 = Math.sin(a1) * (RZ + 3.5);
    const len = Math.hypot(x1 - x0, z1 - z0) + .3; const b = add(new THREE.BoxGeometry(len, 1.4, 8), col, (x0 + x1) / 2, 7.4, (z0 + z1) / 2);
    b.rotation.y = -Math.atan2(z1 - z0, x1 - x0);
  }
  // outer multi-storey expansion
  const winTex = canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#d8ccb2'; g.fillRect(0, 0, w, h); for (let y = 20; y < h; y += 64) for (let x = 10; x < w; x += 42) { g.fillStyle = night ? '#ffd88a' : '#7b6c56'; g.beginPath(); g.roundRect(x, y, 22, 40, [11, 11, 0, 0]); g.fill(); } }, [16, 1]);
  const ring = new THREE.Mesh(cut ? new THREE.CylinderGeometry(1, 1, 26, 96, 1, true, 1.93, 3.84) : new THREE.CylinderGeometry(1, 1, 26, 96, 1, true), M('#ffffff', { map: winTex, side: THREE.BackSide, e: night ? '#3a2e1a' : 0, ei: .6, flat: false }));
  ring.scale.set(RX + 16, 1, RZ + 16); ring.position.y = 13; scene.add(ring);
  // minarets
  const mn = M('#e6dcc6', { r: .6 });
  [[.2, 0], [.9, 0], [1.6, 0], [2.4, 0], [3.3, 0], [4.4, 0], [5.4, 0]].forEach(([a]) => {
    const x = Math.cos(a) * (RX + 22), z = Math.sin(a) * (RZ + 22);
    if (cut && x * 60 + z * 70 > 0) return;
    add(Cyl(1.3, 1.6, 62, 8), mn, x, 31, z); add(Cyl(2.2, 2.2, 1.2, 8), mn, x, 44, z); add(Cyl(2.0, 2.0, 1.2, 8), mn, x, 56, z);
    add(new THREE.ConeGeometry(1.3, 6, 8), M('#cfa654', { m: .8, r: .3 }), x, 65, z);
    if (night) add(new THREE.SphereGeometry(.6, 8, 6), M('#fff', { e: '#9fe0ff', ei: 2 }), x, 69, z, scene, false);
  });
  // clock tower (generic tall tower with lit clock)
  const ct = new THREE.Group(); ct.position.set(-110, 0, 120); ct.rotation.y = Math.PI / 4; scene.add(ct);
  add(new THREE.BoxGeometry(40, 120, 40), M('#bfb39c'), 0, 60, 0, ct);
  add(new THREE.BoxGeometry(26, 70, 26), M('#c9bda5'), 0, 155, 0, ct);
  for (let s = 0; s < 4; s++) { const f = add(new THREE.CircleGeometry(10, 32), M('#fff', { e: night ? '#cff7d8' : '#ddd', ei: night ? 1.6 : .2 }), 0, 165, 0, ct, false); f.rotation.y = s * Math.PI / 2; f.translateZ(13.2); }
  add(new THREE.ConeGeometry(9, 40, 8), M('#d1b46a', { m: .7, r: .3 }), 0, 210, 0, ct);
  add(Cyl(.8, .8, 30, 6), M('#e3c26b', { m: .8 }), 0, 245, 0, ct);
  [[-160, 70], [-60, 160]].forEach(([x, z]) => add(new THREE.BoxGeometry(34, 90, 30), M('#b9ad96'), x, 45, z));
  [-100, -30, 40, 110].forEach((x, i) => add(new THREE.BoxGeometry(30, 50 + i * 12, 30), M('#a99e89'), x, 30, -150));
}
function haramCrowd(skip) {
  const list = [];
  for (let i = 0; i < 1700; i++) {
    const r = 9.2 + Math.pow(rnd(), 1.35) * 30, a = rnd() * Math.PI * 2;
    const x = Math.cos(a) * r * 1.08, z = -Math.sin(a) * r * .95;
    if (Math.abs(x) < KW / 2 + 1 && Math.abs(z) < KD / 2 + 1) continue;
    if (z < -KD / 2 && Math.hypot(x, z + KD / 2) < 8.6 && rnd() < .8) continue;
    if (Math.hypot(x - (KW / 2 + 10), z - (KD / 2 - 3.5)) < 1.8) continue;
    if (skip && skip(x, z)) continue;
    const dx = -Math.sin(a), dz = -Math.cos(a);
    list.push({ x, z, ry: Math.atan2(dx, dz) + R(-.25, .25) });
  }
  crowd(list);
}
function nightLights() {
  scene.background = new THREE.Color('#0c1526'); scene.fog = new THREE.Fog('#0c1526', 120, 320);
  scene.add(new THREE.HemisphereLight('#8aa0d0', '#efe2c6', 1.1));
  const d = new THREE.DirectionalLight('#ffe9c9', 1.6); d.position.set(30, 60, 25); d.castShadow = true;
  d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -45, right: 45, top: 45, bottom: -45, far: 160 }); d.shadow.bias = -.0005; scene.add(d);
  const fill = new THREE.DirectionalLight('#c8d6ff', .5); fill.position.set(-40, 30, -30); scene.add(fill);
}
function dayLights(sunPos = [60, 70, 40], hemi = 1.0) {
  scene.add(new THREE.HemisphereLight('#cfe3ff', '#e6d6b8', hemi));
  const d = new THREE.DirectionalLight('#fff1d8', 2.6); d.position.set(...sunPos); d.castShadow = true;
  d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -60, right: 60, top: 60, bottom: -60, far: 250 }); d.shadow.bias = -.0005; scene.add(d);
}
function skyGrad(top, bot) { scene.background = canvasTex(16, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, w, h); }); }

/* ---------- HUD ---------- */
const hud = document.getElementById('hud');
function minimap(px, pz, extra = '') {
  const s = 54 / 40, X = 60 + px * s, Y = 60 + pz * s;
  return `<svg class="mini glass" viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" fill="rgba(255,255,255,.08)"/><path d="M78 40 A30 30 0 1 1 42 40" fill="none" stroke="#E5C477" stroke-width="1.5" stroke-dasharray="3 3"/><rect x="${60 - KW / 2 * s}" y="${60 - KD / 2 * s}" width="${KW * s}" height="${KD * s}" fill="#111" stroke="#E5C477"/><path d="M${60 - 8 * s} ${60 - KD / 2 * s} A ${8 * s} ${8 * s} 0 0 1 ${60 + 8 * s} ${60 - KD / 2 * s}" fill="none" stroke="#fff" stroke-width="1.5"/><circle cx="${60 + KW / 2 * s}" cy="${60 + KD / 2 * s}" r="2.5" fill="#E5C477"/><circle cx="${X}" cy="${Y}" r="4.5" fill="#F2C95C" stroke="#fff"/>${extra}<text x="60" y="114" text-anchor="middle" font-size="9" fill="#fff" opacity=".7">berlawanan jarum jam ↺</text></svg>`;
}

/* ---------- camera helpers ---------- */
function persp(fov, pos, look) { const c = new THREE.PerspectiveCamera(fov, W / H, .1, 1200); c.position.set(...pos); c.lookAt(...look); return c; }

/* ================= SCENES ================= */
let cam;
const ringPos = (r, deg) => { const a = deg * Math.PI / 180; return [Math.cos(a) * r * 1.08, -Math.sin(a) * r * .95, a]; };

if (SC.startsWith('thawaf')) {
  nightLights(); haram(true, SC === 'thawaf-iso'); kaaba();
  const [px, pz, a] = ringPos(15, -82); // between Rukun Yamani & Hajar Aswad, approaching HA
  const dx = -Math.sin(a), dz = -Math.cos(a);
  const ox = Math.cos(a), oz = -Math.sin(a); // outward
  const CP = W < H ? [px - dx * 7 + ox * 6, 9.5, pz - dz * 7 + oz * 6] : [px - dx * 8 + ox * 5.5, 6.8, pz - dz * 8 + oz * 5.5];
  const segD = (x, z) => { const ax = CP[0], az = CP[2], bx = px, bz = pz, vx = bx - ax, vz = bz - az; let t = ((x - ax) * vx + (z - az) * vz) / (vx * vx + vz * vz); t = Math.max(0, Math.min(1, t)); return Math.hypot(x - (ax + vx * t), z - (az + vz * t)); };
  haramCrowd((x, z) => Math.hypot(x - px, z - pz) < (SC === 'thawaf-fps' ? 2.4 : 1.5) || (SC === 'thawaf-third' && segD(x, z) < 1.1 && Math.hypot(x - px, z - pz) < 8));
  const heroRy = Math.atan2(dx, dz);
  if (SC !== 'thawaf-fps') hero(manGeo(SKINS[2], { raise: SC === 'thawaf-third' }), px, pz, heroRy);
  if (SC === 'thawaf-third') {
    const port = W < H, wk = port ? .8 : .55;
    cam = persp(port ? 66 : 58, CP, [(px + dx * 4) * (1 - wk) + KW / 2 * wk, port ? -2.5 : 4.6, (pz + dz * 4) * (1 - wk) + KD / 2 * wk]);
    if (SHOWHUD) hud.innerHTML = `<div class="chip glass"><small>Thawaf</small><b>Putaran 3 / 7</b></div>
      <div class="obj glass">Mendekati <i>Hajar Aswad</i> — lambaikan tangan kanan, ucapkan takbir</div>${minimap(px, pz)}
      <div class="meter glass">Wudhu ✓ &nbsp; Aurat ✓ &nbsp; Ka'bah di kiri ✓<div class="bar"><i style="width:43%"></i></div></div>
      <div class="sub glass"><div class="ar">“Bismillah, Allahu akbar”</div><div class="id">Istilam: isyaratkan tangan ke Hajar Aswad, lalu kecup tangan</div></div>
      <div class="stick"></div><div class="act act2"><div><span>🤲</span>Doa</div></div><div class="act"><div><span>🤚</span>ISTILAM</div></div>`;
  } else if (SC === 'thawaf-iso') {
    const s = 34, asp = W / H; cam = new THREE.OrthographicCamera(-s * asp, s * asp, s, -s, -500, 1000);
    cam.position.set(60, 62, 70); cam.lookAt(0, 0, 0);
    if (SHOWHUD) hud.innerHTML = `<div class="chip glass"><small>Thawaf</small><b>Putaran 3 / 7</b></div><div class="obj glass">Ketuk jalur untuk berjalan · <i>Ka'bah tetap di kiri</i></div><div class="act"><div><span>🤚</span>ISTILAM</div></div>`;
  } else {
    cam = persp(70, [px, 1.68, pz], [px + dx * 10 - 6.5, 2.6, pz + dz * 10 - 3.2]);
    // raised right hand in view
    const arm = new THREE.Mesh(mergeGeometries([cg(Cyl(.032, .04, .34, 7), SKINS[2], [0, 0, 0]), cg(new THREE.BoxGeometry(.085, .1, .03), SKINS[2], [0, .21, 0]), ...[-.03, -.01, .01, .03].map(f => cg(new THREE.BoxGeometry(.017, .07, .02), SKINS[2], [f, .29, 0])), cg(new THREE.BoxGeometry(.018, .055, .02), SKINS[2], [-.055, .22, 0], [0, 0, .7])]), figMat);
    cam.add(arm); arm.position.set(.42, -.36, -1.05); arm.rotation.set(.1, -.3, .3); scene.add(cam);
    if (SHOWHUD) hud.innerHTML = `<div class="chip glass"><small>Thawaf</small><b>Putaran 3 / 7</b></div><div class="obj glass">Tangan kanan terangkat ke arah <i>Hajar Aswad</i></div>${minimap(px, pz)}<div class="sub glass"><div class="ar">“Bismillah, Allahu akbar”</div><div class="id">tahan untuk istilam · geser untuk berjalan</div></div><div class="stick"></div><div class="act"><div><span>🤚</span>ISTILAM</div></div>`;
  }
}

if (SC === 'sai') {
  skyGrad('#1a2232', '#2a3142');
  scene.add(new THREE.HemisphereLight('#fff6e6', '#d9cdb5', 1.4));
  const d = new THREE.DirectionalLight('#fff4e0', 1.2); d.position.set(10, 30, 8); d.castShadow = true; d.shadow.mapSize.set(2048, 2048); Object.assign(d.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40 }); scene.add(d);
  const L = 160, Wd = 22, Hc = 11;
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(L, Wd), M('#fff', { map: marbleTex(false), r: .3, flat: false })); fl.material.map.repeat.set(6, 1); fl.material.map.wrapS = fl.material.map.wrapT = THREE.RepeatWrapping; fl.rotation.x = -Math.PI / 2; fl.receiveShadow = true; scene.add(fl);
  add(new THREE.BoxGeometry(L, .6, Wd + 2), M('#efe7d6', { r: .7 }), 0, Hc + .3, 0); // ceiling
  const wall = M('#e9dfca', { r: .8 });
  add(new THREE.BoxGeometry(L, Hc, .5), wall, 0, Hc / 2, -Wd / 2 - .3); add(new THREE.BoxGeometry(L, Hc, .5), wall, 0, Hc / 2, Wd / 2 + .3);
  add(new THREE.BoxGeometry(L, .9, .5), M('#cdbf9f'), 0, .45, 0); // lane divider
  const colm = M('#f3ecdc', { r: .5 });
  for (let x = -L / 2 + 4; x < L / 2; x += 8) { [-Wd / 2 + 1.2, -2.2, 2.2, Wd / 2 - 1.2].forEach(z => { add(new THREE.BoxGeometry(1.1, Hc, 1.1), colm, x, Hc / 2, z); }); }
  for (let x = -L / 2 + 4; x < L / 2; x += 8) add(new THREE.BoxGeometry(.8, .2, Wd - 1), M('#fff', { e: '#fff3dc', ei: 1.1 }), x + 4, Hc - .05, 0, scene, false);
  // green light zone
  const G0 = -8, G1 = 24;
  for (let x = G0; x <= G1; x += 2) add(new THREE.BoxGeometry(1.4, .15, Wd - 2), M('#7dffa8', { e: '#33ff7a', ei: 2.4 }), x, Hc - .1, 0, scene, false);
  [G0, G1].forEach(x => [-Wd / 2 + .5, Wd / 2 - .5].forEach(z => add(new THREE.BoxGeometry(.5, Hc - 1, .3), M('#7dffa8', { e: '#2bff70', ei: 2.6 }), x, Hc / 2, z, scene, false)));
  const gl = new THREE.PointLight('#5dff95', 60, 30, 1.6); gl.position.set((G0 + G1) / 2, Hc - 1, 0); scene.add(gl);
  // Shafa rock at far end (-x)
  const rock = M('#8d7258', { r: .95 });
  for (let i = 0; i < 9; i++) add(Ico(R(1.4, 2.8), 0), rock, -L / 2 + 6 + R(-2, 2), R(.3, 1.6), R(-4, 4));
  add(new THREE.BoxGeometry(.2, 1.5, 12), M('#bfe4ff', { op: .35, r: .1 }), -L / 2 + 10.5, .75, 0, scene, false);
  add(new THREE.SphereGeometry(8, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), M('#efe4cc', { side: THREE.BackSide }), -L / 2 + 6, Hc, 0);
  for (let i = 0; i < 9; i++) add(Ico(R(1.4, 2.6), 0), rock, L / 2 - 6 + R(-2, 2), R(.3, 1.5), R(-4, 4));
  add(new THREE.BoxGeometry(.2, 1.5, 12), M('#bfe4ff', { op: .35, r: .1 }), L / 2 - 10.5, .75, 0, scene, false);
  [-L / 2, L / 2].forEach(x => add(new THREE.BoxGeometry(.6, Hc, Wd + 2), M('#e3d7bf'), x, Hc / 2, 0));
  const sign = canvasTex(512, 128, (g, w, h) => { g.fillStyle = '#1E5B46'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = 'bold 64px sans-serif'; g.textAlign = 'center'; g.fillText('MARWAH →', w / 2, 86); });
  const sg = add(new THREE.PlaneGeometry(6, 1.5), M('#fff', { map: sign, e: '#ffffff', ei: .15, flat: false }), 40, Hc - 2, 4.6, scene, false); sg.rotation.y = -Math.PI / 2;
  // crowd: lane z<0 heading to Shafa (-x), z>0 to Marwah (+x)
  const list = [];
  for (let i = 0; i < 900; i++) { const x = R(-L / 2 + 12, L / 2), lane = rnd() < .5 ? -1 : 1, z = lane * R(1.3, Wd / 2 - 1); if (Math.abs(x - 6) < 2.2 && Math.abs(z - 4.6) < 1.6) continue; list.push({ x, z, ry: lane > 0 ? Math.PI / 2 + R(-.2, .2) : -Math.PI / 2 + R(-.2, .2) }); }
  crowd(list);
  // hero running toward Shafa? We are heading to Marwah (+x) in z>0 lane
  hero(manGeo(SKINS[2], { run: true }), 6, 4.6, Math.PI / 2);
  cam = persp(58, [-1.8, 3.4, 6.8], [16, 2.2, 3.2]);
  if (SHOWHUD) hud.innerHTML = `<div class="chip glass"><small>Sa'i</small><b>Putaran 3 / 7</b></div><div class="obj glass">Zona <i style="color:#7dffa8">lampu hijau</i> — lari kecil (sunnah bagi pria)</div><div class="meter glass">Shafa → <b>Marwah</b><div class="bar"><i style="width:46%;background:#7dffa8"></i></div></div><div class="sub glass"><div class="ar">Perbanyak dzikir & doa apa saja yang dikehendaki</div><div class="id">Shafa → Marwah = 1 putaran · berakhir di Marwah</div></div><div class="stick"></div><div class="act act2"><div><span>🚶</span>Jalan</div></div><div class="act" style="background:radial-gradient(circle at 35% 30%,#b6ffcc,#2EAD5B)"><div><span>🏃</span>LARI KECIL</div></div>`;
}

if (SC === 'birali') {
  skyGrad('#6fa6dc', '#f3e3c3'); scene.fog = new THREE.Fog('#efe0c4', 140, 380);
  dayLights([70, 55, 50], 1.1);
  const gnd = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), M('#d9c6a1', { r: 1 })); gnd.rotation.x = -Math.PI / 2; gnd.receiveShadow = true; scene.add(gnd);
  const plaza = new THREE.Mesh(new THREE.PlaneGeometry(90, 50), M('#fff', { map: marbleTex(false), r: .45, flat: false })); plaza.rotation.x = -Math.PI / 2; plaza.position.set(0, .02, 10); plaza.receiveShadow = true; scene.add(plaza);
  const wallM = M('#f1ebe0', { r: .8 }), trim = M('#c7a77a', { r: .7 });
  add(new THREE.BoxGeometry(80, 12, 40), wallM, 0, 6, -24);
  for (let x = -36; x <= 36; x += 6) { add(new THREE.BoxGeometry(3.2, 7, .6), M('#5a4c3e'), x, 4.2, -3.8); add(new THREE.CylinderGeometry(1.6, 1.6, .6, 20), M('#5a4c3e'), x, 7.7, -3.8).rotation.set(Math.PI / 2, 0, 0); }
  add(new THREE.BoxGeometry(82, 1.2, 42), trim, 0, 12.4, -24);
  for (let x = -38; x <= 38; x += 4) add(new THREE.BoxGeometry(1.4, 1.6, 1.4), trim, x, 13.6, -3.6);
  // tall minaret (Bir Ali's is very tall & slender)
  const mx = 46, mz = -12, mm = M('#efe6d6', { r: .7 });
  add(Cyl(2.4, 3, 64, 10), mm, mx, 32, mz);
  for (let y = 10; y < 62; y += 6) add(Cyl(2.9, 2.9, .6, 10), trim, mx, y, mz);
  add(Cyl(3.6, 3.6, 1.6, 10), trim, mx, 64, mz); add(Cyl(1.8, 2.2, 8, 10), mm, mx, 69, mz);
  add(new THREE.ConeGeometry(1.8, 6, 10), M('#d8b56c', { m: .6, r: .35 }), mx, 76, mz);
  // palms
  const trunk = M('#8a6a49'), leaf = M('#4f7d3a', { r: .8 });
  [[-30, 30], [-18, 32], [18, 32], [30, 30], [-42, 12], [40, 18], [-55, 30], [56, 34]].forEach(([x, z]) => {
    add(Cyl(.35, .5, 9, 6), trunk, x, 4.5, z);
    for (let k = 0; k < 7; k++) { const l = add(new THREE.ConeGeometry(.7, 5.2, 4), leaf, x, 9, z); l.rotation.set(Math.PI / 2.4, k / 7 * Math.PI * 2, 0, 'YXZ'); l.translateY(2.2); }
  });
  // buses
  [[-28, 46, .05], [4, 50, -.02], [36, 47, .04]].forEach(([x, z, r]) => { const b = new THREE.Group(); b.position.set(x, 0, z); b.rotation.y = r; scene.add(b); add(new THREE.BoxGeometry(24, 3.6, 3.2), M('#f5f5f2', { r: .4 }), 0, 2.4, 0, b); add(new THREE.BoxGeometry(23.4, 1.2, 3.25), M('#1f2a33', { r: .2, m: .3 }), 0, 3, 0, b); add(new THREE.BoxGeometry(24.1, .5, 3.26), M('#1E5B46'), 0, 1.3, 0, b); [-8, 8].forEach(w => [-1.6, 1.6].forEach(s => { const t = add(Cyl(.6, .6, .4, 10), M('#222'), w, .6, s, b); t.rotation.x = Math.PI / 2; })); });
  const list = []; for (let i = 0; i < 260; i++) { const x = R(-36, 36), z = R(2, 38); if (Math.hypot(x + 3, z - 27) < 2.2 || Math.hypot(x + 9, z - 34) < 7) continue; list.push({ x, z, ry: Math.PI + R(-.6, .6) }); }
  crowd(list);
  hero(manGeo(SKINS[2]), -3, 27, Math.PI - .5);
  cam = persp(54, [-12, 3.6, 40], [14, 13, -10]);
  if (SHOWHUD) hud.innerHTML = `<div class="chip glass"><small>Miqat</small><b>Masjid Bir Ali</b></div><div class="obj glass">Sholat sunnah ihram, lalu <i>ucapkan niat</i> sebelum bus berangkat</div><div class="check glass"><span class="d">✓ Mandi besar</span><br><span class="d">✓ Wewangian di badan</span><br><span class="d">✓ Pakaian ihram</span><br><span class="n">○ Sholat sunnah ihram</span><br><span style="opacity:.7">○ Niat & talbiyah</span></div><div class="sub glass"><div class="ar">“Labbaika Allahumma 'umratan”</div><div class="id">Aku penuhi panggilan-Mu ya Allah, untuk berumroh</div></div><div class="stick"></div><div class="act"><div><span>🤍</span>NIAT</div></div>`;
}

if (SC === 'hotel') {
  scene.background = new THREE.Color('#2b241c');
  scene.add(new THREE.HemisphereLight('#fff1dc', '#6e5a44', .9));
  const sun = new THREE.DirectionalLight('#ffe2b0', 3.2); sun.position.set(-14, 9, 2); sun.target.position.set(1, 0, 0); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8 }); scene.add(sun, sun.target);
  const lamp = new THREE.PointLight('#ffcf8a', 8, 8, 1.5); lamp.position.set(2.6, 2.1, -2.2); scene.add(lamp);
  const RW = 8, RD = 7, RH = 3.2;
  const carpet = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#7b2f2a'; g.fillRect(0, 0, w, h); g.strokeStyle = '#c99a4a'; g.lineWidth = 6; g.strokeRect(30, 30, w - 60, h - 60); g.strokeStyle = 'rgba(201,154,74,.5)'; g.lineWidth = 3; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(w / 2, h / 2, 30 + i * 30, 0, 7); g.stroke(); } });
  const fl = add(new THREE.PlaneGeometry(RW, RD), M('#c7b79c', { r: .9 }), 0, 0, 0); fl.rotation.x = -Math.PI / 2;
  const rug = add(new THREE.PlaneGeometry(3.4, 2.6), M('#fff', { map: carpet, flat: false }), .4, .01, 1.2); rug.rotation.x = -Math.PI / 2;
  const wl = M('#eadfcc', { r: .95 });
  add(new THREE.BoxGeometry(RW, RH, .2), wl, 0, RH / 2, -RD / 2);
  // left wall with window (x = -RW/2)
  add(new THREE.BoxGeometry(.2, RH, 2.2), wl, -RW / 2, RH / 2, -RD / 2 + 1.1); add(new THREE.BoxGeometry(.2, RH, 2.2), wl, -RW / 2, RH / 2, RD / 2 - 1.1);
  add(new THREE.BoxGeometry(.2, .7, 2.6), wl, -RW / 2, .35, 0); add(new THREE.BoxGeometry(.2, .6, 2.6), wl, -RW / 2, RH - .3, 0);
  add(new THREE.BoxGeometry(RW, .2, RD), M('#f3ece0'), 0, RH + .1, 0, scene, false);
  // view outside: sky + green dome
  const sky = add(new THREE.PlaneGeometry(40, 20), M('#bfe0ff', { e: '#cfe6ff', ei: .9 }), -12, 4, 0, scene, false); sky.rotation.y = Math.PI / 2;
  add(new THREE.SphereGeometry(1.6, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), M('#3f9a5c', { e: '#1f5a33', ei: .4, flat: false }), -10, 1.4, .4, scene, false);
  add(Cyl(1.6, 1.6, 1.4, 16), M('#e7dcc6', { e: '#6d6352', ei: .3 }), -10, .7, .4, scene, false);
  [-1.6, 2.4].forEach(z => { add(Cyl(.3, .35, 6, 8), M('#efe5d2', { e: '#6d6352', ei: .3 }), -10.5, 3, z, scene, false); });
  // curtains
  [-1.45, 1.45].forEach(z => add(new THREE.BoxGeometry(.12, RH - .2, .45), M('#b99868'), -RW / 2 + .2, RH / 2, z));
  // bed
  add(new THREE.BoxGeometry(2.4, .5, 3.2), M('#5d4a38'), 2.3, .25, -1.6); add(new THREE.BoxGeometry(2.3, .3, 3.1), M('#ffffff', { r: .95 }), 2.3, .62, -1.6);
  add(new THREE.BoxGeometry(2.5, 1.1, .15), M('#5d4a38'), 2.3, .85, -3.3);
  add(new THREE.BoxGeometry(.9, .14, .6), M('#f7f4ec'), 1.8, .84, -1.0).rotation.y = .1; add(new THREE.BoxGeometry(.8, .12, .55), M('#f7f4ec'), 1.85, .97, -1.05).rotation.y = -.05; // folded ihram
  add(new THREE.BoxGeometry(.5, .16, .3), M('#6b5a46'), 2.9, .85, -.6); // sandals
  // suitcase & nightstand
  add(new THREE.BoxGeometry(.75, 1.0, .4), M('#2f6b55', { r: .5 }), 3.4, .5, .9).rotation.y = -.3;
  add(new THREE.BoxGeometry(.7, .6, .6), M('#6e5843'), 3.7, .3, -3.0); add(Cyl(.15, .2, .45, 8), M('#f3e3c4', { e: '#ffcf8a', ei: .8 }), 3.7, .85, -3.0);
  // mirror & perfume table
  add(new THREE.BoxGeometry(1.2, 1.6, .06), M('#a9bccb', { m: .2, r: .15, e: '#3d4a55', ei: .4 }), -1.1, 1.6, -RD / 2 + .15);
  add(new THREE.BoxGeometry(1.5, .1, .5), M('#6e5843'), -1.1, .8, -RD / 2 + .4); add(new THREE.BoxGeometry(.08, .8, .4), M('#6e5843'), -1.75, .4, -RD / 2 + .4); add(new THREE.BoxGeometry(.08, .8, .4), M('#6e5843'), -.45, .4, -RD / 2 + .4);
  add(Cyl(.06, .07, .18, 8), M('#e8c870', { m: .7, r: .2 }), -1.0, .94, -RD / 2 + .4);
  // prayer mat
  const pm = add(new THREE.PlaneGeometry(.7, 1.2), M('#1E5B46'), -1.9, .015, .9); pm.rotation.x = -Math.PI / 2;
  hero(manGeo(SKINS[2]), -.9, -1.6, Math.PI);
  cam = persp(56, [2.4, 2.25, 3.2], [-1.4, 1.1, -2.2]);
  if (SHOWHUD) hud.innerHTML = `<div class="chip glass"><small>Hotel · Madinah</small><b>Persiapan Ihram</b></div><div class="obj glass">Pakai <i>wewangian di badan</i> sebelum memakai pakaian ihram</div><div class="check glass"><span class="d">✓ Mandi besar</span><br><span class="n">○ Wewangian di badan</span><br><span style="opacity:.7">○ Pakaian ihram</span><br><span style="opacity:.7">○ Naik bus ke Bir Ali</span></div><div class="sub glass"><div class="ar">Parfum hanya di badan — bukan di kain ihram</div><div class="id">Setelah niat di miqat, parfum menjadi larangan</div></div><div class="stick"></div><div class="act"><div><span>🧴</span>PAKAI</div></div>`;
}

renderer.render(scene, cam);
window.READY = true;
