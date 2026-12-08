import * as THREE from 'three';
import { toon, glow, pick, rand } from './mats';

export type Weather = 'none' | 'rain' | 'snow' | 'fireflies' | 'petals' | 'leaves' | 'stars';
export type ObstacleMotion = 'float' | 'roll' | 'still';

export interface Theme {
  sky: number;
  fogNear: number;
  fogFar: number;
  ground: number;
  road: [string, string, string]; // base, speckle, lane stripe
  edge: number;
  light: number; // sun intensity
  hemi: number;
  clouds: boolean;
  weather: Weather;
  scenery: (() => THREE.Object3D)[];
  sceneryNear?: boolean; // big props sit closer to the road (city, school)
  obstacle: () => THREE.Object3D;
  motion: ObstacleMotion;
  obstacleName: string;
}

const g = () => new THREE.Group();
const mesh = (geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0, shadow = true) => {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = shadow;
  return m;
};
const scaleRand = (o: THREE.Object3D, a = 0.8, b = 1.4) => { o.scale.setScalar(rand(a, b)); return o; };

// ---------- scenery props ----------
const tree = (leaves = [0x3c9a78, 0x4fb38f, 0x2f8466], trunk = 0x8b5a3c) => () => {
  const o = g();
  o.add(mesh(new THREE.CylinderGeometry(0.25, 0.35, 1.6, 6), toon(trunk), 0, 0.8));
  const c = pick(leaves);
  if (Math.random() < 0.5) o.add(mesh(new THREE.IcosahedronGeometry(1.5, 0), toon(c), 0, 2.7));
  else for (let i = 0; i < 3; i++) o.add(mesh(new THREE.ConeGeometry(1.6 - i * 0.4, 1.8, 7), toon(c), 0, 2 + i * 0.95));
  return scaleRand(o);
};
const pine = (c: number, cap?: number) => () => {
  const o = g();
  o.add(mesh(new THREE.CylinderGeometry(0.2, 0.3, 1.2, 6), toon(0x7a5238), 0, 0.6));
  for (let i = 0; i < 3; i++) {
    o.add(mesh(new THREE.ConeGeometry(1.5 - i * 0.4, 1.6, 7), toon(c), 0, 1.6 + i * 0.85));
    if (cap) o.add(mesh(new THREE.ConeGeometry(0.9 - i * 0.25, 0.6, 7), toon(cap), 0, 2.15 + i * 0.85));
  }
  return scaleRand(o, 0.9, 1.6);
};
const bush = (cols: number[], flowers = [0xff7a59, 0xffd23f, 0xffffff]) => () => {
  const o = g();
  const c = pick(cols);
  for (let i = 0; i < 3; i++) o.add(mesh(new THREE.IcosahedronGeometry(rand(0.5, 0.8), 0), toon(c), (i - 1) * 0.55, 0.4, Math.random() * 0.3));
  if (Math.random() < 0.6) o.add(mesh(new THREE.SphereGeometry(0.16, 6, 6), toon(pick(flowers)), 0, 0.95, 0.2));
  return o;
};
const rock = (c = 0x9aa5a0) => () => {
  const o = g();
  o.add(mesh(new THREE.DodecahedronGeometry(rand(0.6, 1.4), 0), toon(c), 0, 0.4));
  return o;
};
const house = (walls: number[], roofs: number[]) => () => {
  const o = g();
  const w = rand(2.2, 3.2), h = rand(1.8, 2.6);
  o.add(mesh(new THREE.BoxGeometry(w, h, w), toon(pick(walls)), 0, h / 2));
  const roof = mesh(new THREE.ConeGeometry(w * 0.85, 1.4, 4), toon(pick(roofs)), 0, h + 0.7);
  roof.rotation.y = Math.PI / 4;
  o.add(roof);
  o.add(mesh(new THREE.BoxGeometry(0.6, 1, 0.05), toon(0x8b5a3c), 0, 0.5, w / 2 + 0.01, false));
  o.add(mesh(new THREE.BoxGeometry(0.5, 0.5, 0.05), toon(0xbfe9ff), w / 4, h * 0.65, w / 2 + 0.01, false));
  return o;
};
const building = (cols: number[], lit = false) => () => {
  const o = g();
  const w = rand(2.5, 4), h = rand(4, 11), d = rand(2.5, 4);
  o.add(mesh(new THREE.BoxGeometry(w, h, d), toon(pick(cols)), 0, h / 2));
  const win = lit ? glow(0xffe28a) : toon(0xbfe9ff);
  for (let y = 1.2; y < h - 0.6; y += 1.3)
    for (let x = -w / 2 + 0.6; x < w / 2 - 0.3; x += 0.9)
      if (!lit || Math.random() < 0.7) o.add(mesh(new THREE.BoxGeometry(0.45, 0.6, 0.05), win, x, y, d / 2 + 0.01, false));
  return o;
};
const stall = () => {
  const o = g();
  o.add(mesh(new THREE.BoxGeometry(2.4, 1, 1.4), toon(0xc99a5b), 0, 0.5));
  for (const x of [-1.1, 1.1]) o.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 5), toon(0x8b5a3c), x, 1.1, 0.6));
  const stripe = pick([0xff7a59, 0x4fb38f, 0x5aa9e6]);
  for (let i = 0; i < 4; i++) o.add(mesh(new THREE.BoxGeometry(0.62, 0.08, 1.6), toon(i % 2 ? 0xffffff : stripe), -0.93 + i * 0.62, 2.2, 0.2));
  for (let i = 0; i < 5; i++) o.add(mesh(new THREE.SphereGeometry(0.2, 8, 6), toon(pick([0xff5a4e, 0xffa53c, 0xffd23f, 0x7ccf5a])), -0.8 + i * 0.4, 1.15, 0.2));
  return o;
};
const bigFruit = () => {
  const o = g();
  const kind = Math.floor(Math.random() * 3);
  if (kind === 0) { // apple
    o.add(mesh(new THREE.SphereGeometry(1.1, 14, 10), toon(0xff5a4e), 0, 1.1));
    o.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.5, 5), toon(0x7a5238), 0, 2.3));
    o.add(mesh(new THREE.SphereGeometry(0.3, 6, 4), toon(0x4fb38f), 0.3, 2.35));
  } else if (kind === 1) { // orange
    o.add(mesh(new THREE.SphereGeometry(1, 14, 10), toon(0xffa53c), 0, 1));
  } else { // carrot
    const c = mesh(new THREE.ConeGeometry(0.6, 2.4, 8), toon(0xff8a3c), 0, 1.2);
    c.rotation.x = Math.PI;
    o.add(c, mesh(new THREE.ConeGeometry(0.4, 0.8, 5), toon(0x4fb38f), 0, 2.7));
  }
  return o;
};
const rainbowPillar = () => {
  const o = g();
  const cols = [0xff5a6e, 0xffa53c, 0xffd23f, 0x7ccf5a, 0x5aa9e6, 0x9b7be0];
  const n = 2 + Math.floor(Math.random() * 4);
  for (let i = 0; i < n; i++) o.add(mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.7, 12), toon(cols[(i + Math.floor(Math.random() * 6)) % 6]), 0, 0.35 + i * 0.7));
  return o;
};
const flag = () => {
  const o = g();
  o.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.5, 5), toon(0xffffff), 0, 1.75));
  o.add(mesh(new THREE.BoxGeometry(1.2, 0.7, 0.05), toon(pick([0xff5a6e, 0x5aa9e6, 0xffd23f, 0x9b7be0, 0x7ccf5a])), 0.6, 3.1, 0));
  return o;
};
const furniture = () => {
  const o = g();
  const k = Math.floor(Math.random() * 3);
  const wood = pick([0xc99a5b, 0xa8774a, 0xe0b97a]);
  if (k === 0) { // chair
    o.add(mesh(new THREE.BoxGeometry(1.4, 0.2, 1.4), toon(wood), 0, 1.2));
    o.add(mesh(new THREE.BoxGeometry(1.4, 1.6, 0.2), toon(wood), 0, 2, -0.6));
    for (const [x, z] of [[-0.6, -0.6], [0.6, -0.6], [-0.6, 0.6], [0.6, 0.6]]) o.add(mesh(new THREE.BoxGeometry(0.16, 1.2, 0.16), toon(wood), x, 0.6, z));
  } else if (k === 1) { // lamp
    o.add(mesh(new THREE.CylinderGeometry(0.08, 0.08, 3, 6), toon(0x555555), 0, 1.5));
    o.add(mesh(new THREE.ConeGeometry(0.8, 0.9, 10, 1, true), toon(pick([0xffd23f, 0xff7a59, 0x9b7be0])), 0, 3.1));
    o.add(mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.1, 10), toon(0x555555), 0, 0.05));
  } else { // sofa
    const c = pick([0x5aa9e6, 0xff7a59, 0x7ccf5a]);
    o.add(mesh(new THREE.BoxGeometry(2.6, 0.7, 1.2), toon(c), 0, 0.5));
    o.add(mesh(new THREE.BoxGeometry(2.6, 1, 0.3), toon(c), 0, 1.1, -0.45));
    for (const x of [-1.3, 1.3]) o.add(mesh(new THREE.BoxGeometry(0.3, 0.9, 1.2), toon(c), x, 0.7));
  }
  return o;
};
const pencil = () => {
  const o = g();
  const c = pick([0xffd23f, 0xff7a59, 0x5aa9e6, 0x7ccf5a]);
  const h = rand(3, 5);
  o.add(mesh(new THREE.CylinderGeometry(0.35, 0.35, h, 6), toon(c), 0, h / 2 + 0.9));
  const tip = mesh(new THREE.ConeGeometry(0.35, 0.9, 6), toon(0xf2d9a6), 0, 0.45);
  tip.rotation.x = Math.PI;
  o.add(tip, mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.4, 6), toon(0xff9db0), 0, h + 1.1));
  return o;
};
const school = () => {
  const o = g();
  o.add(mesh(new THREE.BoxGeometry(6, 3.2, 3), toon(0xf4e3c8), 0, 1.6));
  o.add(mesh(new THREE.BoxGeometry(1.6, 1.6, 1.6), toon(0xf4e3c8), 0, 4));
  o.add(mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.1, 16), toon(0xffffff), 0, 4.1, 0.82));
  for (let i = 0; i < 4; i++) o.add(mesh(new THREE.BoxGeometry(0.8, 0.9, 0.05), toon(0x9fd8f5), -2.2 + i * 1.45, 2, 1.51, false));
  return o;
};
const clockTower = () => {
  const o = g();
  o.add(mesh(new THREE.BoxGeometry(1.4, 6, 1.4), toon(pick([0xb78a6b, 0x9b7be0, 0xd98e6b])), 0, 3));
  const cone = mesh(new THREE.ConeGeometry(1.2, 1.6, 4), toon(0x5b3f8f), 0, 6.8);
  cone.rotation.y = Math.PI / 4;
  o.add(cone);
  const face = mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.08, 16), glow(0xfff4e0), 0, 5, 0.72, false);
  face.rotation.x = Math.PI / 2;
  o.add(face, mesh(new THREE.BoxGeometry(0.06, 0.4, 0.05), toon(0x1d3b2f), 0, 5.15, 0.78, false));
  return o;
};
const numberBlock = () => {
  const o = g();
  const s = rand(0.8, 1.4);
  o.add(mesh(new THREE.BoxGeometry(s, s, s), toon(pick([0xff5a6e, 0xffd23f, 0x5aa9e6, 0x7ccf5a])), 0, s / 2));
  o.rotation.y = rand(0, 1);
  return o;
};
const bleachers = () => {
  const o = g();
  for (let i = 0; i < 4; i++) {
    o.add(mesh(new THREE.BoxGeometry(5, 0.5, 1), toon(i % 2 ? 0x5aa9e6 : 0xffffff), 0, 0.25 + i * 0.5, -i * 0.9));
    for (let k = 0; k < 6; k++) if (Math.random() < 0.6) o.add(mesh(new THREE.SphereGeometry(0.22, 6, 5), toon(pick([0xff7a59, 0xffd23f, 0x9b7be0, 0x4fb38f])), -2 + k * 0.8, 0.8 + i * 0.5, -i * 0.9));
  }
  return o;
};
const bigBall = () => {
  const o = g();
  const c = pick([0xff8a3c, 0xffffff, 0xffd23f]);
  o.add(mesh(new THREE.SphereGeometry(rand(0.6, 1), 12, 10), toon(c), 0, 0.8));
  return o;
};
const candyTree = () => {
  const o = g();
  o.add(mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.4, 6), toon(0xffffff), 0, 1.2));
  const c = pick([0xff9db0, 0xc9b8ff, 0x9fe3e0, 0xffe08a]);
  o.add(mesh(new THREE.SphereGeometry(1.1, 12, 10), toon(c), 0, 3));
  o.add(mesh(new THREE.SphereGeometry(0.7, 10, 8), toon(c), 0.8, 2.6));
  return scaleRand(o);
};
const snowman = () => {
  const o = g();
  o.add(mesh(new THREE.SphereGeometry(0.6, 12, 10), toon(0xffffff), 0, 0.55));
  o.add(mesh(new THREE.SphereGeometry(0.42, 12, 10), toon(0xffffff), 0, 1.35));
  const nose = mesh(new THREE.ConeGeometry(0.08, 0.35, 6), toon(0xff8a3c), 0, 1.4, 0.45);
  nose.rotation.x = Math.PI / 2;
  o.add(nose, mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.4, 10), toon(0x1d3b2f), 0, 1.9));
  for (const x of [-0.14, 0.14]) o.add(mesh(new THREE.SphereGeometry(0.05, 6, 6), toon(0x1d3b2f), x, 1.5, 0.38));
  return o;
};
const lampPost = () => {
  const o = g();
  o.add(mesh(new THREE.CylinderGeometry(0.08, 0.1, 3.6, 6), toon(0x3a4a5a), 0, 1.8));
  o.add(mesh(new THREE.SphereGeometry(0.35, 10, 8), glow(0xffe28a), 0, 3.7, 0, false));
  return o;
};
const crystal = () => {
  const o = g();
  const c = pick([0x9b7be0, 0x5ad1e6, 0xff9db0]);
  for (let i = 0; i < 3; i++) {
    const m = mesh(new THREE.OctahedronGeometry(rand(0.4, 0.9), 0), glow(c), rand(-0.6, 0.6), rand(0.4, 1.2), rand(-0.4, 0.4), false);
    m.scale.y = 1.8;
    m.rotation.z = rand(-0.3, 0.3);
    o.add(m);
  }
  return o;
};
const caveRock = rock(0x4a3f66);

