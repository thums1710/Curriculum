/* =========================================================
   Personagem 3D do Leonardo (Three.js, geometria esculpida por código)
   - Busto no hero: a cabeça segue o mouse e pisca
   - Cena da mesa em "O que eu faço": digitando no computador
   ========================================================= */
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { ParametricGeometry } from 'three/addons/geometries/ParametricGeometry.js';

const COLORS = {
  skin: 0xf2bc98, hair: 0x4a2c1a, blazer: 0x1c2130, lapel: 0x2e3852, tee: 0x6c84a8,
  pants: 0x262d3d, eye: 0x0c0a0a, brow: 0x3e2618, frame: 0x141418, lip: 0x9a4d43,
  shoe: 0xf1f1f1, desk: 0xedf0f5, dark: 0x1a1f2b, accent: 0x5b9cff,
};

/* ---------- Ruído 3D (value noise + fbm) ---------- */
const PERM = new Uint8Array(512);
{
  const p = [...Array(256).keys()];
  let seed = 7;
  for (let i = 255; i > 0; i--) { seed = (seed * 16807) % 2147483647; const j = seed % (i + 1); [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 512; i++) PERM[i] = p[i & 255];
}
const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const lerp = (a, b, t) => a + (b - a) * t;
const hash = (x, y, z) => PERM[PERM[PERM[x & 255] + (y & 255)] + (z & 255)] / 255;
function noise3(x, y, z) {
  const X = Math.floor(x), Y = Math.floor(y), Z = Math.floor(z);
  const u = fade(x - X), v = fade(y - Y), w = fade(z - Z);
  return lerp(
    lerp(lerp(hash(X, Y, Z), hash(X + 1, Y, Z), u), lerp(hash(X, Y + 1, Z), hash(X + 1, Y + 1, Z), u), v),
    lerp(lerp(hash(X, Y, Z + 1), hash(X + 1, Y, Z + 1), u), lerp(hash(X, Y + 1, Z + 1), hash(X + 1, Y + 1, Z + 1), u), v),
    w) * 2 - 1;
}
const fbm = (x, y, z) => noise3(x, y, z) * 0.6 + noise3(x * 2.1, y * 2.1, z * 2.1) * 0.28 + noise3(x * 4.3, y * 4.3, z * 4.3) * 0.12;
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/* ---------- Helpers ---------- */
function mesh(geo, material, pos = [0, 0, 0], scale, rot) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(...pos);
  if (scale) m.scale.set(...scale);
  if (rot) m.rotation.set(...rot);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}
function rod(a, b, r, material) {
  const A = new THREE.Vector3(...a);
  const B = new THREE.Vector3(...b);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, A.distanceTo(B), 20), material);
  m.position.copy(A).add(B).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize());
  m.castShadow = true;
  return m;
}
const tube = (points, r, material, seg = 48, radial = 20) =>
  mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p))), seg, r, radial), material);

/** Esfera de alta resolução sem costura, deformada por fn(dir) -> Vector3 */
function sculpt(fn, w = 160, h = 120) {
  let g = new THREE.SphereGeometry(1, w, h);
  g.deleteAttribute('normal');
  g.deleteAttribute('uv');
  g = mergeVertices(g);
  const pos = g.attributes.position;
  const d = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    d.fromBufferAttribute(pos, i).normalize();
    const p = fn(d);
    pos.setXYZ(i, p.x, p.y, p.z);
  }
  g.computeVertexNormals();
  return g;
}

/* ---------- Forma da cabeça (cubo arredondado, mandíbula mais estreita) ---------- */
function headPoint(d, out = new THREE.Vector3()) {
  const P = 2.7;
  const n = Math.pow(Math.abs(d.x) ** P + Math.abs(d.y) ** P + Math.abs(d.z) ** P, 1 / P);
  let x = d.x / n, y = d.y / n, z = d.z / n;
  const low = Math.max(0, -y);
  const top = Math.max(0, y);
  x *= 1.0 - 0.13 * low * low + 0.03 * top;
  z *= 0.9 - 0.06 * low * low;
  // bochechas levemente cheias na frente
  x *= 1 + 0.04 * Math.exp(-((y + 0.35) ** 2) / 0.06) * Math.max(0, z);
  // maçãs do rosto levantadas pelo sorriso (esculpidas na própria cabeça, sem emenda)
  const front = Math.max(0, z);
  const apple = Math.exp(-(((Math.abs(x) - 0.42) ** 2) / 0.028 + ((y + 0.27) ** 2) / 0.018)) * front;
  const k = 1 + 0.075 * apple;
  // leve afundado entre a bochecha e o canto da boca (sulco do sorriso)
  const fold = Math.exp(-(((Math.abs(x) - 0.3) ** 2) / 0.004 + ((y + 0.42) ** 2) / 0.01)) * front;
  const f = 1 - 0.012 * fold;
  return out.set(x * 0.98 * k * f, y * 1.12 * (1 + 0.02 * apple), z * k * f);
}

