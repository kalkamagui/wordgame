import * as THREE from 'three';
import { toon } from './mats';

// Playable runners. All original designs, chibi proportions, facing +z (the game turns them around).
// Animated parts: pivot groups named legL/legR/armL/armR (humans) or legFL.. + tail (fox).
export interface CharacterDef { id: string; name: string; desc: string; build: () => THREE.Group; }

const INK = 0x1d3b2f;
// add a child and return the CHILD (Object3D.add returns the parent)
const put = <T extends THREE.Object3D>(parent: THREE.Object3D, child: T): T => { parent.add(child); return child; };
const mesh = (geo: THREE.BufferGeometry, color: number, x = 0, y = 0, z = 0) => {
  const m = new THREE.Mesh(geo, toon(color));
  m.position.set(x, y, z);
  m.castShadow = true;
  return m;
};

interface HumanOpts {
  scale: number; // 1 = child, ~1.2 = adult
  skin: number;
  hair: number;
  hairStyle: 'short' | 'spiky' | 'pigtails' | 'ponytail' | 'bob' | 'neat';
  top: number;
  bottom: number;
  skirt?: boolean;
  shoes: number;
  extras?: ('glasses' | 'tie' | 'cap' | 'hairpin' | 'apron' | 'backpack' | 'stripes')[];
  capColor?: number;
  accent?: number;
}