// ---------- obstacles ----------
const ghost = () => {
  const o = g();
  o.add(mesh(new THREE.CapsuleGeometry(0.6, 0.6, 6, 12), toon(0x8a6fd1), 0, 0.95));
  for (const x of [-0.22, 0.22]) o.add(mesh(new THREE.SphereGeometry(0.11, 8, 8), toon(0x1d3b2f), x, 1.15, 0.55));
  return o;
};
const log = () => {
  const o = g();
  const m = mesh(new THREE.CylinderGeometry(0.45, 0.45, 1.8, 10), toon(0x8b5a3c), 0, 0.45);
  m.rotation.z = Math.PI / 2;
  o.add(m);
  const end = mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.02, 10), toon(0xe0b97a), 0.91, 0.45, 0, false);
  end.rotation.z = Math.PI / 2;
  o.add(end);
  return o;
};
const watermelon = () => {
  const o = g();
  const inner = g();
  inner.add(mesh(new THREE.SphereGeometry(0.6, 14, 10), toon(0x3c9a3c)));
  for (let i = 0; i < 4; i++) {
    const s = mesh(new THREE.TorusGeometry(0.6, 0.04, 4, 20), toon(0x1f6b2a), 0, 0, 0, false);
    s.rotation.y = (i * Math.PI) / 4;
    inner.add(s);
  }
  inner.position.y = 0.6;
  inner.name = 'spin';
  o.add(inner);
  return o;
};
const yarn = () => {
  const o = g();
  const inner = g();
  const c = pick([0xff9db0, 0x5aa9e6, 0xffd23f]);
  inner.add(mesh(new THREE.SphereGeometry(0.55, 12, 10), toon(c)));
  for (let i = 0; i < 3; i++) {
    const t = mesh(new THREE.TorusGeometry(0.56, 0.04, 4, 20), toon(0xffffff), 0, 0, 0, false);
    t.rotation.set(i, i * 0.7, 0);
    inner.add(t);
  }
  inner.position.y = 0.55;
  inner.name = 'spin';
  o.add(inner);
  return o;
};
const hurdle = () => {
  const o = g();
  for (const x of [-0.8, 0.8]) o.add(mesh(new THREE.BoxGeometry(0.1, 0.9, 0.1), toon(0xffffff), x, 0.45));
  o.add(mesh(new THREE.BoxGeometry(1.8, 0.25, 0.1), toon(0xff5a4e), 0, 0.85));
  return o;
};
const crate = () => {
  const o = g();
  o.add(mesh(new THREE.BoxGeometry(1.1, 1.1, 1.1), toon(0xc99a5b), 0, 0.55));
  for (const y of [0.2, 0.9]) o.add(mesh(new THREE.BoxGeometry(1.14, 0.12, 1.14), toon(0x8b5a3c), 0, y, 0, false));
  return o;
};
const blocks = () => {
  const o = g();
  const cols = [0xff5a6e, 0xffd23f, 0x5aa9e6];
  for (let i = 0; i < 3; i++) {
    const b = mesh(new THREE.BoxGeometry(0.7, 0.45, 0.7), toon(cols[i]), rand(-0.1, 0.1), 0.23 + i * 0.45);
    b.rotation.y = rand(-0.4, 0.4);
    o.add(b);
  }
  return o;
};
const books = () => {
  const o = g();
  for (let i = 0; i < 4; i++) {
    const b = mesh(new THREE.BoxGeometry(1.2, 0.25, 0.9), toon(pick([0xff7a59, 0x5aa9e6, 0x7ccf5a, 0xffd23f, 0x9b7be0])), rand(-0.1, 0.1), 0.13 + i * 0.26);
    b.rotation.y = rand(-0.3, 0.3);
    o.add(b);
  }
  return o;
};
const hourglass = () => {
  const o = g();
  o.add(mesh(new THREE.ConeGeometry(0.5, 0.6, 10), toon(0xffe08a), 0, 0.35));
  const top = mesh(new THREE.ConeGeometry(0.5, 0.6, 10), toon(0xffe08a), 0, 0.95);
  top.rotation.x = Math.PI;
  o.add(top);
  for (const y of [0.04, 1.26]) o.add(mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.08, 12), toon(0x8b5a3c), 0, y));
  return o;
};
const car = () => {
  const o = g();
  const c = pick([0xff5a4e, 0x5aa9e6, 0xffd23f]);
  o.add(mesh(new THREE.BoxGeometry(1.4, 0.6, 2.2), toon(c), 0, 0.55));
  o.add(mesh(new THREE.BoxGeometry(1.2, 0.5, 1.2), toon(c), 0, 1.1, -0.1));
  o.add(mesh(new THREE.BoxGeometry(1.1, 0.35, 0.05), toon(0xbfe9ff), 0, 1.1, 0.51, false));
  for (const [x, z] of [[-0.7, 0.7], [0.7, 0.7], [-0.7, -0.7], [0.7, -0.7]]) {
    const w = mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.2, 10), toon(0x2a2a2a), x, 0.28, z);
    w.rotation.z = Math.PI / 2;
    o.add(w);
  }
  return o;
};
const soccerBall = () => {
  const o = g();
  const inner = g();
  inner.add(mesh(new THREE.IcosahedronGeometry(0.55, 1), toon(0xffffff)));
  const dots = new THREE.IcosahedronGeometry(0.56, 0).attributes.position;
  for (let i = 0; i < dots.count; i += 3) inner.add(mesh(new THREE.SphereGeometry(0.12, 5, 4), toon(0x1d3b2f), dots.getX(i), dots.getY(i), dots.getZ(i), false));
  inner.position.y = 0.55;
  inner.name = 'spin';
  o.add(inner);
  return o;
};
const grumpyCloud = () => {
  const o = g();
  for (const [x, s] of [[-0.45, 0.45], [0, 0.6], [0.45, 0.45]] as const) o.add(mesh(new THREE.SphereGeometry(s, 10, 8), toon(0x8c8fa8), x, 1.1));
  for (const x of [-0.18, 0.18]) o.add(mesh(new THREE.SphereGeometry(0.07, 6, 6), toon(0x1d3b2f), x, 1.2, 0.55));
  return o;
};
const cone = () => {
  const o = g();
  o.add(mesh(new THREE.ConeGeometry(0.45, 1.2, 10), toon(0xff8a3c), 0, 0.6));
  o.add(mesh(new THREE.CylinderGeometry(0.3, 0.36, 0.16, 10), toon(0xffffff), 0, 0.62, 0, false));
  o.add(mesh(new THREE.BoxGeometry(1, 0.08, 1), toon(0xff8a3c), 0, 0.04));
  return o;
};