/* Linha do cabelo: altura por ângulo (0 = frente, PI = nuca) */
function hairMask(d) {
  const phi = Math.atan2(d.x, d.z);
  const h = -0.035 + 0.51 * Math.cos(phi) - 0.055 * Math.cos(2 * phi);
  // pequeno "bico" de entrada nas têmporas
  const temple = 0.08 * Math.exp(-((Math.abs(phi) - 0.75) ** 2) / 0.03);
  return smooth(h + temple - 0.02, h + temple + 0.13, d.y);
}

function hairPoint(d) {
  const base = headPoint(d);
  const m = hairMask(d);
  const phi = Math.atan2(d.x, d.z);
  const top = smooth(0.15, 0.95, d.y);
  // volume: mais em cima, topete jogado para a direita/frente
  const quiff = 0.16 * Math.exp(-((phi - 0.35) ** 2) / 0.35) * smooth(0.35, 0.85, d.y);
  const thick = 0.07 + 0.09 * top + quiff;
  // mechas: tufos grandes + fios penteados para trás
  const clumps = fbm(d.x * 3.4 + 4, d.y * 3.4, d.z * 3.4) * 0.075;
  // fios penteados para trás/lado: sulcos marcados (ruído "ridged")
  const sweep = d.z * 2.2 + d.x * 1.2;
  const ridge = 1 - Math.abs(noise3(d.x * 9 + sweep, d.y * 5, d.z * 9 - sweep * 0.5));
  const strands = (ridge * ridge - 0.5) * 0.045;
  const r = m * (thick + clumps + strands) - (1 - m) * 0.04;
  const len = base.length();
  return base.multiplyScalar((len + r) / len);
}

/* ---------- Materiais ---------- */
function materials() {
  const fabric = (color) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.85, sheen: 1, sheenRoughness: 0.75, sheenColor: new THREE.Color(color).lerp(new THREE.Color(0xffffff), 0.2) });
  return {
    skin: new THREE.MeshPhysicalMaterial({ color: COLORS.skin, roughness: 0.62, sheen: 0.6, sheenRoughness: 0.5, sheenColor: new THREE.Color(0xff9c7c) }),
    hair: new THREE.MeshPhysicalMaterial({ color: COLORS.hair, roughness: 0.62, sheen: 0.7, sheenRoughness: 0.4, sheenColor: new THREE.Color(0xb07a52) }),
    brow: new THREE.MeshStandardMaterial({ color: COLORS.brow, roughness: 0.7 }),
    eye: new THREE.MeshPhysicalMaterial({ color: COLORS.eye, roughness: 0.08, clearcoat: 1, clearcoatRoughness: 0.03 }),
    lip: new THREE.MeshStandardMaterial({ color: COLORS.lip, roughness: 0.6 }),
    mouthIn: new THREE.MeshStandardMaterial({ color: 0x4a1414, roughness: 0.8 }),
    tongue: new THREE.MeshStandardMaterial({ color: 0xc8605e, roughness: 0.5 }),
    teeth: new THREE.MeshPhysicalMaterial({ color: 0xfbfaf6, roughness: 0.25, clearcoat: 0.6 }),
    frame: new THREE.MeshPhysicalMaterial({ color: COLORS.frame, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.1 }),
    lens: new THREE.MeshPhysicalMaterial({ color: 0xdfe9ff, transparent: true, opacity: 0.14, roughness: 0, clearcoat: 1, depthWrite: false }),
    blazer: new THREE.MeshPhysicalMaterial({ color: COLORS.blazer, roughness: 0.72, sheen: 0.6, sheenRoughness: 0.6, sheenColor: new THREE.Color(0x56627e), side: THREE.DoubleSide }),
    lapel: new THREE.MeshPhysicalMaterial({ color: COLORS.lapel, roughness: 0.45, clearcoat: 0.25, clearcoatRoughness: 0.4, sheen: 0.5, sheenColor: new THREE.Color(0x6a7898), side: THREE.DoubleSide }),
    tee: fabric(COLORS.tee),
    button: new THREE.MeshPhysicalMaterial({ color: 0x0d0f15, roughness: 0.3, clearcoat: 1 }),
    pants: fabric(COLORS.pants),
    shoe: new THREE.MeshPhysicalMaterial({ color: COLORS.shoe, roughness: 0.5, clearcoat: 0.3 }),
  };
}

