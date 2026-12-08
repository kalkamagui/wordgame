import * as THREE from 'three';

// shared toon look for every mesh in the game
export const gradTex = (() => {
  const data = new Uint8Array([90, 170, 255]);
  const t = new THREE.DataTexture(data, 3, 1, THREE.RedFormat);
  t.minFilter = t.magFilter = THREE.NearestFilter;
  t.needsUpdate = true;
  return t;
})();

const toonCache = new Map<number, THREE.MeshToonMaterial>();
export const toon = (color: number) => {
  let m = toonCache.get(color);
  if (!m) { m = new THREE.MeshToonMaterial({ color, gradientMap: gradTex }); toonCache.set(color, m); }
  return m;
};

// self-lit material for lamps, windows, crystals in dark chapters
const glowCache = new Map<number, THREE.MeshBasicMaterial>();
export const glow = (color: number) => {
  let m = glowCache.get(color);
  if (!m) { m = new THREE.MeshBasicMaterial({ color }); glowCache.set(color, m); }
  return m;
};

export const pick = <T>(a: T[]): T => a[Math.floor(Math.random() * a.length)];
export const rand = (a: number, b: number) => a + Math.random() * (b - a);
