import * as THREE from 'three';

// One boss per chapter. Each model is ~3.5 units tall, centred on the origin, facing +z.
// Children named 'arm' wave, 'spin' rotates; the game flashes every material on a hit.
type Mat = (color: number) => THREE.Material;
export interface BossDef { name: string; build: (m: Mat) => THREE.Group; }

const INK = 0x1d3b2f;
function kit(m: Mat) {
  const g = new THREE.Group();
  const add = (geo: THREE.BufferGeometry, color: number, x = 0, y = 0, z = 0, name = '') => {
    const o = new THREE.Mesh(geo, m(color));
    o.position.set(x, y, z);
    o.castShadow = true;
    if (name) o.name = name;
    g.add(o);
    return o;
  };
  const sphere = (r: number, c: number, x = 0, y = 0, z = 0, name = '') => add(new THREE.SphereGeometry(r, 16, 12), c, x, y, z, name);
  const box = (w: number, h: number, d: number, c: number, x = 0, y = 0, z = 0, name = '') => add(new THREE.BoxGeometry(w, h, d), c, x, y, z, name);
  // big cartoon eyes looking at the player; angry brows
  const eyes = (y: number, z: number, gap = 0.55, size = 0.38, brows = true) => {
    for (const x of [-gap, gap]) {
      const e = sphere(size, 0xffffff, x, y, z); e.scale.z = 0.5;
      sphere(size * 0.5, INK, x, y - 0.04, z + size * 0.35);
      if (brows) { const b = box(size * 1.7, 0.13, 0.12, INK, x, y + size + 0.12, z + 0.05); b.rotation.z = x < 0 ? -0.35 : 0.35; }
    }
  };
  const grin = (y: number, z: number, r = 0.35) => {
    const t = add(new THREE.TorusGeometry(r, 0.08, 6, 16, Math.PI), INK, 0, y, z);
    t.rotation.z = Math.PI;
  };
  const crown = (y: number, r = 0.8) => {
    const band = add(new THREE.CylinderGeometry(r, r * 1.05, 0.4, 16, 1, true), 0xffd23f, 0, y, 0);
    band.castShadow = false;
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      add(new THREE.ConeGeometry(0.18, 0.5, 6), 0xffd23f, Math.sin(a) * r * 0.95, y + 0.42, Math.cos(a) * r * 0.95);
    }
  };
  return { g, add, sphere, box, eyes, grin, crown };
}

