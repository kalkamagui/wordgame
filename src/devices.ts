import * as THREE from 'three';
import { toon, glow } from './mats';

// Track devices beyond coins & the chapter obstacle: walls, jump pads, gems and power-ups.
export type Power = 'magnet' | 'shield' | 'double' | 'fly' | 'turbo' | 'reverse';
export const POWER_INFO: Record<Power, { name: string; seconds: number; color: string }> = {
  magnet: { name: '자석', seconds: 8, color: '#ff5a4e' },
  shield: { name: '방패', seconds: 0, color: '#5aa9e6' }, // lasts until it blocks one hit
  double: { name: '코인 2배', seconds: 10, color: '#ffb800' },
  reverse: { name: '좌우 반대', seconds: 6, color: '#9b5de5' }, // a trap: left and right controls swap
  turbo: { name: '터보', seconds: 8, color: '#ff7a1a' }, // boost is forced on, whatever the player does
  fly: { name: '날기', seconds: 7, color: '#6ec6ff' }, // glide over everything, coins are collected from the air
};

const mesh = (geo: THREE.BufferGeometry, mat: THREE.Material, x = 0, y = 0, z = 0) => {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  return m;
};

// tall striped barrier: too high to jump, must change lane
export function makeWall(color: number): THREE.Object3D {
  const g = new THREE.Group();
  g.add(mesh(new THREE.BoxGeometry(1.9, 2.9, 0.45), toon(color), 0, 1.45));
  for (let i = 0; i < 4; i++) {
    const s = mesh(new THREE.BoxGeometry(0.32, 3.3, 0.47), toon(0xffffff), -0.75 + i * 0.5, 1.45);
    s.rotation.z = 0.6;
    s.scale.set(1, 0.62, 1);
    g.add(s);
  }
  g.add(mesh(new THREE.BoxGeometry(2.0, 0.22, 0.55), toon(0x1d3b2f), 0, 2.95));
  for (const x of [-0.6, 0.6]) g.add(mesh(new THREE.SphereGeometry(0.16, 8, 6), glow(0xff5a4e), x, 3.15));
  return g;
}

// spring pad: launches the fox high into the air
export function makePad(): THREE.Object3D {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.8, 0.9, 0.18, 20), toon(0x3a4a5a), 0, 0.09));
  for (let i = 0; i < 3; i++) {
    const c = mesh(new THREE.TorusGeometry(0.5, 0.07, 6, 18), toon(0x9aa5b0), 0, 0.25 + i * 0.13);
    c.rotation.x = Math.PI / 2;
    g.add(c);
  }
  const top = mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.12, 20), toon(0xff5a4e), 0, 0.66);
  top.name = 'padTop';
  g.add(top);
  const arrow = mesh(new THREE.ConeGeometry(0.3, 0.4, 3), glow(0xffd23f), 0, 0.75, 0);
  arrow.rotation.x = -Math.PI / 2;
  arrow.scale.set(1, 1, 0.2);
  g.add(arrow);
  return g;
}

// rare gem worth 10 coins
export function makeGem(): THREE.Object3D {
  const g = new THREE.Group();
  const gem = mesh(new THREE.OctahedronGeometry(0.5, 0), glow(0x5ad1e6));
  gem.scale.y = 1.4;
  gem.name = 'spinY';
  g.add(gem);
  return g;
}

function starShape(outer: number, inner: number) {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? inner : outer;
    const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (i === 0) s.moveTo(x, y); else s.lineTo(x, y);
  }
  s.closePath();
  return s;
}