/* Forma de retângulo arredondado (para a armação dos óculos) */
function roundedRect(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/* ---------- Personagem ---------- */
function buildCharacter({ seated = false } = {}) {
  const M = materials();
  const root = new THREE.Group();
  const headPivot = new THREE.Group();
  root.add(headPivot);
  const head = new THREE.Group();
  headPivot.add(head);

  // Cabeça
  const skull = mesh(sculpt((d) => headPoint(d)), M.skin);
  head.add(skull);
  skull.updateMatrixWorld(true);

  // Projeta um ponto (x, y) na superfície frontal do rosto
  const ray = new THREE.Raycaster();
  const onFace = (x, y) => {
    ray.set(new THREE.Vector3(x, y, 5), new THREE.Vector3(0, 0, -1));
    const hit = ray.intersectObject(skull)[0];
    return { p: hit.point.clone(), n: hit.face.normal.clone() };
  };
  const orient = (obj, n) => obj.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);

  // Cabelo
  head.add(mesh(sculpt(hairPoint, 200, 150), M.hair));

  // Orelhas
  for (const s of [-1, 1]) {
    const ear = new THREE.Group();
    const side = headPoint(new THREE.Vector3(s, -0.06, -0.05).normalize());
    ear.position.set(side.x - s * 0.03, -0.1, -0.05);
    ear.rotation.y = s * 0.25;
    ear.add(mesh(new THREE.SphereGeometry(0.2, 32, 32), M.skin, [0, 0, 0], [0.42, 1, 0.75]));
    ear.add(mesh(new THREE.TorusGeometry(0.11, 0.03, 12, 32), M.skin, [s * 0.05, 0, 0], [1, 1.5, 1], [0, Math.PI / 2, 0]));
    head.add(ear);
  }

  // Olhos: ovais pretos brilhantes, encaixados no rosto
  const eyes = [];
  for (const s of [-1, 1]) {
    const { p, n } = onFace(s * 0.33, -0.02);
    const eye = new THREE.Group();
    eye.position.copy(p).addScaledVector(n, -0.025);
    orient(eye, n);
    eye.add(mesh(new THREE.SphereGeometry(1, 48, 48), M.eye, [0, 0, 0], [0.12, 0.175, 0.07]));
    head.add(eye);
    eyes.push(eye);
  }

  // Sobrancelhas (arcos finos)
  for (const s of [-1, 1]) {
    const pts = [-0.13, -0.04, 0.05, 0.13].map((t, i) => {
      const x = s * (0.34 + t);
      const y = 0.3 + 0.035 * Math.sin(((i) / 3) * Math.PI) - (s * t > 0 ? 0.01 : 0);
      const { p, n } = onFace(x, y);
      return p.addScaledVector(n, 0.012).toArray();
    });
    head.add(tube(pts, 0.024, M.brow, 24, 12));
  }

  // Nariz: arredondado, levemente triangular apontando para baixo
  {
    const { p, n } = onFace(0, -0.2);
    const geo = new THREE.SphereGeometry(1, 40, 40);
    const a = geo.attributes.position;
    for (let i = 0; i < a.count; i++) {
      const y = a.getY(i);
      a.setX(i, a.getX(i) * (1 + 0.35 * Math.max(0, -y)));
      a.setZ(i, a.getZ(i) * (1 + 0.5 * Math.max(0, -y)));
    }
    geo.computeVertexNormals();
    const nose = mesh(geo, M.skin, [0, 0, 0], [0.1, 0.13, 0.1]);
    nose.position.copy(p).addScaledVector(n, 0.01);
    head.add(nose);
  }

  // Sorriso aberto mostrando os dentes de cima (como na foto)
  {
    // Projeta uma forma 2D na superfície do rosto
    const decal = (shape, lift, material, seg = 32) => {
      const geo = new THREE.ShapeGeometry(shape, seg);
      const a = geo.attributes.position;
      for (let i = 0; i < a.count; i++) {
        const { p, n } = onFace(a.getX(i), a.getY(i));
        p.addScaledVector(n, lift);
        a.setXYZ(i, p.x, p.y, p.z);
      }
      geo.computeVertexNormals();
      const m = mesh(geo, material);
      m.castShadow = false;
      return m;
    };
    const W = 0.22;        // meia largura da boca
    const TOP = -0.37;     // cantos (puxados para cima)
    const upper = (x) => TOP - 0.035 * (1 - (x / W) ** 2);     // linha do lábio de cima
    const lower = (x) => TOP - 0.16 * Math.sqrt(Math.max(0, 1 - (x / W) ** 2)); // arco de baixo
    const outline = (fnTop, fnBottom, w, n = 28) => {
      const sh = new THREE.Shape();
      for (let i = 0; i <= n; i++) { const x = -w + (2 * w * i) / n; i ? sh.lineTo(x, fnTop(x)) : sh.moveTo(x, fnTop(x)); }
      for (let i = n; i >= 0; i--) { const x = -w + (2 * w * i) / n; sh.lineTo(x, fnBottom(x)); }
      return sh;
    };

    // interior da boca
    head.add(decal(outline(upper, lower, W), 0.004, M.mouthIn));
    // língua
    {
      const t = new THREE.Shape();
      t.absellipse(0, TOP - 0.135, 0.1, 0.03, 0, Math.PI * 2);
      head.add(decal(t, 0.006, M.tongue));
    }
    // dentes de cima
    const TW = W * 0.86;
    head.add(decal(outline((x) => upper(x) - 0.004, (x) => upper(x) - 0.06 * Math.sqrt(Math.max(0, 1 - (x / TW) ** 2)) - 0.004, TW), 0.008, M.teeth));
    // contorno dos lábios (mais grosso embaixo)
    const ring = [];
    for (let i = 0; i <= 24; i++) { const x = -W + (2 * W * i) / 24; ring.push([x, upper(x) + 0.006]); }
    for (let i = 24; i >= 0; i--) { const x = -W + (2 * W * i) / 24; ring.push([x, lower(x) - 0.004]); }
    const toFace = ([x, y], lift) => { const { p, n } = onFace(x, y); return p.addScaledVector(n, lift).toArray(); };
    head.add(tube(ring.slice(0, 25).map((q) => toFace(q, 0.006)), 0.011, M.lip, 40, 8));
    head.add(tube(ring.slice(25).map((q) => toFace(q, 0.008)), 0.017, M.lip, 40, 10));
    // cantinhos da boca
    for (const s of [-1, 1]) {
      const { p, n } = onFace(s * (W + 0.01), TOP + 0.005);
      head.add(mesh(new THREE.SphereGeometry(0.02, 12, 12), M.lip, p.addScaledVector(n, 0.004).toArray()));
    }
  }

  // Óculos: armação retangular arredondada, fina
  {
    const glasses = new THREE.Group();
    const frameShape = roundedRect(0.42, 0.33, 0.11);
    frameShape.holes.push(roundedRect(0.36, 0.27, 0.085));
    const frameGeo = new THREE.ExtrudeGeometry(frameShape, { depth: 0.025, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.006, bevelSegments: 3, curveSegments: 24 });
    frameGeo.center();
    const lensGeo = new THREE.ShapeGeometry(roundedRect(0.36, 0.27, 0.085), 24);
    for (const s of [-1, 1]) {
      const { p } = onFace(s * 0.33, -0.01);
      const f = mesh(frameGeo, M.frame, [s * 0.33, -0.01, p.z + 0.085], null, [0, s * 0.14, 0]);
      glasses.add(f);
      glasses.add(mesh(lensGeo, M.lens, [s * 0.33, -0.01, p.z + 0.08], null, [0, s * 0.14, 0]));
      // haste até a orelha
      const ear = headPoint(new THREE.Vector3(s, 0.02, -0.05).normalize());
      glasses.add(tube([[s * 0.54, 0.05, p.z + 0.04], [s * 0.64, 0.05, p.z - 0.15], [ear.x + s * 0.01, 0.03, -0.05]], 0.016, M.frame, 20, 8));
    }
    const { p } = onFace(0, 0.06);
    glasses.add(tube([[-0.12, 0.04, p.z + 0.085], [0, 0.075, p.z + 0.1], [0.12, 0.04, p.z + 0.085]], 0.016, M.frame, 16, 8));
    glasses.traverse((o) => { o.castShadow = false; });
    head.add(glasses);
  }

  // Blush suave nas bochechas (degradê transparente projetado no rosto)
  {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, 'rgba(240,120,110,0.55)');
    grd.addColorStop(0.55, 'rgba(240,120,110,0.22)');
    grd.addColorStop(1, 'rgba(240,120,110,0)');
    g.fillStyle = grd; g.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    const blushMat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, depthWrite: false, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -2 });
    for (const sx of [-1, 1]) {
      const cx = sx * 0.43, cy = -0.27, r = 0.17;
      const geo = new THREE.CircleGeometry(r, 40, 0, Math.PI * 2);
      geo.scale(1, 0.75, 1);
      geo.translate(cx, cy, 0);
      const a = geo.attributes.position;
      const uv = geo.attributes.uv;
      for (let i = 0; i < a.count; i++) {
        const x = a.getX(i), y = a.getY(i);
        uv.setXY(i, (x - cx) / (2 * r) + 0.5, (y - cy) / (1.5 * r) + 0.5);
        const { p, n } = onFace(x, y);
        p.addScaledVector(n, 0.003);
        a.setXYZ(i, p.x, p.y, p.z);
      }
      geo.computeVertexNormals();
      const blush = new THREE.Mesh(geo, blushMat);
      blush.renderOrder = 2;
      head.add(blush);
    }
  }

  // Pescoço
  const body = new THREE.Group();
  root.add(body);
  body.add(mesh(new THREE.CylinderGeometry(0.3, 0.33, 0.7, 32), M.skin, [0, -1.15, -0.05]));

  // Perfil do tronco (raio, altura) — usado pela camiseta e pelo blazer
  const curve = new THREE.SplineCurve([
    new THREE.Vector2(0.45, -1.22), new THREE.Vector2(0.85, -1.36), new THREE.Vector2(1.18, -1.58),
    new THREE.Vector2(1.34, -1.95), new THREE.Vector2(1.38, -2.5), new THREE.Vector2(1.34, -3.1),
    new THREE.Vector2(1.26, -3.55), new THREE.Vector2(0.9, -3.68), new THREE.Vector2(0.01, -3.7),
  ]);
  const DEPTH = 0.74;

  // Camiseta azul-acinzentada (base do tronco) + gola careca
  // (pontos de baixo para cima para as normais apontarem para fora)
  const teeGeo = new THREE.LatheGeometry(curve.getPoints(48).reverse(), 96);
  {
    // volume do peito: empurra a frente para fora entre o pescoço e o botão
    const a = teeGeo.attributes.position;
    for (let i = 0; i < a.count; i++) {
      const x = a.getX(i), y = a.getY(i), z = a.getZ(i);
      if (z <= 0) continue;
      const chest = Math.exp(-((y + 1.95) ** 2) / 0.28) * Math.exp(-(x * x) / 0.25);
      a.setZ(i, z * (1 + 0.12 * chest));
    }
    teeGeo.computeVertexNormals();
  }
  body.add(mesh(teeGeo, M.tee, [0, 0, -0.05], [1, 1, DEPTH]));
  body.add(mesh(new THREE.TorusGeometry(0.36, 0.055, 16, 64), M.tee, [0, -1.33, -0.02], [1.05, 1, 0.95], [Math.PI / 2 - 0.12, 0, 0]));

  // Blazer: casca aberta em "V" na frente, fechada num botão
  const BUTTON_Y = -2.75;
  const gap = (y) => (y > BUTTON_Y
    ? 0.05 + 0.6 * smooth(BUTTON_Y, -1.3, y)
    : 0.05 + 0.16 * smooth(BUTTON_Y, -3.6, y));
  const shellPoint = (phi, v, grow, target) => {
    const q = curve.getPoint(v);
    const r = q.x * grow;
    return target.set(r * Math.sin(phi), q.y, r * Math.cos(phi) * DEPTH - 0.05);
  };
  const V_END = 0.78; // barra do blazer (antes de fechar no fundo)
  const blazerGeo = new ParametricGeometry((u, v, t) => {
    const y = curve.getPoint(v * V_END).y;
    const g = gap(y);
    const phi = g + u * (Math.PI * 2 - 2 * g);
    return shellPoint(phi, v * V_END, 1.06, t);
  }, 96, 64);
  body.add(mesh(blazerGeo, M.blazer));

  // Lapelas: faixas largas em cima que afinam até o botão
  const V_LAPEL = 0.47; // até a altura do botão
  for (const s of [-1, 1]) {
    const lapelGeo = new ParametricGeometry((u, v, t) => {
      const vv = 0.02 + v * (V_LAPEL - 0.02);
      const y = curve.getPoint(vv).y;
      const g = gap(y);
      const w = 0.42 * smooth(BUTTON_Y, -1.55, y) * (1 - 0.35 * smooth(-1.55, -1.25, y)) + 0.015;
      const phi = s * (g + u * w);
      return shellPoint(phi, vv, 1.085 - 0.02 * u, t);
    }, 12, 40);
    body.add(mesh(lapelGeo, M.lapel));
  }
  // Gola do blazer: arco só atrás do pescoço (abre na frente)
  {
    const collar = mesh(new THREE.TorusGeometry(0.5, 0.075, 16, 64, Math.PI), M.lapel, [0, -1.32, -0.08], [1.08, 1, 0.92]);
    collar.rotation.set(-Math.PI / 2 - 0.12, 0, Math.PI);
    body.add(collar);
  }
  // Botões
  for (const y of [BUTTON_Y, -3.2]) {
    const q = curve.getPoint(0.47);
    body.add(mesh(new THREE.SphereGeometry(0.055, 16, 16), M.button, [0, y, q.x * 1.07 * DEPTH - 0.05 + 0.02], [1, 1, 0.5]));
  }

  // Braços: manga do blazer + mão
  const arms = [];
  const paths = {
    crossed: (s) => (s < 0
      ? [[0, 0, 0], [0.15, -0.55, 0.25], [0.25, -0.98, 0.78], [-0.55, -0.84, 1.5], [-1.55, -0.72, 1.42]]
      : [[0, 0, 0], [0.15, -0.55, 0.22], [0.25, -1.05, 0.72], [-0.55, -1.02, 1.28], [-1.5, -0.92, 1.2]]),
    typing: () => [[0, 0, 0], [0.08, -0.6, 0.3], [0.1, -0.92, 0.9], [-0.22, -0.55, 1.5]],
  };
  for (const s of [-1, 1]) {
    const arm = new THREE.Group();
    arm.position.set(s * 1.05, -1.72, -0.05);
    const raw = seated ? paths.typing(s) : paths.crossed(s);
    const pts = raw.map(([x, y, z]) => [s * x, y, z]);
    arm.add(tube(pts, 0.29, M.blazer, 48, 24));
    arm.add(mesh(new THREE.SphereGeometry(0.29, 24, 24), M.blazer));
    const end = new THREE.Vector3(...pts[pts.length - 1]);
    const prev = new THREE.Vector3(...pts[pts.length - 2]);
    const dir = end.clone().sub(prev).normalize();
    const cuff = mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.06, 24), M.blazer);
    cuff.position.copy(end);
    cuff.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    arm.add(cuff);
    const hand = new THREE.Group();
    hand.position.copy(end).addScaledVector(dir, 0.18);
    hand.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir);
    hand.add(mesh(new THREE.SphereGeometry(1, 32, 32), M.skin, [0, -0.04, 0], [0.19, 0.23, 0.15]));
    hand.add(mesh(new THREE.SphereGeometry(1, 20, 20), M.skin, [-s * 0.15, 0.02, 0.06], [0.07, 0.12, 0.07], [0, 0, s * 0.5]));
    arm.add(hand);
    arm.userData.side = s;
    body.add(arm);
    arms.push(arm);
  }

  if (seated) {
    for (const s of [-1, 1]) {
      const x = s * 0.48;
      body.add(rod([x, -3.4, -0.1], [x, -3.4, 1.2], 0.38, M.pants));
      body.add(mesh(new THREE.SphereGeometry(0.38, 24, 24), M.pants, [x, -3.4, 1.2]));
      body.add(rod([x, -3.4, 1.25], [x, -4.45, 1.3], 0.32, M.pants));
      body.add(mesh(new THREE.SphereGeometry(1, 24, 24), M.shoe, [x, -4.6, 1.48], [0.3, 0.2, 0.46]));
    }
  }

  return { root, headPivot, body, eyes, arms };
}