function human(o: HumanOpts): THREE.Group {
  const g = new THREE.Group();
  const ex = new Set(o.extras ?? []);
  const torsoY = 1.0;
  // torso + hips
  g.add(mesh(new THREE.CapsuleGeometry(0.38, 0.35, 6, 12), o.top, 0, torsoY + 0.05));
  if (ex.has('stripes')) for (const y of [-0.12, 0.08, 0.28]) put(g, mesh(new THREE.TorusGeometry(0.385, 0.035, 4, 20), o.accent ?? 0xffffff, 0, torsoY + y, 0)).rotation.x = Math.PI / 2;
  if (o.skirt) g.add(mesh(new THREE.ConeGeometry(0.55, 0.5, 14, 1, true), o.bottom, 0, torsoY - 0.38));
  else g.add(mesh(new THREE.CylinderGeometry(0.38, 0.4, 0.28, 12), o.bottom, 0, torsoY - 0.3));
  if (ex.has('apron')) g.add(mesh(new THREE.BoxGeometry(0.5, 0.7, 0.05), o.accent ?? 0xffffff, 0, torsoY - 0.1, 0.38));
  if (ex.has('tie')) {
    g.add(mesh(new THREE.BoxGeometry(0.12, 0.42, 0.04), o.accent ?? 0xd9534f, 0, torsoY + 0.08, 0.39));
    g.add(mesh(new THREE.BoxGeometry(0.16, 0.1, 0.05), o.accent ?? 0xd9534f, 0, torsoY + 0.32, 0.39));
  }
  if (ex.has('backpack')) g.add(mesh(new THREE.BoxGeometry(0.55, 0.6, 0.3), o.accent ?? 0xffd23f, 0, torsoY + 0.05, -0.45));
  // legs and arms as hip/shoulder pivots so they swing naturally
  for (const side of [-1, 1]) {
    const leg = new THREE.Group();
    leg.name = side < 0 ? 'legL' : 'legR';
    leg.position.set(side * 0.18, torsoY - 0.35, 0);
    leg.add(mesh(new THREE.CapsuleGeometry(0.12, 0.3, 4, 8), o.skirt ? o.skin : o.bottom, 0, -0.25, 0));
    put(leg, mesh(new THREE.SphereGeometry(0.15, 10, 8), o.shoes, 0, -0.5, 0.06)).scale.set(1, 0.7, 1.4);
    g.add(leg);
    const arm = new THREE.Group();
    arm.name = side < 0 ? 'armL' : 'armR';
    arm.position.set(side * 0.48, torsoY + 0.3, 0);
    arm.add(mesh(new THREE.CapsuleGeometry(0.1, 0.32, 4, 8), o.top, 0, -0.22, 0));
    arm.add(mesh(new THREE.SphereGeometry(0.11, 8, 8), o.skin, 0, -0.46, 0));
    g.add(arm);
  }
  // head
  const headY = torsoY + 0.95;
  g.add(mesh(new THREE.SphereGeometry(0.52, 18, 14), o.skin, 0, headY));
  for (const x of [-0.17, 0.17]) {
    g.add(mesh(new THREE.SphereGeometry(0.065, 8, 8), INK, x, headY - 0.02, 0.47));
    put(g, mesh(new THREE.SphereGeometry(0.07, 8, 6), 0xffb3a7, x * 1.9, headY - 0.14, 0.4)).scale.set(1, 0.6, 0.5);
  }
  const smile = mesh(new THREE.TorusGeometry(0.09, 0.025, 4, 12, Math.PI), INK, 0, headY - 0.16, 0.49);
  smile.rotation.z = Math.PI;
  g.add(smile);
  if (ex.has('glasses')) for (const x of [-0.17, 0.17]) g.add(mesh(new THREE.TorusGeometry(0.11, 0.022, 6, 16), INK, x, headY - 0.02, 0.5));
  // hair
  const h = o.hair;
  const cap = mesh(new THREE.SphereGeometry(0.55, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), h, 0, headY + 0.03, -0.03);
  g.add(cap);
  switch (o.hairStyle) {
    case 'spiky':
      for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; const s = mesh(new THREE.ConeGeometry(0.13, 0.32, 5), h, Math.sin(a) * 0.32, headY + 0.48, Math.cos(a) * 0.32 - 0.05); s.rotation.set(Math.cos(a) * 0.5, 0, -Math.sin(a) * 0.5); g.add(s); }
      break;
    case 'pigtails':
      for (const x of [-0.55, 0.55]) { put(g, mesh(new THREE.SphereGeometry(0.2, 10, 8), h, x, headY - 0.05, -0.1)); put(g, mesh(new THREE.ConeGeometry(0.16, 0.45, 8), h, x * 1.05, headY - 0.35, -0.1)).rotation.x = Math.PI; }
      break;
    case 'ponytail':
      g.add(mesh(new THREE.SphereGeometry(0.18, 10, 8), h, 0, headY + 0.2, -0.5));
      put(g, mesh(new THREE.ConeGeometry(0.17, 0.75, 10), h, 0, headY - 0.2, -0.58)).rotation.x = Math.PI + 0.25;
      break;
    case 'bob':
      g.add(mesh(new THREE.CylinderGeometry(0.58, 0.6, 0.55, 18, 1, true, Math.PI * 0.2, Math.PI * 1.6), h, 0, headY - 0.12, -0.02));
      break;
    case 'neat':
      put(g, mesh(new THREE.BoxGeometry(0.5, 0.12, 0.25), h, -0.08, headY + 0.42, 0.28)).rotation.z = 0.15;
      break;
    default:
      g.add(mesh(new THREE.BoxGeometry(0.6, 0.12, 0.2), h, 0, headY + 0.38, 0.33));
  }
  if (ex.has('hairpin')) g.add(mesh(new THREE.SphereGeometry(0.1, 8, 6), o.accent ?? 0xffd23f, 0.32, headY + 0.32, 0.3));
  if (ex.has('cap')) {
    g.add(mesh(new THREE.SphereGeometry(0.57, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.4), o.capColor ?? 0xff5a4e, 0, headY + 0.08, 0));
    g.add(mesh(new THREE.BoxGeometry(0.55, 0.05, 0.4), o.capColor ?? 0xff5a4e, 0, headY + 0.25, 0.55));
  }
  g.scale.setScalar(o.scale);
  return g;
}