export function makePower(kind: Power): THREE.Object3D {
  const g = new THREE.Group();
  const inner = new THREE.Group();
  inner.name = 'spinY';
  // soft halo so the pickup reads from far away
  const halo = new THREE.Mesh(new THREE.SphereGeometry(0.75, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false }));
  g.add(halo);
  if (kind === 'magnet') {
    const u = mesh(new THREE.TorusGeometry(0.36, 0.14, 8, 20, Math.PI), toon(0xff5a4e));
    u.rotation.z = Math.PI;
    inner.add(u);
    for (const x of [-0.36, 0.36]) inner.add(mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.24, 10), toon(0xdfe4e8), x, 0.12));
  } else if (kind === 'shield') {
    const s = mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.16, 6), toon(0x5aa9e6));
    s.rotation.x = Math.PI / 2;
    inner.add(s);
    const c = mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.18, 6), toon(0xffffff));
    c.rotation.x = Math.PI / 2;
    inner.add(c);
  } else if (kind === 'reverse') {
    const ring = mesh(new THREE.TorusGeometry(0.34, 0.08, 8, 22), toon(0x9b5de5));
    inner.add(ring);
    for (const side of [-1, 1]) { // two arrows pointing opposite ways
      const cone = mesh(new THREE.ConeGeometry(0.17, 0.34, 3), toon(side < 0 ? 0xffffff : 0xffd23f), side * 0.52, 0, 0);
      cone.rotation.z = -side * Math.PI / 2;
      inner.add(cone);
    }
  } else if (kind === 'turbo') {
    const bolt = new THREE.Shape();
    bolt.moveTo(0.1, 0.62); bolt.lineTo(-0.3, -0.05); bolt.lineTo(-0.03, -0.05); bolt.lineTo(-0.12, -0.62);
    bolt.lineTo(0.32, 0.1); bolt.lineTo(0.05, 0.1); bolt.closePath();
    const b = mesh(new THREE.ExtrudeGeometry(bolt, { depth: 0.14, bevelEnabled: false }), toon(0xff7a1a));
    b.position.z = -0.07;
    inner.add(b);
  } else if (kind === 'fly') {
    inner.add(makeWings(0.8, 0xffffff));
    inner.add(mesh(new THREE.SphereGeometry(0.16, 10, 8), toon(0xffd23f)));
  } else {
    const star = mesh(new THREE.ExtrudeGeometry(starShape(0.55, 0.24), { depth: 0.14, bevelEnabled: false }), toon(0xffb800));
    star.position.z = -0.07;
    inner.add(star);
  }
  g.add(inner);
  return g;
}

// red heart pickup: +1 life
export function makeHeart(): THREE.Object3D {
  const s = new THREE.Shape();
  s.moveTo(0, -0.5);
  s.bezierCurveTo(-0.15, -0.35, -0.6, -0.1, -0.6, 0.18);
  s.bezierCurveTo(-0.6, 0.45, -0.3, 0.6, 0, 0.35);
  s.bezierCurveTo(0.3, 0.6, 0.6, 0.45, 0.6, 0.18);
  s.bezierCurveTo(0.6, -0.1, 0.15, -0.35, 0, -0.5);
  const g = new THREE.Group();
  const halo = new THREE.Mesh(new THREE.SphereGeometry(0.75, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffd6de, transparent: true, opacity: 0.4, depthWrite: false }));
  g.add(halo);
  const inner = new THREE.Group();
  inner.name = 'spinY';
  const heart = mesh(new THREE.ExtrudeGeometry(s, { depth: 0.22, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 2 }), toon(0xff5a6e));
  heart.position.z = -0.11;
  inner.add(heart);
  g.add(inner);
  return g;
}

// translucent bubble shown around the fox while the shield is up
export function makeShieldBubble(): THREE.Mesh {
  const m = new THREE.Mesh(
    new THREE.SphereGeometry(1.35, 20, 14),
    new THREE.MeshBasicMaterial({ color: 0x5aa9e6, transparent: true, opacity: 0.25, depthWrite: false }),
  );
  m.position.y = 1.2;
  m.visible = false;
  return m;
}

// a pair of white wings (flapped by main.ts through the 'wingL'/'wingR' names)
export function makeWings(size = 1, color = 0xffffff): THREE.Group {
  const g = new THREE.Group();
  for (const side of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.name = side < 0 ? 'wingL' : 'wingR';
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(0.5, 0.5, 1.0, 0.55, 1.35, 0.15);
    shape.bezierCurveTo(1.15, 0.15, 1.1, -0.05, 0.95, -0.2);
    shape.bezierCurveTo(0.8, -0.1, 0.7, -0.25, 0.5, -0.35);
    shape.bezierCurveTo(0.35, -0.2, 0.15, -0.15, 0, 0);
    const w = mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.06, bevelEnabled: false }), toon(color));
    w.scale.set(side * size * 0.8, size * 0.8, 1);
    pivot.add(w);
    g.add(pivot);
  }
  return g;
}

// small backpack the balloon is tied to. Built about 1 unit tall; main.ts scales it to the character.
export function makeBackpack(): THREE.Group {
  const g = new THREE.Group();
  g.add(mesh(new THREE.BoxGeometry(0.62, 0.74, 0.34), toon(0xff6f91)));
  g.add(mesh(new THREE.BoxGeometry(0.66, 0.26, 0.38), toon(0xffd166), 0, 0.26, 0));      // flap
  g.add(mesh(new THREE.BoxGeometry(0.4, 0.26, 0.12), toon(0xffffff), 0, -0.16, -0.2));     // pocket
  g.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.1, 8), toon(0x1d3b2f), 0, 0.46, 0)); // ring the string ties to
  return g;
}