/* ---------- Mesa ---------- */
function screenTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 320;
  const g = c.getContext('2d');
  g.fillStyle = '#0c1630'; g.fillRect(0, 0, 512, 320);
  g.fillStyle = '#16244a'; g.fillRect(0, 0, 512, 26);
  ['#ff6b6b', '#ffd166', '#06d6a0'].forEach((col, i) => { g.fillStyle = col; g.beginPath(); g.arc(18 + i * 18, 13, 5, 0, 7); g.fill(); });
  const palette = ['#5b9cff', '#9ec5ff', '#06d6a0', '#ffd166', '#c792ea', '#8899bb'];
  for (let i = 0; i < 13; i++) {
    let x = 22 + (i % 4 === 0 ? 0 : 24 * ((i % 3) + 1));
    for (let j = 0; j < 1 + ((i * 7) % 4); j++) {
      const w = 30 + ((i * 37 + j * 53) % 90);
      g.fillStyle = palette[(i + j * 2) % palette.length];
      g.fillRect(x, 44 + i * 20, w, 8);
      x += w + 10;
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function floorGlow() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, 'rgba(160,190,255,.45)');
  grd.addColorStop(1, 'rgba(160,190,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  return new THREE.Mesh(
    new THREE.PlaneGeometry(14, 14),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })
  );
}