export const BOSSES: Record<string, BossDef> = {
  an: { name: '숲의 왕 고릴라', build: (m) => {
    const k = kit(m);
    k.sphere(1.5, 0x4a4a52, 0, -0.3, 0).scale.set(1.15, 1, 0.9);
    k.sphere(0.95, 0x4a4a52, 0, 1.25, 0.1);
    k.sphere(0.65, 0xb8a38f, 0, 1.05, 0.65).scale.set(1.2, 0.85, 0.6);
    for (const x of [-0.95, 0.95]) k.sphere(0.25, 0xb8a38f, x, 1.4, 0);
    k.eyes(1.5, 0.75, 0.32, 0.2);
    k.grin(0.9, 1.03, 0.22);
    k.sphere(0.85, 0xb8a38f, 0, -0.2, 0.95).scale.set(1, 1.1, 0.4);
    for (const x of [-1.9, 1.9]) k.sphere(0.6, 0x4a4a52, x, -0.3, 0.3, 'arm');
    k.crown(2.15, 0.55);
    return k.g;
  } },
  fd: { name: '수박 대왕', build: (m) => {
    const k = kit(m);
    k.sphere(1.8, 0x3c9a3c, 0, 0, 0);
    for (let i = 0; i < 6; i++) {
      const s = k.add(new THREE.TorusGeometry(1.81, 0.07, 4, 32), 0x1f6b2a);
      s.rotation.y = (i * Math.PI) / 6; s.castShadow = false;
    }
    const slice = k.add(new THREE.CylinderGeometry(0.85, 0.85, 0.2, 24, 1, false, 0, Math.PI), 0xff5a6e, 0, -0.35, 1.68);
    slice.rotation.set(Math.PI / 2, 0, Math.PI / 2 + Math.PI / 2);
    for (const x of [-0.45, 0, 0.45]) k.sphere(0.07, INK, x, -0.6, 1.8);
    k.eyes(0.55, 1.55);
    for (const x of [-2, 2]) k.sphere(0.45, 0x3c9a3c, x, -0.3, 0.3, 'arm');
    k.crown(1.85, 0.7);
    return k.g;
  } },
  cl: { name: '무지개 양말 괴물', build: (m) => {
    const k = kit(m);
    const cols = [0xff5a6e, 0xffa53c, 0xffd23f, 0x7ccf5a, 0x5aa9e6, 0x9b7be0];
    cols.forEach((c, i) => k.add(new THREE.CylinderGeometry(0.95, 0.95, 0.45, 20), c, 0, 1.4 - i * 0.45, 0));
    k.add(new THREE.CylinderGeometry(1.0, 1.0, 0.3, 20), 0xffffff, 0, 1.75, 0);
    k.sphere(0.95, cols[5], 0, -1.3, 0.25).scale.set(1, 0.8, 1.5); // heel/toe
    k.eyes(0.9, 0.9, 0.42, 0.32);
    k.grin(0.2, 0.95, 0.3);
    for (const x of [-1.4, 1.4]) k.sphere(0.35, 0xff9db0, x, 0.3, 0.2, 'arm');
    return k.g;
  } },
  bd: { name: '근육 덤벨맨', build: (m) => {
    const k = kit(m);
    const bar = k.add(new THREE.CylinderGeometry(0.22, 0.22, 4.2, 10), 0x9aa5b0, 0, 0.3, 0);
    bar.rotation.z = Math.PI / 2;
    for (const x of [-1.9, 1.9]) {
      const w = k.add(new THREE.CylinderGeometry(0.95, 0.95, 0.55, 20), 0x3a4a5a, x, 0.3, 0, 'arm');
      w.rotation.z = Math.PI / 2;
    }
    k.sphere(1.1, 0xff7a59, 0, 0.3, 0.1);
    k.eyes(0.6, 1.0, 0.4, 0.28);
    k.grin(0.0, 1.12, 0.28);
    k.box(1.6, 0.25, 0.1, 0xffffff, 0, 1.2, 0.6); // headband
    k.add(new THREE.CapsuleGeometry(0.5, 0.6, 4, 10), 0xff7a59, 0, -1.2, 0);
    return k.g;
  } },
  pp: { name: '심술 허수아비', build: (m) => {
    const k = kit(m);
    k.add(new THREE.CylinderGeometry(0.12, 0.12, 4, 6), 0x8b5a3c, 0, -0.5, -0.2);
    const arms = k.add(new THREE.CylinderGeometry(0.1, 0.1, 3.6, 6), 0x8b5a3c, 0, 0.3, -0.1);
    arms.rotation.z = Math.PI / 2;
    k.add(new THREE.CylinderGeometry(0.9, 0.7, 1.6, 10), 0x5aa9e6, 0, -0.1, 0); // shirt
    for (const x of [-1.8, 1.8]) k.add(new THREE.ConeGeometry(0.3, 0.6, 6), 0xffd23f, x, 0.3, 0, 'arm'); // straw hands
    k.sphere(0.8, 0xe8d2a6, 0, 1.3, 0);
    k.eyes(1.4, 0.65, 0.3, 0.2);
    k.grin(1.0, 0.75, 0.22);
    k.add(new THREE.CylinderGeometry(1.4, 1.4, 0.1, 20), 0xd9a441, 0, 2.0, 0);
    k.add(new THREE.ConeGeometry(0.75, 0.9, 16), 0xd9a441, 0, 2.45, 0);
    return k.g;
  } },
  hm: { name: '심술 냄비', build: (m) => {
    const k = kit(m);
    k.add(new THREE.CylinderGeometry(1.5, 1.3, 2.2, 24), 0xc9d2da, 0, 0, 0);
    k.add(new THREE.CylinderGeometry(1.6, 1.6, 0.2, 24), 0x9aa5b0, 0, 1.15, 0);
    k.add(new THREE.CylinderGeometry(0.25, 0.25, 0.3, 12), INK, 0, 1.4, 0);
    for (const x of [-1.75, 1.75]) {
      const h = k.add(new THREE.TorusGeometry(0.32, 0.1, 6, 12), INK, x, 0.4, 0, 'arm');
      h.rotation.y = Math.PI / 2;
    }
    k.eyes(0.35, 1.38, 0.5, 0.32);
    k.grin(-0.45, 1.36, 0.32);
    for (let i = 0; i < 3; i++) k.sphere(0.25, 0xffffff, -0.5 + i * 0.5, 1.8 + i * 0.25, -0.2); // steam
    return k.g;
  } },
  sc: { name: '연필 대장', build: (m) => {
    const k = kit(m);
    k.add(new THREE.CylinderGeometry(0.9, 0.9, 3, 6), 0xffd23f, 0, 0.4, 0);
    const tip = k.add(new THREE.ConeGeometry(0.9, 1.2, 6), 0xf2d9a6, 0, -1.7, 0);
    tip.rotation.x = Math.PI;
    const lead = k.add(new THREE.ConeGeometry(0.3, 0.4, 6), INK, 0, -2.2, 0);
    lead.rotation.x = Math.PI;
    k.add(new THREE.CylinderGeometry(0.92, 0.92, 0.35, 6), 0x9aa5b0, 0, 2.05, 0);
    k.add(new THREE.CylinderGeometry(0.9, 0.9, 0.5, 6), 0xff9db0, 0, 2.45, 0);
    k.eyes(0.9, 0.8, 0.38, 0.3);
    k.grin(0.15, 0.82, 0.28);
    for (const x of [-1.3, 1.3]) k.sphere(0.3, 0xffd23f, x, 0.2, 0.1, 'arm');
    return k.g;
  } },
  nt: { name: '시계탑 거인', build: (m) => {
    const k = kit(m);
    k.box(2.6, 3.4, 1.4, 0xb78a6b, 0, -0.2, 0);
    const face = k.add(new THREE.CylinderGeometry(1.0, 1.0, 0.12, 24), 0xfff4e0, 0, 0.5, 0.72);
    face.rotation.x = Math.PI / 2;
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; k.box(0.08, 0.2, 0.05, INK, Math.sin(a) * 0.82, 0.5 + Math.cos(a) * 0.82, 0.8); }
    const hands = new THREE.Group(); hands.name = 'spin'; hands.position.set(0, 0.5, 0.82);
    const hh = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.55, 0.05), m(INK)); hh.position.y = 0.27; hands.add(hh);
    const mh = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.8, 0.05), m(0xff5a4e)); mh.position.y = 0.4; mh.rotation.z = 0; hands.add(mh);
    k.g.add(hands);
    k.eyes(-0.75, 0.75, 0.45, 0.25);
    const roof = k.add(new THREE.ConeGeometry(1.9, 1.3, 4), 0x5b3f8f, 0, 2.15, 0);
    roof.rotation.y = Math.PI / 4;
    for (const x of [-1.6, 1.6]) k.box(0.45, 1.2, 0.45, 0xb78a6b, x, -0.5, 0.2, 'arm');
    return k.g;
  } },
  na: { name: '먹구름 대왕', build: (m) => {
    const k = kit(m);
    for (const [x, y, r] of [[-1.2, 0, 1], [0, 0.35, 1.35], [1.2, 0, 1], [-0.6, -0.6, 0.9], [0.6, -0.6, 0.9]] as const) k.sphere(r, 0x6b7280, x, y, 0);
    k.eyes(0.4, 1.2, 0.5, 0.3);
    k.grin(-0.35, 1.25, 0.3);
    for (const x of [-0.9, 0.3, 1.1]) { // lightning bolts
      const b = k.box(0.18, 0.9, 0.1, 0xffd23f, x, -1.7, 0.3, 'arm');
      b.rotation.z = 0.4;
    }
    k.crown(1.75, 0.6);
    return k.g;
  } },
  pl: { name: '폭주 버스', build: (m) => {
    const k = kit(m);
    k.box(3.4, 2.6, 2.2, 0xffd23f, 0, 0, 0);
    k.box(3.42, 0.25, 2.22, INK, 0, -0.7, 0);
    for (const x of [-0.8, 0.8]) k.box(1.1, 0.9, 0.05, 0xbfe9ff, x, 0.55, 1.11); // windshield = eyes
    for (const x of [-0.8, 0.8]) k.sphere(0.2, INK, x, 0.5, 1.2);
    for (const x of [-0.8, 0.8]) { const b = k.box(0.9, 0.12, 0.08, INK, x, 1.1, 1.15); b.rotation.z = x < 0 ? -0.3 : 0.3; }
    k.box(1.6, 0.3, 0.05, 0xffffff, 0, -0.35, 1.12);
    for (const x of [-1.1, 1.1]) { const w = k.add(new THREE.CylinderGeometry(0.5, 0.5, 0.4, 16), 0x2a2a2a, x, -1.3, 0.6, 'arm'); w.rotation.z = Math.PI / 2; }
    for (const x of [-1.2, 1.2]) k.sphere(0.18, 0xfff4b0, x, -0.3, 1.13);
    return k.g;
  } },
  sp: { name: '축구공 킹', build: (m) => {
    const k = kit(m);
    const ball = new THREE.Group(); ball.name = 'spin';
    ball.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.7, 1), m(0xffffff)));
    const pts = new THREE.IcosahedronGeometry(1.72, 0).attributes.position;
    for (let i = 0; i < pts.count; i += 3) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.3, 6, 5), m(INK)); d.position.set(pts.getX(i), pts.getY(i), pts.getZ(i)); ball.add(d); }
    k.g.add(ball);
    k.eyes(0.4, 1.6, 0.55, 0.36);
    k.grin(-0.4, 1.65, 0.32);
    for (const x of [-2, 2]) k.sphere(0.4, 0xffffff, x, -0.4, 0.3, 'arm');
    k.crown(1.75, 0.7);
    return k.g;
  } },
  fe: { name: '삐짐 하트', build: (m) => {
    const k = kit(m);
    for (const x of [-0.75, 0.75]) k.sphere(1.05, 0xff6f91, x, 0.45, 0);
    const tip = k.add(new THREE.ConeGeometry(1.55, 2.1, 24), 0xff6f91, 0, -1.0, 0);
    tip.rotation.x = Math.PI;
    k.eyes(0.4, 0.95, 0.55, 0.3);
    const pout = k.add(new THREE.TorusGeometry(0.25, 0.08, 6, 16, Math.PI), INK, 0, -0.35, 1.0);
    pout.rotation.z = 0;
    for (const x of [-1.1, 1.1]) k.sphere(0.2, 0xffb3c6, x, -0.1, 0.85); // blush
    for (const x of [-1.95, 1.95]) k.sphere(0.35, 0xff6f91, x, 0.1, 0.2, 'arm');
    return k.g;
  } },
  vb: { name: '눈보라 예티', build: (m) => {
    const k = kit(m);
    k.add(new THREE.CapsuleGeometry(1.3, 1.2, 8, 16), 0xbfe0f5, 0, -0.3, 0);
    k.sphere(0.85, 0xbfe0f5, 0, 1.45, 0.05);
    k.sphere(0.6, 0x5a8fc4, 0, 1.35, 0.55).scale.set(1.1, 0.9, 0.5);
    k.eyes(1.5, 0.82, 0.25, 0.18);
    k.grin(1.15, 0.88, 0.18);
    for (const x of [-0.6, 0.6]) { const h = k.add(new THREE.ConeGeometry(0.15, 0.6, 8), 0xdfe9f0, x, 2.2, 0); h.rotation.z = x < 0 ? 0.4 : -0.4; }
    for (const x of [-1.75, 1.75]) k.sphere(0.55, 0xbfe0f5, x, -0.1, 0.3, 'arm');
    return k.g;
  } },
  jb: { name: '로봇 사장', build: (m) => {
    const k = kit(m);
    k.box(2.4, 2.0, 1.6, 0x8a97a6, 0, -0.7, 0);
    k.box(1.8, 1.4, 1.4, 0xaab6c3, 0, 1.0, 0);
    for (const x of [-0.42, 0.42]) k.add(new THREE.SphereGeometry(0.25, 12, 10), 0x5ad1e6, x, 1.1, 0.72);
    k.box(0.9, 0.12, 0.05, INK, 0, 0.6, 0.71);
    k.add(new THREE.CylinderGeometry(0.05, 0.05, 0.7, 6), INK, 0, 2.0, 0);
    k.sphere(0.16, 0xff5a4e, 0, 2.4, 0);
    k.box(0.35, 0.9, 0.05, 0xff5a4e, 0, -0.5, 0.82); // necktie
    for (const x of [-1.55, 1.55]) k.box(0.45, 1.3, 0.45, 0x8a97a6, x, -0.6, 0.2, 'arm');
    return k.g;
  } },
  fn: { name: '단어 유령 대장', build: (m) => {
    const k = kit(m);
    k.add(new THREE.CapsuleGeometry(1.5, 1.4, 8, 16), 0x8a6fd1, 0, 0, 0);
    for (let i = 0; i < 5; i++) { const t = k.add(new THREE.ConeGeometry(0.38, 0.9, 8), 0x8a6fd1, -1.1 + i * 0.55, -2.1, 0); t.rotation.x = Math.PI; }
    k.eyes(0.55, 1.25);
    k.grin(-0.15, 1.42);
    k.crown(2.25, 0.9);
    for (const x of [-1.75, 1.75]) k.sphere(0.42, 0x8a6fd1, x, -0.2, 0.3, 'arm');
    return k.g;
  } },
};