const DAY_ROAD: Theme['road'] = ['#f2d9a6', '#e8c98d', '#fff4e0'];

export const THEMES: Record<string, Theme> = {
  an: { sky: 0x8fdcf0, fogNear: 45, fogFar: 115, ground: 0x6cc49c, road: DAY_ROAD, edge: 0xc99a5b, light: 1.8, hemi: 1.6, clouds: true, weather: 'none',
    scenery: [tree(), tree(), bush([0x3c9a78, 0x4fb38f])], obstacle: log, motion: 'still', obstacleName: '통나무' },
  fd: { sky: 0xffd9b8, fogNear: 40, fogFar: 110, ground: 0x9fd86b, road: ['#e9c79a', '#d9b080', '#fff4e0'], edge: 0xa8774a, light: 1.9, hemi: 1.5, clouds: true, weather: 'none',
    scenery: [stall, bigFruit, tree([0x6cc44c, 0x8fd65a]), bigFruit], sceneryNear: true, obstacle: watermelon, motion: 'roll', obstacleName: '수박' },
  cl: { sky: 0xd9ccff, fogNear: 40, fogFar: 110, ground: 0xa8e6cf, road: ['#ffe9f0', '#ffd0dc', '#ffffff'], edge: 0xff9db0, light: 1.8, hemi: 1.7, clouds: true, weather: 'petals',
    scenery: [rainbowPillar, flag, bush([0xff9db0, 0xc9b8ff, 0x9fe3e0]), rainbowPillar], obstacle: yarn, motion: 'roll', obstacleName: '털실 뭉치' },
  bd: { sky: 0xa8e4ff, fogNear: 45, fogFar: 115, ground: 0x7ccf8a, road: ['#e8735a', '#d9634c', '#ffffff'], edge: 0xffffff, light: 1.9, hemi: 1.6, clouds: true, weather: 'none',
    scenery: [tree(), bigBall, bush([0x4fb38f]), tree()], obstacle: hurdle, motion: 'still', obstacleName: '허들' },
  pp: { sky: 0xbfe6ff, fogNear: 45, fogFar: 115, ground: 0x8fd18a, road: ['#d8d2c4', '#c6bfae', '#fff4e0'], edge: 0x9a8f7a, light: 1.8, hemi: 1.6, clouds: true, weather: 'none',
    scenery: [house([0xfff4e0, 0xffe0c2, 0xd8ecff], [0xff7a59, 0x5aa9e6, 0x9b7be0]), tree(), house([0xfff4e0, 0xffe0c2], [0xd9534f, 0x4fb38f]), bush([0x4fb38f])], sceneryNear: true, obstacle: crate, motion: 'still', obstacleName: '나무 상자' },
  hm: { sky: 0xfff0d9, fogNear: 35, fogFar: 100, ground: 0xe8d2b0, road: ['#c99a5b', '#b88a4f', '#e0b97a'], edge: 0x8b5a3c, light: 1.7, hemi: 1.8, clouds: false, weather: 'none',
    scenery: [furniture, furniture, furniture], sceneryNear: true, obstacle: blocks, motion: 'still', obstacleName: '장난감 블록' },
  sc: { sky: 0x9fd8f5, fogNear: 45, fogFar: 115, ground: 0x7ccf6a, road: ['#e07a5a', '#cc6a4c', '#ffffff'], edge: 0xffffff, light: 1.9, hemi: 1.6, clouds: true, weather: 'none',
    scenery: [school, pencil, tree(), pencil], sceneryNear: true, obstacle: books, motion: 'still', obstacleName: '책 더미' },
  nt: { sky: 0xffa877, fogNear: 35, fogFar: 105, ground: 0x7a9e6a, road: ['#e6c38f', '#d4ad78', '#fff4e0'], edge: 0x8b5a3c, light: 1.3, hemi: 1.1, clouds: true, weather: 'none',
    scenery: [clockTower, numberBlock, tree([0x5b8a5a, 0x6f9a5c]), numberBlock], obstacle: hourglass, motion: 'still', obstacleName: '모래시계' },
  na: { sky: 0x9fb4c4, fogNear: 25, fogFar: 85, ground: 0x5a9e72, road: ['#b9a98c', '#a69676', '#e8e0cc'], edge: 0x6b5a45, light: 1.0, hemi: 1.3, clouds: true, weather: 'rain',
    scenery: [tree([0x2f7a5a, 0x3c8a66]), rock(), pine(0x2f7a5a), rock(0x8a9590)], obstacle: rock(0x7d8a85), motion: 'still', obstacleName: '바위' },
  pl: { sky: 0xbfe0ff, fogNear: 40, fogFar: 115, ground: 0xa0a8a0, road: ['#5b6670', '#535d66', '#ffd23f'], edge: 0xdfe4e8, light: 1.8, hemi: 1.6, clouds: true, weather: 'none',
    scenery: [building([0xf4e3c8, 0xd8ecff, 0xffd9c2, 0xc9d6e0]), building([0xe0e6ec, 0xffe8b0]), tree()], sceneryNear: true, obstacle: car, motion: 'still', obstacleName: '자동차' },
  sp: { sky: 0x8fd4ff, fogNear: 45, fogFar: 115, ground: 0x5fbf5a, road: ['#e8735a', '#d9634c', '#ffffff'], edge: 0xffffff, light: 2.0, hemi: 1.6, clouds: true, weather: 'none',
    scenery: [bleachers, flag, bigBall, flag], sceneryNear: true, obstacle: soccerBall, motion: 'roll', obstacleName: '축구공' },
  fe: { sky: 0xffc9e0, fogNear: 35, fogFar: 105, ground: 0xc9f0d8, road: ['#fff0f6', '#ffd6e6', '#ffffff'], edge: 0xc9b8ff, light: 1.7, hemi: 1.8, clouds: true, weather: 'petals',
    scenery: [candyTree, candyTree, bush([0xff9db0, 0xc9b8ff], [0xffffff, 0xffe08a])], obstacle: grumpyCloud, motion: 'float', obstacleName: '심술 구름' },
  vb: { sky: 0xcfe8f5, fogNear: 30, fogFar: 95, ground: 0xf4f8fb, road: ['#dfe9f0', '#cddbe6', '#ffffff'], edge: 0x9fb7c8, light: 1.6, hemi: 1.7, clouds: true, weather: 'snow',
    scenery: [pine(0x2f7a5a, 0xffffff), pine(0x3c8a66, 0xffffff), rock(0xdfe9f0)], obstacle: snowman, motion: 'still', obstacleName: '눈사람' },
  jb: { sky: 0x2a3566, fogNear: 30, fogFar: 100, ground: 0x2f4a4a, road: ['#3f4a55', '#38424c', '#ffd23f'], edge: 0x6b7a88, light: 0.6, hemi: 0.7, clouds: false, weather: 'stars',
    scenery: [building([0x3a4a6a, 0x4a3f66, 0x34506a], true), lampPost, building([0x3a4a6a, 0x2f3f5a], true)], sceneryNear: true, obstacle: cone, motion: 'still', obstacleName: '고깔' },
  fn: { sky: 0x1e1638, fogNear: 18, fogFar: 75, ground: 0x2c2448, road: ['#4a3f66', '#41375a', '#9b7be0'], edge: 0x6a5a92, light: 0.5, hemi: 0.8, clouds: false, weather: 'fireflies',
    scenery: [crystal, caveRock, crystal, caveRock], obstacle: ghost, motion: 'float', obstacleName: '단어 유령' },
};