function rbox(w, h, d, r, material, pos) {
  // caixa com cantos arredondados (extrusão com chanfro)
  const shape = roundedRect(w - 2 * r, d - 2 * r, Math.min(w, d) * 0.08);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: h - 2 * r, bevelEnabled: true, bevelThickness: r, bevelSize: r, bevelSegments: 4, curveSegments: 12 });
  geo.center();
  geo.rotateX(Math.PI / 2);
  return mesh(geo, material, pos);
}

function buildDesk() {
  const g = new THREE.Group();
  const white = new THREE.MeshPhysicalMaterial({ color: COLORS.desk, roughness: 0.4, clearcoat: 0.3 });
  const dark = new THREE.MeshPhysicalMaterial({ color: COLORS.dark, roughness: 0.45, clearcoat: 0.4 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x2b3245, roughness: 0.4, metalness: 0.4 });

  g.add(rbox(4.4, 0.16, 2.1, 0.05, white, [0, -2.52, 2.15]));
  g.add(rbox(4.3, 1.1, 0.08, 0.03, white, [0, -3.1, 3.15]));
  for (const x of [-2.05, 2.05]) for (const z of [1.2, 3.1]) g.add(mesh(new THREE.BoxGeometry(0.12, 2.25, 0.12), dark, [x, -3.7, z]));

  g.add(rbox(1.55, 0.08, 0.5, 0.03, dark, [0, -2.4, 1.6]));
  g.add(mesh(new THREE.BoxGeometry(1.42, 0.02, 0.38), new THREE.MeshStandardMaterial({ color: 0x3a4560 }), [0, -2.35, 1.6]));
  g.add(mesh(new THREE.SphereGeometry(0.13, 20, 20), dark, [1.25, -2.42, 1.65], [0.8, 0.45, 1.1]));
  g.add(mesh(new THREE.CylinderGeometry(0.17, 0.15, 0.36, 32), new THREE.MeshPhysicalMaterial({ color: COLORS.accent, roughness: 0.3, clearcoat: 0.6 }), [-1.55, -2.26, 1.75]));

  g.add(mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.05, 32), steel, [0, -2.42, 2.75]));
  g.add(mesh(new THREE.BoxGeometry(0.12, 0.9, 0.08), steel, [0, -1.98, 2.78]));
  g.add(rbox(2.35, 1.45, 0.09, 0.03, dark, [0, -0.95, 2.78]));
  const screen = mesh(new THREE.PlaneGeometry(2.2, 1.3), new THREE.MeshBasicMaterial({ map: screenTexture() }), [0, -0.95, 2.73], null, [0, Math.PI, 0]);
  screen.castShadow = false;
  g.add(screen);
  const glow = new THREE.PointLight(COLORS.accent, 6, 4, 1.5);
  glow.position.set(0, -0.95, 2.2);
  g.add(glow);

  g.add(rbox(1.9, 0.22, 1.7, 0.08, steel, [0, -3.78, 0.3]));
  g.add(mesh(new THREE.BoxGeometry(1.9, 1.9, 0.2), steel, [0, -2.75, -0.95], null, [-0.08, 0, 0]));
  g.add(mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.9, 12), dark, [0, -4.3, 0.3]));
  g.add(mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.06, 5), dark, [0, -4.77, 0.3]));

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.ShadowMaterial({ opacity: 0.45 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -4.8;
  floor.receiveShadow = true;
  g.add(floor);
  const spot = floorGlow();
  spot.rotation.x = -Math.PI / 2;
  spot.position.set(0, -4.79, 1.2);
  g.add(spot);
  return g;
}

/* ---------- Cena genérica ---------- */
const pointer = { x: 0, y: 0 };
window.addEventListener('pointermove', (e) => {
  pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
}, { passive: true });

function makeStage(container, { shadows = false } = {}) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.3;

  // luz de estúdio: key suave à esquerda, fill, contraluz azul
  scene.add(new THREE.HemisphereLight(0xdde8ff, 0x1a2238, 0.35));
  const key = new THREE.DirectionalLight(0xfff1e4, 3.0);
  key.position.set(-4.5, 4.5, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 30 });
  key.shadow.radius = 6;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xbcd2ff, 0.5);
  fill.position.set(5, 1, 4);
  scene.add(fill);
  const rimL = new THREE.DirectionalLight(COLORS.accent, 3.5);
  rimL.position.set(-6, 3, -5);
  scene.add(rimL);
  const rimR = new THREE.DirectionalLight(0x9fc2ff, 2.2);
  rimR.position.set(6, 4, -5);
  scene.add(rimR);
  if (!shadows) key.castShadow = true;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = container;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(container);
  resize();

  let visible = true;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(container);

  return { renderer, scene, camera, isVisible: () => visible };
}