function fox(): THREE.Group {
  const g = new THREE.Group();
  const fur = 0xff7a59, cream = 0xfff4e0;
  const body = mesh(new THREE.SphereGeometry(0.62, 16, 12), fur, 0, 0.85);
  body.scale.set(1, 0.9, 1.15);
  const belly = mesh(new THREE.SphereGeometry(0.45, 12, 10), cream, 0, 0.78, 0.35);
  belly.scale.set(1, 1, 0.6);
  const head = mesh(new THREE.SphereGeometry(0.55, 16, 12), fur, 0, 1.65, 0.05);
  const earL = mesh(new THREE.ConeGeometry(0.2, 0.45, 4), fur, -0.3, 2.15, 0); earL.rotation.z = 0.3;
  const earR = mesh(new THREE.ConeGeometry(0.2, 0.45, 4), fur, 0.3, 2.15, 0); earR.rotation.z = -0.3;
  const tail = mesh(new THREE.ConeGeometry(0.3, 1.2, 8), fur, 0, 1.05, -0.75);
  tail.rotation.x = 2.2; tail.name = 'tail';
  tail.add(mesh(new THREE.SphereGeometry(0.2, 8, 8), cream, 0, -0.55, 0));
  for (const x of [-0.2, 0.2]) g.add(mesh(new THREE.SphereGeometry(0.07, 8, 8), INK, x, 1.72, 0.52));
  g.add(mesh(new THREE.SphereGeometry(0.08, 8, 8), INK, 0, 1.58, 0.6));
  g.add(body, belly, head, earL, earR, tail);
  ['legFL', 'legFR', 'legBL', 'legBR'].forEach((n, i) => {
    const leg = mesh(new THREE.CapsuleGeometry(0.13, 0.35, 4, 8), INK, i % 2 ? 0.28 : -0.28, 0.3, i < 2 ? 0.35 : -0.35);
    leg.name = n;
    g.add(leg);
  });
  return g;
}

export const CHARACTERS: CharacterDef[] = [
  { id: 'fox', name: '여우 루미', desc: '숲의 길잡이', build: fox },
  { id: 'kid', name: '장난꾸러기', desc: '빨간 모자 개구쟁이', build: () => human({
    scale: 0.95, skin: 0xffd9b8, hair: 0x2a2018, hairStyle: 'spiky', top: 0x4fb38f, bottom: 0x5b6670, shoes: 0xffffff,
    extras: ['cap', 'backpack'], capColor: 0xff5a4e, accent: 0xffd23f }) },
  { id: 'girl', name: 'Lily', desc: '양 갈래 머리 꼬마', build: () => human({
    scale: 0.95, skin: 0xffe0c4, hair: 0x5a3a24, hairStyle: 'pigtails', top: 0xff9db0, bottom: 0x9b7be0, skirt: true, shoes: 0xff5a6e,
    extras: ['hairpin'], accent: 0xffd23f }) },
  { id: 'boy', name: 'Max', desc: '안경 쓴 탐험가', build: () => human({
    scale: 0.98, skin: 0xffdcbc, hair: 0x1f1a16, hairStyle: 'short', top: 0x5aa9e6, bottom: 0x3a4a6a, shoes: 0xffd23f,
    extras: ['glasses', 'stripes'], accent: 0xffffff }) },
  { id: 'mom', name: '엄마', desc: '포니테일 달리기 선수', build: () => human({
    scale: 1.18, skin: 0xffe0c4, hair: 0x6b3f22, hairStyle: 'ponytail', top: 0xff7a59, bottom: 0x2f3f5a, shoes: 0xffffff,
    extras: ['apron'], accent: 0xfff4e0 }) },
  { id: 'dad', name: '아빠', desc: '넥타이 맨 회사원', build: () => human({
    scale: 1.22, skin: 0xffd9b8, hair: 0x222222, hairStyle: 'neat', top: 0xf4f8fb, bottom: 0x5b6670, shoes: 0x3a2a20,
    extras: ['glasses', 'tie'], accent: 0xd9534f }) },
];

const KEY = 'wordforest.character';
export function loadCharacter(): string {
  try { const v = localStorage.getItem(KEY); if (v && CHARACTERS.some((c) => c.id === v)) return v; } catch { /* storage blocked */ }
  return 'fox';
}
export function saveCharacter(id: string) { try { localStorage.setItem(KEY, id); } catch { /* storage blocked */ } }