function blinker(eyes) {
  let next = 1.5 + Math.random() * 3;
  return (t) => {
    const d = t - next;
    let s = 1;
    if (d > 0 && d < 0.16) s = Math.max(0.08, Math.abs(d - 0.08) / 0.08);
    else if (d >= 0.16) next = t + 2 + Math.random() * 3.5;
    eyes.forEach((e) => { e.scale.y = s; });
  };
}

/* ---------- Hero: busto ---------- */
function heroScene(container) {
  const { renderer, scene, camera, isVisible } = makeStage(container);
  const ch = buildCharacter();
  scene.add(ch.root);
  camera.fov = 30;
  camera.position.set(0, -0.55, 9.2);
  camera.lookAt(0, -1.0, 0);

  const blink = blinker(ch.eyes);
  const look = { x: 0, y: 0 };
  const clock = new THREE.Clock();

  renderer.setAnimationLoop(() => {
    if (!isVisible()) return;
    const t = clock.getElapsedTime();
    look.x += (pointer.x - look.x) * 0.06;
    look.y += (pointer.y - look.y) * 0.06;
    ch.headPivot.rotation.y = look.x * 0.5;
    ch.headPivot.rotation.x = look.y * 0.2 + Math.sin(t * 1.1) * 0.012;
    ch.headPivot.rotation.z = -look.x * 0.05;
    ch.body.rotation.y = look.x * 0.12;
    ch.root.position.y = Math.sin(t * 1.6) * 0.025;
    blink(t);
    renderer.render(scene, camera);
  });
}

/* ---------- O que eu faço: mesa ---------- */
function deskScene(container) {
  const { renderer, scene, camera, isVisible } = makeStage(container, { shadows: true });
  const world = new THREE.Group();
  const inner = new THREE.Group();
  const ch = buildCharacter({ seated: true });
  inner.add(ch.root, buildDesk());
  inner.position.set(0, 1.9, -1.4);
  world.add(inner);
  world.rotation.y = -0.75;
  scene.add(world);
  camera.fov = 30;
  camera.position.set(0, 4.2, 15.5);
  camera.lookAt(0, -0.9, 0);

  const blink = blinker(ch.eyes);
  const clock = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    if (!isVisible()) return;
    const t = clock.getElapsedTime();
    ch.arms.forEach((a, i) => { a.rotation.x = Math.max(0, Math.sin(t * 11 + i * 2.1)) * -0.035; });
    ch.headPivot.rotation.x = 0.1 + Math.sin(t * 0.9) * 0.02;
    ch.headPivot.rotation.y = Math.sin(t * 0.35) * 0.12 + pointer.x * 0.08;
    world.rotation.y = -0.75 + pointer.x * 0.08;
    blink(t);
    renderer.render(scene, camera);
  });
}

/* ---------- Inicialização ---------- */
try {
  const hero = document.getElementById('heroChar');
  const desk = document.getElementById('deskChar');
  if (hero) { heroScene(hero); hero.classList.add('ready'); }
  if (desk) { deskScene(desk); desk.classList.add('ready'); }
  document.documentElement.classList.add('has-3d');
} catch (err) {
  console.warn('3D indisponível, usando foto.', err);
}
