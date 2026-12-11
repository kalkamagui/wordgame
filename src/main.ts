import * as THREE from 'three';
import { toon, gradTex, rand } from './mats';
import { THEMES, type Theme, type Weather } from './themes';
import { BOSSES } from './bosses';
import BOOKS from './books.json';
import { musicInit, musicPlay, musicToggle, musicEnabled } from './music';
import { CHARACTERS } from './characters';
import { listProfiles, currentProfile, selectProfile, addProfile, updateProfile, removeProfile, legacyOwner, clearLegacyOwner, MAX_PROFILES, NAME_MAX } from './profiles';
import { makeWall, makePad, makeGem, makeHeart, makePower, makeShieldBubble, makeWings, makeBackpack, POWER_INFO, type Power } from './devices';
import { exampleFor, hasExamples } from './examples';
import { STAGES, ALL_WORDS, pickDistractors, shuffle, loadProgress, saveProgress, useProfileProgress, setLevel, LEVELS, currentLevel, type Level, deleteProgress, resetAllCoins, stageStats, bossQueue, activeWords, makeReviewStage, type Stage, type WordItem } from './stage';

// ---------- constants ----------
const LANES = [-2.2, 0, 2.2];
const SPAWN_Z = -120;
const BASE_SPEED = 16; // overridden per stage by difficulty()
const MAX_SPEED = 26;
const GRAVITY = 38;
const JUMP_V = 13;
const PAD_VY = JUMP_V * 1.5; // launch speed from a jump pad
const MAX_HEARTS = 10;
const BOOST = 1.7; // speed multiplier while the up arrow / boost button is held
const COLORS = {
  ink: 0x1d3b2f,
  fox: 0xff7a59,
  cream: 0xfff4e0,
  road: 0xf2d9a6,
  roadEdge: 0xc99a5b,
  grass: 0x6cc49c,
  leaf: [0x3c9a78, 0x4fb38f, 0x2f8466],
  trunk: 0x8b5a3c,
  coin: 0xffd23f,
  ghost: 0x8a6fd1,
};

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

// ---------- renderer / scene ----------
const canvas = $<HTMLCanvasElement>('game');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x8fdcf0);
scene.fog = new THREE.Fog(0x8fdcf0, 45, 115);

const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200);
const CAM_BASE = new THREE.Vector3(0, 4.6, 8);
camera.position.copy(CAM_BASE);

const hemi = new THREE.HemisphereLight(0xffffff, 0x6cc49c, 1.6);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xffffff, 1.8);
sun.position.set(6, 14, 6);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 1, far: 40 });
scene.add(sun);
scene.add(sun.target);

// ---------- ground ----------
const grass = new THREE.Mesh(new THREE.PlaneGeometry(200, 260), new THREE.MeshToonMaterial({ color: COLORS.grass, gradientMap: gradTex }));
grass.rotation.x = -Math.PI / 2;
grass.position.z = -90;
grass.receiveShadow = true;
scene.add(grass);

const roadCanvas = document.createElement('canvas');
roadCanvas.width = 256; roadCanvas.height = 256;
function drawRoad([base, speck, stripe]: Theme['road']) {
  const g = roadCanvas.getContext('2d')!;
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  g.fillStyle = speck;
  for (let i = 0; i < 18; i++) { g.beginPath(); g.arc(Math.random() * 256, Math.random() * 256, 3 + Math.random() * 6, 0, 7); g.fill(); }
  g.fillStyle = stripe;
  [256 / 3, (256 * 2) / 3].forEach((x) => { for (let y = 0; y < 256; y += 64) g.fillRect(x - 4, y, 8, 34); });
}
drawRoad(THEMES.an.road);
const roadTex = new THREE.CanvasTexture(roadCanvas);
roadTex.wrapS = roadTex.wrapT = THREE.RepeatWrapping;
roadTex.repeat.set(1, 26);
roadTex.colorSpace = THREE.SRGBColorSpace;
const road = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 260), new THREE.MeshToonMaterial({ map: roadTex, gradientMap: gradTex }));
road.rotation.x = -Math.PI / 2;
road.position.set(0, 0.01, -90);
road.receiveShadow = true;
scene.add(road);
const edgeMat = new THREE.MeshToonMaterial({ color: COLORS.roadEdge, gradientMap: gradTex });
for (const s of [-1, 1]) {
  const edge = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.25, 260), edgeMat);
  edge.position.set(s * 3.6, 0.12, -90);
  edge.receiveShadow = true;
  scene.add(edge);
}

// ---------- scenery (rebuilt per chapter theme, then recycled) ----------
let theme: Theme = THEMES.an;
let themeKey = '';
const scenery: THREE.Object3D[] = [];
function placeScenery(o: THREE.Object3D, z: number) {
  const side = Math.random() < 0.5 ? -1 : 1;
  const min = theme.sceneryNear ? 7 : 5;
  o.position.set(side * (min + Math.random() * (theme.sceneryNear ? 10 : 14)), 0, z);
  o.rotation.y = theme.sceneryNear ? (side > 0 ? -Math.PI / 2 : Math.PI / 2) + rand(-0.3, 0.3) : Math.random() * Math.PI;
}
// clouds
const clouds: THREE.Object3D[] = [];
const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false });
for (let i = 0; i < 8; i++) {
  const g = new THREE.Group();
  const m = cloudMat;
  for (let j = 0; j < 3; j++) {
    const p = new THREE.Mesh(new THREE.SphereGeometry(2 + Math.random(), 8, 6), m);
    p.position.set(j * 2.4 - 2.4, Math.random(), 0);
    p.scale.y = 0.6;
    g.add(p);
  }
  g.position.set(-60 + Math.random() * 120, 22 + Math.random() * 10, -100 - Math.random() * 30);
  scene.add(g);
  clouds.push(g);
}

// ---------- chapter theme ----------
function applyTheme(key: string) {
  if (key === themeKey) return;
  themeKey = key;
  theme = THEMES[key] ?? THEMES.an;
  (scene.background as THREE.Color).set(theme.sky);
  const fog = scene.fog as THREE.Fog;
  fog.color.set(theme.sky); fog.near = theme.fogNear; fog.far = theme.fogFar;
  (grass.material as THREE.MeshToonMaterial).color.set(theme.ground);
  hemi.groundColor.set(theme.ground); hemi.intensity = theme.hemi;
  sun.intensity = theme.light;
  edgeMat.color.set(theme.edge);
  drawRoad(theme.road); roadTex.needsUpdate = true;
  clouds.forEach((c) => (c.visible = theme.clouds));
  for (const o of scenery) scene.remove(o);
  scenery.length = 0;
  const count = theme.sceneryNear ? 46 : 64;
  for (let i = 0; i < count; i++) {
    const o = theme.scenery[i % theme.scenery.length]();
    placeScenery(o, 10 - Math.random() * 130);
    scene.add(o);
    scenery.push(o);
  }
  setWeather(theme.weather);
}

// ---------- play speed, chosen on the title screen: 1 = the original pace, 5 = fastest ----------
const SPEED_KEY = 'wordforest.speed.v1';
const SPEED_MULT = [1, 1.15, 1.3, 1.45, 1.6]; // speed multiplier for level 1..5
let speedLevel = Math.min(SPEED_MULT.length, Math.max(1, Math.round(Number(localStorage.getItem(SPEED_KEY))) || 1));

// ---------- difficulty: stage 1 → 38 gets gradually faster and busier ----------
function difficulty(s: Stage = stage) {
  const t = s.index / Math.max(1, STAGES.length - 1); // 0..1
  const mul = SPEED_MULT[speedLevel - 1];
  const base = (14 + 8 * t) * mul; // 14 → 22 m/s at level 1
  return {
    t,
    base,
    max: base + 7 * mul,
    secondFrom: t < 0.15 ? 99 : t < 0.5 ? 8 : 3, // when a 2nd obstacle joins each segment
    thirdFrom: t < 0.6 ? 99 : t < 0.85 ? 12 : 6,
  };
}

// ---------- weather particles ----------
const WEATHER_N = 700;
const weatherGeo = new THREE.BufferGeometry();
weatherGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(WEATHER_N * 3), 3));
const weatherMat = new THREE.PointsMaterial({ size: 0.12, transparent: true, depthWrite: false });
const weather = new THREE.Points(weatherGeo, weatherMat);
weather.frustumCulled = false;
scene.add(weather);
let weatherKind: Weather = 'none';
const WEATHER_STYLE: Record<Weather, { color: number; size: number; opacity: number; fall: number; drift: number; sky?: boolean }> = {
  none: { color: 0xffffff, size: 0, opacity: 0, fall: 0, drift: 0 },
  rain: { color: 0xd6ecff, size: 0.09, opacity: 0.8, fall: 24, drift: 0 },
  snow: { color: 0xffffff, size: 0.18, opacity: 0.95, fall: 2.2, drift: 1 },
  petals: { color: 0xffb3cc, size: 0.16, opacity: 0.9, fall: 1.4, drift: 1.4 },
  leaves: { color: 0xffb347, size: 0.16, opacity: 0.9, fall: 1.6, drift: 1.4 },
  fireflies: { color: 0xfff27a, size: 0.09, opacity: 1, fall: 0, drift: 0.8 },
  stars: { color: 0xffffff, size: 0.35, opacity: 0.9, fall: 0, drift: 0, sky: true },
};
function setWeather(kind: Weather) {
  weatherKind = kind;
  const st = WEATHER_STYLE[kind];
  weather.visible = kind !== 'none';
  weatherMat.color.set(st.color); weatherMat.size = st.size; weatherMat.opacity = st.opacity;
  weatherMat.fog = !st.sky;
  const pos = weatherGeo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < WEATHER_N; i++) {
    if (st.sky) pos.setXYZ(i, rand(-90, 90), rand(14, 45), rand(-140, -60));
    else pos.setXYZ(i, rand(-14, 14), rand(0, 14), rand(-60, 8));
  }
  pos.needsUpdate = true;
}
function updateWeather(dt: number, dz: number) {
  if (weatherKind === 'none' || weatherKind === 'stars') return;
  const st = WEATHER_STYLE[weatherKind];
  const pos = weatherGeo.attributes.position as THREE.BufferAttribute;
  const a = pos.array as Float32Array;
  const tt = state.time;
  for (let i = 0; i < WEATHER_N; i++) {
    const k = i * 3;
    a[k + 1] -= st.fall * dt;
    a[k] += Math.sin(tt * 1.3 + i) * st.drift * dt;
    if (weatherKind === 'fireflies') a[k + 1] += Math.cos(tt * 1.7 + i) * 0.6 * dt;
    a[k + 2] += dz;
    if (a[k + 1] < 0 || a[k + 2] > 10) { a[k] = rand(-14, 14); a[k + 1] = weatherKind === 'fireflies' ? rand(0.3, 5) : rand(10, 14); a[k + 2] = rand(-60, -10); }
  }
  pos.needsUpdate = true;
}
applyTheme('an');

// ---------- player (selectable character) ----------
const player = new THREE.Group();
const foxBody = new THREE.Group(); // holds the current character's parts
player.add(foxBody);
// active player profile decides which progress and character are used
resetAllCoins(); // 누적 코인은 프로그램을 시작할 때마다 0에서 다시 쌓는다
useProfileProgress(currentProfile().id, legacyOwner() === currentProfile().id);
const LEVEL_KEY = 'wordforest.level.v1';
setLevel((LEVELS.find((l) => l.id === localStorage.getItem(LEVEL_KEY))?.id ?? 'el') as Level);
if (legacyOwner()) clearLegacyOwner();
let characterId = currentProfile().character;
let backpack: THREE.Group | null = null;
let ghosted = false; // character is see-through (flying)
const ghostOrig = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
function setCharacter(id: string) {
  const def = CHARACTERS.find((c) => c.id === id) ?? CHARACTERS[0];
  characterId = def.id;
  if (ghosted) { ghosted = false; ghostOrig.clear(); }
  foxBody.clear();
  const model = def.build();
  // move parts up so the run animation can find limbs by name
  [...model.children].forEach((c) => {
    c.position.multiplyScalar(model.scale.x);
    c.scale.multiplyScalar(model.scale.x);
    foxBody.add(c);
  });
  // backpack on the character's back (local -z; the camera looks at the back)
  player.updateMatrixWorld(true);
  const wb = new THREE.Box3().setFromObject(foxBody);
  const cx = (wb.min.x + wb.max.x) / 2 - player.position.x, cz = (wb.min.z + wb.max.z) / 2 - player.position.z;
  const bh = wb.max.y - wb.min.y, bd = wb.max.z - wb.min.z;
  backpack = makeBackpack();
  const k = Math.max(0.4, Math.min(0.9, bh * 0.3));
  backpack.scale.setScalar(k);
  // player is turned 180° about y, so local x/z are the negatives of world x/z
  backpack.position.set(-cx, wb.min.y + bh * 0.5, -(cz + bd / 2) - 0.1 * k); // just behind the body (local -z is the back)
  foxBody.add(backpack);
}
player.rotation.y = Math.PI; // facing away from camera (-z)
setCharacter(characterId);
scene.add(player);
const shadowBlob = new THREE.Mesh(new THREE.CircleGeometry(0.7, 20), new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.18 }));
shadowBlob.rotation.x = -Math.PI / 2; shadowBlob.position.y = 0.02;
scene.add(shadowBlob);

// ---------- word gates ----------
// word sign texture: high-res, text fills the sign so it stays readable from far away
function wordTexture(text: string): THREE.CanvasTexture {
  const W = 1024, H = 480;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d')!;
  g.fillStyle = '#1d3b2f';
  roundRect(g, 0, 0, W, H, 90); g.fill();
  g.fillStyle = '#ffffff';
  roundRect(g, 22, 22, W - 44, H - 44, 72); g.fill();
  // medium weight, no outline: big but not chunky
  let size = 320;
  g.font = `500 ${size}px Fredoka, sans-serif`;
  while (g.measureText(text).width > W - 100 && size > 70) { size -= 10; g.font = `500 ${size}px Fredoka, sans-serif`; }
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = '#1d3b2f';
  g.fillText(text, W / 2, H / 2 + size * 0.06);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = renderer.capabilities.getMaxAnisotropy();
  return t;
}
function roundRect(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}

interface Gate {
  group: THREE.Group;
  panels: THREE.Mesh[];
  words: string[];
  answer: WordItem;
  resolved: boolean;
}
const postMat = toon(COLORS.roadEdge);
// 'en2ko' = the prompt is an English word and the signs show Korean meanings
let reverse = localStorage.getItem('wordforest.reverse.v1') === '1';
const meaningOf = (w: string) => ALL_WORDS.find((x) => x.word === w)?.meaning ?? w;
const labelOf = (w: string) => (reverse ? meaningOf(w) : w);
function makeGate(answer: WordItem, options: string[]): Gate {
  const group = new THREE.Group();
  const panels: THREE.Mesh[] = [];
  options.forEach((w, i) => {
    const mat = new THREE.MeshBasicMaterial({ map: wordTexture(labelOf(w)), transparent: true, fog: false }); // signs ignore fog so they read from far
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 0.98), mat);
    panel.position.set(LANES[i], 2.9, 0);
    panel.userData.lane = i;
    group.add(panel);
    panels.push(panel);
    for (const dx of [-0.85, 0.85]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.5, 6), postMat);
      post.position.set(LANES[i] + dx, 1.25, -0.02);
      post.castShadow = true;
      group.add(post);
    }
  });
  group.position.z = SPAWN_Z;
  scene.add(group);
  return { group, panels, words: options, answer, resolved: false };
}

// ---------- track devices ----------
type Kind = 'coin' | 'gem' | 'ghost' | 'wall' | 'sweep' | 'pad' | 'power' | 'heart';
interface Thing { mesh: THREE.Object3D; lane: number; kind: Kind; alive: boolean; power?: Power; phase?: number; }
const coinGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.1, 18);
const coinMat = toon(COLORS.coin);
function addThing(t: Thing): Thing { scene.add(t.mesh); state.things.push(t); return t; }
function makeCoin(lane: number, z: number, y = 0.9): Thing {
  const m = new THREE.Mesh(coinGeo, coinMat);
  m.rotation.x = Math.PI / 2;
  m.position.set(LANES[lane], y, z);
  m.castShadow = true;
  return addThing({ mesh: m, lane, kind: 'coin', alive: true });
}
function makeObstacle(lane: number, z: number): Thing {
  const o = theme.obstacle();
  o.position.set(LANES[lane], 0, z);
  return addThing({ mesh: o, lane, kind: 'ghost', alive: true });
}
function placeAt(o: THREE.Object3D, lane: number, z: number, y = 0) { o.position.set(LANES[lane], y, z); return o; }
const makeWallAt = (lane: number, z: number) => addThing({ mesh: placeAt(makeWall(theme.edge === 0xffffff ? 0xff5a4e : theme.edge), lane, z), lane, kind: 'wall', alive: true });
const makePadAt = (lane: number, z: number) => addThing({ mesh: placeAt(makePad(), lane, z), lane, kind: 'pad', alive: true });
const makeGemAt = (lane: number, z: number, y = 1.1) => addThing({ mesh: placeAt(makeGem(), lane, z, y), lane, kind: 'gem', alive: true });
const makeHeartAt = (lane: number, z: number) => addThing({ mesh: placeAt(makeHeart(), lane, z, 1.2), lane, kind: 'heart', alive: true });
const makePowerAt = (lane: number, z: number, power: Power) => addThing({ mesh: placeAt(makePower(power), lane, z, 1.2), lane, kind: 'power', alive: true, power });
function makeSweeper(z: number): Thing {
  const o = theme.obstacle();
  o.position.set(0, 0, z);
  return addThing({ mesh: o, lane: 1, kind: 'sweep', alive: true, phase: Math.random() * Math.PI * 2 });
}

const wings = makeWings(1.1);
wings.position.set(0, 1.35, -0.1);
wings.visible = false;
const shieldBubble = makeShieldBubble();
scene.add(shieldBubble);
player.add(wings);

function collect(t: Thing) {
  t.alive = false;
  scene.remove(t.mesh);
  const mult = state.double > 0 ? 2 : 1;
  if (t.kind === 'gem') {
    state.coins += 10 * mult;
    [880, 1175, 1568].forEach((f, i) => setTimeout(() => tone(f, 0.12, 'triangle', 0.08), i * 60));
    burst(t.mesh.position.clone(), [0x5ad1e6, 0xffffff], 14, 5);
    flash(`보석! +${10 * mult}`, 'good');
  } else {
    state.coins += mult;
    sfx.coin();
    burst(t.mesh.position.clone(), [0xffd23f, 0xffffff], 6, 3);
  }
}
function gainHeart() {
  const pos = new THREE.Vector3(state.x, state.y + 1.2, 0);
  if (state.hearts >= MAX_HEARTS) { // already full: small coin bonus instead
    state.coins += 5;
    flash('생명 가득! 코인 +5', 'good');
  } else {
    state.hearts++;
    renderHearts();
    flash('생명 +1', 'good');
    const el = $('hearts'); el.classList.remove('gain'); void el.offsetWidth; el.classList.add('gain');
  }
  [660, 880, 1320].forEach((f, i) => setTimeout(() => tone(f, 0.14, 'sine', 0.1), i * 70));
  burst(pos, [0xff5a6e, 0xffb3c6, 0xffffff], 18, 6);
}
function grantPower(p: Power) {
  const info = POWER_INFO[p];
  if (p === 'shield') state.shield = true;
  else if (p === 'magnet') state.magnet = info.seconds;
  else if (p === 'fly') { state.fly = info.seconds; state.vy = 0; }
  else if (p === 'turbo') state.turbo = info.seconds;
  else if (p === 'reverse') state.reverse = info.seconds;
  else state.double = info.seconds;
  if (p === 'reverse') [660, 520, 400].forEach((f, i) => setTimeout(() => tone(f, 0.16, 'sawtooth', 0.07), i * 80)); // a wobbly 'uh-oh'
  else [523, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.15, 'triangle', 0.1), i * 70));
  burst(new THREE.Vector3(state.x, state.y + 1.2, 0), [Number('0x' + info.color.slice(1)), 0xffffff], 18, 6);
  flash(p === 'reverse' ? '좌우 반대! ↔' : `${info.name}!`, p === 'reverse' ? 'bad' : 'good');
}
function hitObstacle(t: Thing, name: string) {
  if (state.invuln > 0) return;
  t.alive = false;
  scene.remove(t.mesh);
  if (state.shield) { // shield takes the hit for free
    state.shield = false; state.invuln = 0.6;
    burst(new THREE.Vector3(state.x, state.y + 1.2, 0), [0x5aa9e6, 0xffffff], 20, 6);
    tone(600, 0.2, 'sine', 0.1, 300);
    flash('방패가 막았어요!', 'good');
    return;
  }
  // obstacles cost coins & combo, never hearts: hearts are only for wrong words
  state.invuln = 1; state.combo = 0; setCombo();
  state.coins = Math.max(0, state.coins - 5);
  state.speed = Math.max(difficulty().base, state.speed - 2);
  state.shake = 0.3;
  sfx.hit(); flash(`앗! ${name}! 코인 -5`, 'bad');
  burst(t.mesh.position.clone().setY(1), [0x8a6fd1, 0xffd23f, 0xffffff], 14, 5);
}
let powersKey = '';
function renderPowers() {
  const items: string[] = [];
  if (state.shield) items.push(`<span class="power" style="--c:${POWER_INFO.shield.color}">방패</span>`);
  if (state.reverse > 0) items.push(`<span class="power" style="--c:${POWER_INFO.reverse.color}">좌우 반대 ${Math.ceil(state.reverse)}</span>`);
  if (state.turbo > 0) items.push(`<span class="power" style="--c:${POWER_INFO.turbo.color}">터보 ${Math.ceil(state.turbo)}</span>`);
  if (state.fly > 0) items.push(`<span class="power" style="--c:${POWER_INFO.fly.color}">날기 ${Math.ceil(state.fly)}</span>`);
  if (state.magnet > 0) items.push(`<span class="power" style="--c:${POWER_INFO.magnet.color}">자석 ${Math.ceil(state.magnet)}</span>`);
  if (state.double > 0) items.push(`<span class="power" style="--c:${POWER_INFO.double.color}">코인 2배 ${Math.ceil(state.double)}</span>`);
  const key = items.join('');
  if (key !== powersKey) { powersKey = key; $('powers').innerHTML = key; }
}

// ---------- particles ----------
interface Particle { mesh: THREE.Mesh; vel: THREE.Vector3; life: number; }
const particles: Particle[] = [];
const partGeo = new THREE.BoxGeometry(0.18, 0.18, 0.18);
function burst(pos: THREE.Vector3, colors: number[], count = 18, power = 6) {
  for (let i = 0; i < count; i++) {
    const mesh = new THREE.Mesh(partGeo, new THREE.MeshBasicMaterial({ color: colors[i % colors.length] }));
    mesh.position.copy(pos);
    scene.add(mesh);
    particles.push({
      mesh,
      vel: new THREE.Vector3((Math.random() - 0.5) * power, Math.random() * power + 2, (Math.random() - 0.5) * power),
      life: 0.8 + Math.random() * 0.4,
    });
  }
}

// ---------- boss (last stage of every chapter) ----------
const BOSS_HP = 10;
const boss = new THREE.Group();
const bossBody = new THREE.Group();
boss.add(bossBody);
let bossMats: THREE.MeshToonMaterial[] = [];
let bossName = '';
// swap in the chapter's own boss model
function buildBoss(topic: string) {
  const def = BOSSES[topic] ?? BOSSES.fn;
  bossName = def.name;
  bossBody.clear();
  bossMats.forEach((mm) => mm.dispose());
  bossMats = [];
  const model = def.build((color) => {
    const mm = new THREE.MeshToonMaterial({ color, gradientMap: gradTex });
    bossMats.push(mm);
    return mm;
  });
  model.traverse((o) => { if (o.name === 'arm') o.userData.baseY = o.position.y; });
  bossBody.add(model);
}
const BOSS_Y = 6.6, BOSS_SCALE = 1.4;
boss.position.set(0, BOSS_Y, -32);
boss.scale.setScalar(BOSS_SCALE);
boss.visible = false;
scene.add(boss);
const bossState = { active: false, hp: BOSS_HP, hitFlash: 0, laugh: 0, dying: -1 };
interface Shot { mesh: THREE.Mesh; t: number; from: THREE.Vector3; }
const shots: Shot[] = [];
const shotGeo = new THREE.OctahedronGeometry(0.45, 0);
function resetBoss(on: boolean) {
  if (on) buildBoss(stage.bossKey ?? stage.topic);
  Object.assign(bossState, { active: on, hp: BOSS_HP, hitFlash: 0, laugh: 0, dying: -1 });
  boss.visible = on;
  boss.scale.setScalar(BOSS_SCALE);
  boss.position.y = BOSS_Y;
  boss.rotation.set(0, 0, 0);
  shots.forEach((sh) => scene.remove(sh.mesh));
  shots.length = 0;
}
function bossShoot() {
  const m = new THREE.Mesh(shotGeo, new THREE.MeshBasicMaterial({ color: 0xffd23f }));
  const from = new THREE.Vector3(state.x, 1.6, 0);
  m.position.copy(from);
  scene.add(m);
  shots.push({ mesh: m, t: 0, from });
  tone(700, 0.25, 'square', 0.06, 1400);
}
function bossLaugh() {
  bossState.laugh = 1;
  [520, 440, 360].forEach((f, i) => setTimeout(() => tone(f, 0.14, 'sawtooth', 0.06), i * 120));
}
function updateBoss(dt: number) {
  if (!boss.visible) return;
  const t = state.time;
  if (bossState.dying >= 0) {
    bossState.dying += dt;
    boss.rotation.z += dt * 8;
    boss.scale.setScalar(BOSS_SCALE * Math.max(0.01, 1 - bossState.dying / 1.2));
    boss.position.y += dt * 2;
    if (bossState.dying > 1.2) boss.visible = false;
    return;
  }
  boss.position.x += (Math.sin(t * 0.7) * 2.4 - boss.position.x) * Math.min(1, dt * 2);
  boss.position.y = BOSS_Y + Math.sin(t * 2) * 0.35;
  bossBody.rotation.y = Math.sin(t * 0.9) * 0.25;
  bossState.laugh = Math.max(0, bossState.laugh - dt * 1.2);
  const l = bossState.laugh;
  bossBody.scale.set(1 + Math.sin(t * 30) * 0.06 * l, 1 + Math.sin(t * 30 + 1) * 0.08 * l, 1);
  bossBody.traverse((c) => {
    if (c.name === 'arm') c.position.y = c.userData.baseY + Math.sin(t * 4 + c.position.x) * 0.2 + l * 0.6;
    else if (c.name === 'spin') c.rotation.z -= dt * 1.5;
  });
  bossState.hitFlash = Math.max(0, bossState.hitFlash - dt);
  const fl = bossState.hitFlash * 3;
  bossMats.forEach((mm) => mm.emissive.setRGB(fl, fl, fl));
  bossBody.position.x = bossState.hitFlash > 0 ? (Math.random() - 0.5) * 0.5 : 0;
  // star shots fly from the fox to the boss
  for (let i = shots.length - 1; i >= 0; i--) {
    const sh = shots[i];
    sh.t += dt * 2.2;
    const target = boss.position;
    sh.mesh.position.lerpVectors(sh.from, target, sh.t);
    sh.mesh.position.y += Math.sin(sh.t * Math.PI) * 3;
    sh.mesh.rotation.x += dt * 10; sh.mesh.rotation.y += dt * 12;
    if (sh.t >= 1) {
      scene.remove(sh.mesh); shots.splice(i, 1);
      bossState.hitFlash = 0.3;
      burst(target.clone(), [0xffd23f, 0xffffff, 0x8a6fd1], 20, 7);
      tone(180, 0.2, 'square', 0.1, 90);
      if (bossState.hp <= 0) bossDefeat();
    }
  }
}
function bossDefeat() {
  if (bossState.dying >= 0) return;
  bossState.dying = 0;
  for (let k = 0; k < 4; k++) setTimeout(() => burst(boss.position.clone(), [0xffd23f, 0xff7a59, 0x8a6fd1, 0xffffff], 30, 10), k * 200);
  flash('보스 격파!', 'good');
  [392, 523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.2, 'triangle', 0.14), i * 90));
  setTimeout(() => endGame(true), 1600);
}

// ---------- audio ----------
let actx: AudioContext | null = null;
function tone(freq: number, dur: number, type: OscillatorType = 'sine', vol = 0.15, slideTo?: number) {
  if (!actx) return;
  const o = actx.createOscillator(), g = actx.createGain();
  o.type = type; o.frequency.value = freq;
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, actx.currentTime + dur);
  g.gain.setValueAtTime(vol, actx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, actx.currentTime + dur);
  o.connect(g).connect(actx.destination);
  o.start(); o.stop(actx.currentTime + dur);
}
const sfx = {
  coin: () => { tone(988, 0.08, 'square', 0.06); setTimeout(() => tone(1319, 0.12, 'square', 0.06), 70); },
  good: () => [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.15, 'triangle', 0.14), i * 70)),
  bad: () => tone(300, 0.35, 'sawtooth', 0.1, 120),
  jump: () => tone(400, 0.18, 'sine', 0.1, 800),
  hit: () => tone(160, 0.3, 'square', 0.1, 60),
};
let enVoice: SpeechSynthesisVoice | null = null;
let koVoice: SpeechSynthesisVoice | null = null;
function pickVoice() {
  const vs = speechSynthesis.getVoices();
  // prefer neural voices (Edge "Online (Natural)", Chrome "Google", Apple premium) over robotic local ones
  const best = (re: RegExp) => {
    const list = vs.filter((v) => re.test(v.lang));
    return list.find((v) => /natural|online/i.test(v.name)) ?? list.find((v) => /google|premium|enhanced/i.test(v.name)) ?? list[0] ?? null;
  };
  enVoice = best(/^en-US/i) ?? best(/^en/i);
  koVoice = best(/^ko/i);
}
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
// lang 'en': English word (answer feedback) · 'ko': Korean prompt shown on screen
// resolves when the current utterance has finished (or was cut off)
let speechDone: Promise<void> = Promise.resolve();
// Phones (iOS Safari especially) only allow speech after it has been started once inside a tap.
// Call this from every tap that leads into a stage.
let speechUnlocked = false;
// Recorded clips in public/audio/{en,ko}/<word>.mp3 (made by scripts/*). They play on every phone and
// in in-app browsers; the browser's own voice is only a fallback if a clip can't load.
const clip = new Audio();
clip.preload = 'auto';
// 보카헌터 has its own clips (the Korean meanings differ from the other levels), in public/audio/vh/{en,ko}
const clipUrl = (lang: 'en' | 'ko', word: string) => `./audio/${currentLevel() === 'vh' ? 'vh/' : ''}${lang}/${encodeURIComponent(word)}.mp3`;
let clipUnlocked = false;
function say(item: WordItem, lang: 'en' | 'ko'): Promise<void> {
  const text = lang === 'en' ? item.word : spoken(item.meaning);
  speechDone = new Promise<void>((res) => {
    let settled = false;
    const done = () => { if (!settled) { settled = true; res(); } };
    const fallback = () => { if (!settled) { settled = true; speak(text, lang).then(res); } };
    clip.onended = done;
    clip.onerror = fallback;
    clip.pause();
    clip.src = clipUrl(lang, item.word);
    clip.play().catch(fallback);
    setTimeout(done, 5000); // safety
  });
  return speechDone;
}
function unlockSpeech() {
  if (!clipUnlocked) { // first play() must happen inside a tap on iOS/Android
    clipUnlocked = true;
    clip.src = './audio/silence.mp3';
    clip.play().catch(() => { clipUnlocked = false; });
  }
  if (!('speechSynthesis' in window)) return;
  speechSynthesis.resume();
  if (!enVoice && !koVoice) pickVoice();
  if (speechUnlocked) return;
  const u = new SpeechSynthesisUtterance(' ');
  u.volume = 0;
  speechSynthesis.speak(u);
  speechUnlocked = true;
}
function speak(text: string, lang: 'en' | 'ko' = 'en'): Promise<void> {
  if (!('speechSynthesis' in window)) return Promise.resolve();
  if (!enVoice && !koVoice) pickVoice(); // voices load late on Android
  // cancelling an idle queue right before speak() makes Android Chrome drop the next utterance
  const busy = speechSynthesis.speaking || speechSynthesis.pending;
  if (busy) speechSynthesis.cancel();
  speechSynthesis.resume(); // iOS can leave the queue paused after the app was backgrounded
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang === 'en' ? 'en-US' : 'ko-KR';
  u.rate = lang === 'en' ? 0.85 : 1;
  const v = lang === 'en' ? enVoice : koVoice;
  if (v) u.voice = v;
  const done = new Promise<void>((res) => {
    u.onend = u.onerror = () => res();
    setTimeout(res, 4000); // safety: some browsers never fire onend
  });
  if (busy) setTimeout(() => speechSynthesis.speak(u), 60); else speechSynthesis.speak(u);
  return done;
}
// what the Korean voice reads: drop on-screen hints like "말(동물)" → "말"
const spoken = (meaning: string) => meaning.replace(/\(.*?\)/g, '').replace(/~/g, '').trim();
// pause after the English answer before the next Korean prompt
const PAUSE_AFTER_ANSWER_MS = 500;
let promptToken = 0;

// ---------- game state ----------
type Phase = 'title' | 'play' | 'pause' | 'result';
const state = {
  phase: 'title' as Phase,
  speed: BASE_SPEED,
  lane: 1,
  x: 0,
  y: 0,
  vy: 0,
  hearts: MAX_HEARTS,
  combo: 0,
  bestCombo: 0,
  coins: 0,
  distance: 0,
  correct: 0,
  asked: 0,
  queue: [] as WordItem[],
  wrongWords: [] as string[],
  gate: null as Gate | null,
  oldGates: [] as Gate[],
  things: [] as Thing[],
  nextSpawnIn: 0,
  invuln: 0,
  shake: 0,
  boost: false,
  warm: 0, // seconds the world stays frozen right after a stage starts
  ramp: 1, // 0..1 speed ease-in
  total: 0, // words in the current (non-boss) run
  magnet: 0, // seconds left
  fly: 0,
  turbo: 0,
  reverse: 0, // seconds left of swapped left/right
  double: 0,
  shield: false,
  padFlight: false, // airborne from a jump pad
  time: 0,
};

let stage: Stage = STAGES[0];
let progress = loadProgress();

function clearWorld() {
  [state.gate, ...state.oldGates].forEach((g) => g && scene.remove(g.group));
  state.things.forEach((t) => scene.remove(t.mesh));
  particles.forEach((p) => scene.remove(p.mesh));
  particles.length = 0;
  state.gate = null; state.oldGates = []; state.things = [];
}

function startGame(s: Stage = stage) {
  if (s.review) { const rs = makeReviewStage(progress); if (!rs) { openMap(); return; } s = rs; }
  stage = s;
  applyTheme(s.topic);
  clearWorld();
  resetBoss(!!s.boss);
  Object.assign(state, {
    phase: 'play', speed: difficulty(s).base, lane: 1, x: 0, y: 0, vy: 0, hearts: MAX_HEARTS, combo: 0, bestCombo: 0,
    coins: 0, distance: 0, correct: 0, asked: 0, queue: s.boss ? bossQueue(s, progress) : shuffle(activeWords(s.words, progress)), total: s.boss ? 0 : activeWords(s.words, progress).length, wrongWords: [], nextSpawnIn: 0.6, invuln: 0, shake: 0, boost: false, magnet: 0, fly: 0, turbo: 0, reverse: 0, double: 0, shield: false, padFlight: false,
  });
  show('hud'); hide('titleScreen'); hide('mapScreen'); hide('resultScreen'); hide('pauseScreen');
  renderHearts(); updateHud(); setCombo();
  spawnSegment();
  // get shader compiles / texture uploads out of the way before the world starts moving
  try { renderer.compile(scene, camera); } catch { /* not fatal */ }
  state.warm = 0.4; state.ramp = 0.35;
  const chapterNo = s.review ? 0 : [...new Set(STAGES.slice(0, s.index + 1).map((x) => x.topic))].length;
  flash(s.review ? `틀린 단어 복습 · ${s.words.length}개` : s.boss ? `보스 등장! ${bossName}` : `${chapterNo}장 · ${s.label ?? s.chapter}${!s.label && s.parts > 1 ? ` ${s.part}` : ''}`, s.boss ? 'bad' : 'good');
  if (s.boss) bossLaugh();
}

function spawnGate() {
  if (stage.boss && state.queue.length === 0) state.queue = bossQueue(stage, progress);
  const answer = state.queue.shift()!;
  const others = pickDistractors(answer, stage);
  const options = shuffle([answer.word, ...others]);
  state.gate = makeGate(answer, options);
  const shown = reverse ? answer.word : answer.meaning;
  $('promptMeaning').textContent = shown;
  bubBox = null; // re-measure for the new text
  const bub = $('balloonFace'); bub.textContent = shown; bub.style.setProperty('--bc', BALLOON_COLORS[Math.floor(Math.random() * BALLOON_COLORS.length)]); bub.classList.remove('pop'); void bub.offsetWidth; bub.classList.add('pop');
  const p = $('prompt'); p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump');
  // wait for the previous English answer to finish, then a pause, then the Korean prompt
  const token = ++promptToken;
  speechDone
    .then(() => new Promise((r) => setTimeout(r, PAUSE_AFTER_ANSWER_MS)))
    .then(() => { if (token === promptToken && state.phase === 'play' && state.gate?.answer === answer) say(answer, reverse ? 'en' : 'ko'); });
}

// lays out coins/ghosts between the player and a new gate
// lays out a run of patterns between the player and the new gate.
// Later stages unlock harder patterns (walls, sweepers, double obstacles).
function spawnSegment() {
  spawnGate();
  const d = difficulty();
  const first = state.asked === 0;
  const r3 = () => Math.floor(Math.random() * 3);
  type Pat = { w: number; len: number; put: (z: number) => void };
  // pad arcs are laid out for the speed the runner will have now (boost not included)
  const padSpeed = Math.max(state.speed, d.base);
  const padArcLen = padSpeed * ((2 * PAD_VY) / GRAVITY);
  let powerPlaced = false;
  const pats: Pat[] = [
    { w: 3, len: 22, put: (z) => { const l = r3(); for (let i = 0; i < 10; i++) makeCoin(l, z - i * 2.3); } },
    { w: 1.5, len: 14, put: (z) => { // coin carpet: all three lanes
      for (let i = 0; i < 6; i++) for (let l = 0; l < 3; l++) makeCoin(l, z - i * 2.4); } },
    { w: 1.5, len: 22, put: (z) => { // two parallel lines — pick either
      const skip = r3(); for (let i = 0; i < 9; i++) for (let l = 0; l < 3; l++) if (l !== skip) makeCoin(l, z - i * 2.4); } },
    { w: 2, len: 22, put: (z) => { // zigzag across lanes
      const dir = Math.random() < 0.5 ? 1 : -1;
      for (let i = 0; i < 12; i++) { const k = Math.floor(i / 4); makeCoin(dir > 0 ? k : 2 - k, z - i * 1.9); } } },
    { w: first ? 1 : 3, len: 12, put: (z) => { // obstacle with a coin arc to jump through
      const l = r3(); makeObstacle(l, z - 6);
      for (let i = 0; i < 7; i++) makeCoin(l, z - 1 - i * 1.7, 1.1 + Math.sin((i / 6) * Math.PI) * 1.6);
      for (let i = 0; i < 4; i++) makeCoin((l + 1 + Math.floor(Math.random() * 2)) % 3, z - i * 3); } },
    { w: 1.5, len: padArcLen + 6, put: (z) => { // jump pad, then coins laid exactly on the launch arc
      const l = r3(); makePadAt(l, z);
      const T = (2 * PAD_VY) / GRAVITY; // time in the air
      const N = 8;
      for (let i = 0; i < N; i++) {
        const t = T * (0.1 + (0.85 * i) / (N - 1));
        makeCoin(l, z - padSpeed * t, 0.9 + PAD_VY * t - 0.5 * GRAVITY * t * t);
      }
      if (Math.random() < 0.4) makeGemAt(l, z - padSpeed * T * 0.5, 0.9 + (PAD_VY * PAD_VY) / (2 * GRAVITY)); } },
    { w: first ? 0 : d.t < 0.1 ? 1 : 2.5, len: 10, put: (z) => { // walls: switch lanes
      const open = r3();
      const walls = [0, 1, 2].filter((l) => l !== open);
      (d.t < 0.35 ? [walls[Math.floor(Math.random() * 2)]] : walls).forEach((l) => makeWallAt(l, z - 4));
      for (let i = 0; i < 7; i++) makeCoin(open, z + 4 - i * 2.2); } },
    { w: d.t >= 0.25 && !first ? 1.5 : 0, len: 14, put: (z) => { makeSweeper(z - 7); for (let i = 0; i < 6; i++) makeCoin(1, z - i * 2.6, 2.4); } },
    { w: d.t >= 0.5 && !first ? 1.5 : 0, len: 10, put: (z) => { // two jumpable obstacles side by side
      const open = r3(); [0, 1, 2].filter((l) => l !== open).forEach((l) => makeObstacle(l, z - 5));
      for (let i = 0; i < 5; i++) makeCoin(open, z - 1 - i * 2); } },
    { w: 1.3, len: 6, put: (z) => { // power-up (one per segment at most)
      if (powerPlaced) { makeGemAt(r3(), z - 3); return; }
      powerPlaced = true;
      makePowerAt(r3(), z - 3, (() => { const q = Math.random(); return q < 0.26 ? 'fly' : q < 0.48 ? 'turbo' : q < 0.62 ? 'reverse' : (['magnet', 'shield', 'double'] as Power[])[Math.floor(Math.random() * 3)]; })()); } },
    { w: 0.5, len: 5, put: (z) => makeGemAt(r3(), z - 2) },
    // heart (+1 life) — more likely when lives are running low
    { w: state.hearts < MAX_HEARTS ? (state.hearts <= 4 ? 1.2 : 0.5) : 0.15, len: 6, put: (z) => makeHeartAt(r3(), z - 3) },
  ];
  const total = pats.reduce((a, p) => a + p.w, 0);
  const pickPat = () => { let x = Math.random() * total; for (const p of pats) { x -= p.w; if (x <= 0) return p; } return pats[0]; };
  let z = SPAWN_Z + 92; // nearest end of the segment
  const end = SPAWN_Z + 14; // keep the area right before the gate clear
  while (true) {
    const p = pickPat();
    if (z - p.len < end) break;
    p.put(z);
    const gap = 3 + Math.random() * 4;
    // little coin trail through the gap so there's always something to collect
    if (gap > 4) { const l = r3(); makeCoin(l, z - p.len - gap * 0.35); makeCoin(l, z - p.len - gap * 0.7); }
    z -= p.len + gap;
  }
}

function resolveGate(g: Gate) {
  g.resolved = true;
  state.asked++;
  const chosen = g.words[state.lane];
  const ok = chosen === g.answer.word;
  const panel = g.panels[g.words.indexOf(g.answer.word)];
  const worldPos = new THREE.Vector3(); panel.getWorldPosition(worldPos);
  if (ok) {
    state.correct++; state.combo++;
    if (!progress.learned.includes(g.answer.word)) progress.learned.push(g.answer.word);
    progress.wrong = progress.wrong.filter((w) => w !== g.answer.word);
    saveProgress(progress); state.bestCombo = Math.max(state.bestCombo, state.combo);
    state.speed = Math.min(difficulty().max, state.speed + 0.5);
    burst(worldPos, [0xffd23f, 0xff7a59, 0x4fb38f, 0xffffff], 28, 8);
    sfx.good();
    flash(`${labelOf(g.answer.word)}!`, 'good');
    if (stage.boss) { bossState.hp = Math.max(0, bossState.hp - 1); bossShoot(); }
  } else {
    state.combo = 0;
    state.wrongWords.push(g.answer.word);
    if (!progress.wrong.includes(g.answer.word)) progress.wrong.push(g.answer.word);
    saveProgress(progress);
    loseHeart();
    sfx.bad();
    flash(`정답: ${labelOf(g.answer.word)}`, 'bad');
    if (stage.boss) bossLaugh();
    burst(worldPos, [0xffffff, 0xffd23f], 10, 4);
  }
  (panel.material as THREE.MeshBasicMaterial).color.set(ok ? 0xbff5c8 : 0xfff3a0);
  g.panels.forEach((p, i) => { if (p !== panel) (p.material as THREE.MeshBasicMaterial).opacity = 0.35; void i; });
  say(g.answer, reverse ? 'ko' : 'en');
  setCombo();
  updateHud();
  state.oldGates.push(g);
  state.gate = null;
  if (state.hearts <= 0) { setTimeout(() => endGame(false), 700); return; }
  if (stage.boss) { if (bossState.hp <= 0) return; /* defeat plays when the last shot lands */ }
  else if (state.queue.length === 0) { setTimeout(() => endGame(true), 900); return; }
  state.nextSpawnIn = 1.0;
}

function loseHeart() {
  if (state.hearts <= 0) return;
  state.hearts--;
  state.shake = 0.35;
  renderHearts(true);
}

function endGame(cleared: boolean) {
  if (state.phase !== 'play') return;
  state.phase = 'result';
  setBoost(false);
  hide('hud');
  const acc = state.asked ? Math.round((state.correct / state.asked) * 100) : 0;
  const stars = !cleared ? 0 : acc >= 95 ? 3 : acc >= 75 ? 2 : 1;
  if (!stage.review) progress.stars[stage.index] = Math.max(progress.stars[stage.index] ?? 0, stars);
  progress.coins += state.coins; // coins add up per word book
  saveProgress(progress);
  const hasNext = !stage.review && stage.index + 1 < STAGES.length;
  $('nextBtn').classList.toggle('hidden', !hasNext);
  $('resultTitle').textContent = cleared ? (stage.boss ? '보스 격파!' : '스테이지 클리어!') : '다시 도전!';
  $('rAcc').textContent = `${acc}%`;
  $('rCombo').textContent = String(state.bestCombo);
  $('rCoins').textContent = String(state.coins);
  $('rTotal').textContent = String(progress.coins);
  const review = [...new Set(state.wrongWords)];
  $('rReview').textContent = review.length ? review.join(' · ') : '없어요! 완벽해요';
  const starSvg = (on: boolean) => `<svg viewBox="0 0 24 24" class="${on ? 'on' : ''}"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21l1.5-7L2 9.3l7-.8z" fill="${on ? '#ffd23f' : '#d7e4dc'}" stroke="#1d3b2f" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
  $('stars').innerHTML = [0, 1, 2].map((i) => starSvg(i < stars)).join('');
  show('resultScreen');
  if (cleared) [523, 659, 784, 1047, 1319].forEach((f, i) => setTimeout(() => tone(f, 0.25, 'triangle', 0.12), i * 110));
}

// ---------- HUD helpers ----------
function show(id: string) { $(id).classList.remove('hidden'); }
function hide(id: string) { $(id).classList.add('hidden'); }
function updateHud() {
  const bar = $('progressFill').parentElement!;
  bar.classList.toggle('boss', !!stage.boss);
  if (stage.boss) {
    $('progressFill').style.width = `${(bossState.hp / BOSS_HP) * 100}%`;
    $('progressText').textContent = `보스 ${bossState.hp} / ${BOSS_HP}`;
    return;
  }
  const total = state.total || stage.words.length;
  $('progressFill').style.width = `${(state.asked / total) * 100}%`;
  $('progressText').textContent = `${state.asked} / ${total}`;
}
function renderHearts(justLost = false) {
  const heart = (full: boolean, lost: boolean) => `<svg viewBox="0 0 24 24" class="${lost ? 'lost' : ''}"><path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" fill="${full ? '#ff5a6e' : '#d7e4dc'}" stroke="#1d3b2f" stroke-width="2"/></svg>`;
  // 10 hearts don't fit as icons on a phone: one heart + count
  $('hearts').innerHTML = `${heart(state.hearts > 0, justLost)}<span class="heart-count num">${state.hearts}</span>`;
  $('hearts').setAttribute('aria-label', `생명 ${state.hearts}개 남음`);
}
function setCombo() {
  const el = $('combo');
  el.textContent = state.combo >= 2 ? `${state.combo} COMBO!` : '';
  el.classList.remove('pop'); void el.offsetWidth; if (state.combo >= 2) el.classList.add('pop');
}
function flash(text: string, kind: 'good' | 'bad') {
  const el = $('feedback');
  el.textContent = text;
  el.className = `feedback ${kind}`;
  void el.offsetWidth;
  el.classList.add('show');
}

// ---------- input ----------
function move(dir: -1 | 1) {
  if (state.phase !== 'play') return;
  if (state.reverse > 0) dir = (dir * -1) as -1 | 1; // the 'reverse' trap swaps left and right
  const n = state.lane + dir;
  if (n < 0 || n > 2) return;
  state.lane = n;
  tone(600 + dir * 80, 0.06, 'sine', 0.05);
}
function jump() {
  if (state.phase !== 'play' || state.y > 0.01) return;
  state.vy = JUMP_V;
  sfx.jump();
}
let runPhase = 0;
let boostK = 0; // 0..1 smoothed boost, so speed never snaps
function setBoost(on: boolean) {
  if (on && state.phase !== 'play') return;
  if (on && !state.boost) tone(500, 0.15, 'sine', 0.06, 900);
  state.boost = on;
  $('boostBtn').classList.toggle('held', on);
}
// holding left/right (keys or the on-screen arrows) keeps changing lanes until the edge
const KEY_REPEAT_MS = 200;
let sideHold = 0, sideDir = 0;
function holdSide(dir: -1 | 1) {
  if (sideDir === dir && sideHold) return;
  stopSide();
  sideDir = dir;
  move(dir);
  sideHold = window.setInterval(() => { if (state.phase === 'play') move(dir); }, KEY_REPEAT_MS);
}
function stopSide(dir?: number) {
  if (dir !== undefined && dir !== sideDir) return; // releasing the other key doesn't stop this one
  if (sideHold) clearInterval(sideHold);
  sideHold = 0; sideDir = 0;
}
const keyDir = (k: string) => (k === 'ArrowLeft' || k === 'a' ? -1 : k === 'ArrowRight' || k === 'd' ? 1 : 0);
window.addEventListener('keyup', (e) => {
  if (e.key === 'ArrowUp' || e.key === 'w') setBoost(false);
  const d = keyDir(e.key); if (d) stopSide(d);
});
window.addEventListener('blur', () => { setBoost(false); stopSide(); });
window.addEventListener('keydown', (e) => {
  if (e.repeat) return; // our own timer handles repeats at a steady rate
  const kd = keyDir(e.key);
  if (kd) { e.preventDefault(); holdSide(kd as -1 | 1); }
  else if (e.key === ' ') { e.preventDefault(); jump(); }
  else if (e.key === 'ArrowUp' || e.key === 'w') { e.preventDefault(); setBoost(true); }
  else if (e.key === 'Escape' && state.phase === 'play') pause();
});
let touchStart: { x: number; y: number } | null = null;
// mouse swipes on desktop; touch screens use the whole-screen stick below
canvas.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'touch') touchStart = { x: e.clientX, y: e.clientY }; });
canvas.addEventListener('pointerup', (e) => {
  if (!touchStart || e.pointerType === 'touch') return;
  const dx = e.clientX - touchStart.x, dy = e.clientY - touchStart.y;
  touchStart = null;
  if (Math.abs(dx) < 30 && Math.abs(dy) < 30) return;
  if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 1 : -1);
  else if (dy < 0) jump();
});
for (const [id, dir] of [['leftBtn', -1], ['rightBtn', 1]] as const) {
  const b = $(id);
  b.addEventListener('pointerdown', (e) => { try { b.setPointerCapture(e.pointerId); } catch { /* ignore */ } holdSide(dir); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((ev) => b.addEventListener(ev, () => stopSide(dir)));
}
$('jumpBtn').addEventListener('pointerdown', jump);
{
  // joystick: push left/right = one lane, keep holding = keep moving every REPEAT_MS until the edge;
  // diagonal up-left/up-right = the same while running faster;
  // quick flick up (released within TAP_MS) = jump, hold up longer = boost
  const jog = $('jog'), knob = $('jogKnob');
  const R = 46, TRIG = 26, CENTER = 14, SIDE = 18;
  const DIAG_MIN = 25, UP_MIN = 65; // degrees above horizontal
  let axis: 'none' | 'h' | 'v' = 'none';
  let holdDir = 0;
  const REPEAT_MS = 200, TAP_MS = 250;
  let upSince = 0, upTimer = 0, upSteered = false;
  const upEnd = () => {
    if (!upSince) return;
    if (upTimer) { clearTimeout(upTimer); upTimer = 0; if (!upSteered) jump(); } // short flick → jump
    upTimer = 0; upSteered = false;
    upSince = 0;
    setBoost(false);
  };
  let cx = 0, cy = 0, armed = true, active = false;
  let holdTimer = 0;
  const stopHold = () => { if (holdTimer) { clearInterval(holdTimer); holdTimer = 0; } };
  const startHold = (dir: -1 | 1) => {
    stopHold();
    move(dir);
    holdTimer = window.setInterval(() => { if (state.phase === 'play') move(dir); }, REPEAT_MS);
  };
  const reset = () => {
    active = false; armed = true; axis = 'none'; holdDir = 0; stickPointer = -1;
    stopHold();
    upEnd();
    knob.style.transform = '';
    jog.classList.remove('active');
    setBoost(false);
  };
  let stickPointer = -1;
  jog.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    const r = jog.getBoundingClientRect();
    cx = r.left + r.width / 2; cy = r.top + r.height / 2;
    active = true; stickPointer = e.pointerId; jog.classList.add('active');
    try { jog.setPointerCapture(e.pointerId); } catch { /* keep working without capture */ }
  });
  // phones: the whole screen is the stick — wherever the finger lands becomes the centre
  canvas.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'touch' || active || state.phase !== 'play') return;
    e.preventDefault();
    cx = e.clientX; cy = e.clientY;
    active = true; stickPointer = e.pointerId;
    try { canvas.setPointerCapture(e.pointerId); } catch { /* keep working without capture */ }
  });
  canvas.addEventListener('pointermove', (e) => { if (e.pointerId === stickPointer) onStickMove(e); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((ev) => canvas.addEventListener(ev, (e) => {
    if ((e as PointerEvent).pointerId === stickPointer) reset();
  }));
  jog.addEventListener('pointermove', (e) => onStickMove(e));
  function onStickMove(e: PointerEvent) {
    if (!active) return;
    let dx = e.clientX - cx, dy = e.clientY - cy;
    const d = Math.hypot(dx, dy);
    if (d > R) { dx = (dx / d) * R; dy = (dy / d) * R; }
    knob.style.transform = `translate(${dx}px, ${dy}px)`;
    // Zones by angle above horizontal: < DIAG_MIN° sideways = change lane only,
    // DIAG_MIN..UP_MIN° diagonal = change lane AND run faster, > UP_MIN° straight up = jump/boost.
    // A push locks to sideways ('h') or straight up ('v') until the knob returns near the centre,
    // so sweeping sideways never triggers a jump.
    if (d < CENTER) {
      if (axis === 'h') { stopHold(); armed = true; holdDir = 0; setBoost(false); }
      if (axis === 'v') { stopHold(); armed = true; holdDir = 0; upEnd(); }
      axis = 'none';
      return;
    }
    const upDeg = (Math.atan2(-dy, Math.abs(dx)) * 180) / Math.PI; // 90 = straight up, <0 = below
    if (axis === 'none' && d > TRIG) {
      if (upDeg > UP_MIN) axis = 'v';
      else if (upDeg > -50) axis = 'h';
      else return; // pushing down: nothing to do
      if (axis === 'v') {
        upSince = performance.now();
        upTimer = window.setTimeout(() => { upTimer = 0; if (upSince) setBoost(true); }, TAP_MS); // held → boost
      }
    }
    if (axis === 'h') {
      const diag = upDeg >= DIAG_MIN && d > TRIG;
      if (diag !== state.boost) setBoost(diag);
    }
    if (axis === 'v') {
      // holding up (boosting): sliding the finger sideways still changes lanes, boost keeps going
      const dir = dx > SIDE ? 1 : dx < -SIDE ? -1 : 0;
      if (dir) {
        upSteered = true;
        if (upTimer) { clearTimeout(upTimer); upTimer = 0; setBoost(true); } // steering while up = run fast
        if (armed || dir !== holdDir) { startHold(dir); holdDir = dir; armed = false; }
      } else if (holdDir) { stopHold(); armed = true; holdDir = 0; }
    }
    if (axis === 'h') {
      const dir = dx > SIDE ? 1 : dx < -SIDE ? -1 : 0;
      if (dir && (armed || dir !== holdDir)) { startHold(dir); holdDir = dir; armed = false; }
      else if (!dir) { stopHold(); armed = true; holdDir = 0; }
    }
  }
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((ev) => jog.addEventListener(ev, reset));
}
{
  const b = $('boostBtn');
  b.addEventListener('pointerdown', (e) => { b.setPointerCapture(e.pointerId); setBoost(true); });
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((ev) => b.addEventListener(ev, () => setBoost(false)));
  b.addEventListener('contextmenu', (e) => e.preventDefault());
}
$('speakBtn').addEventListener('click', () => { unlockSpeech(); if (state.gate) say(state.gate.answer, reverse ? 'en' : 'ko'); });

function pause() { setBoost(false); stopSide(); state.phase = 'pause'; show('pauseScreen'); }
$('pauseBtn').addEventListener('click', pause);
// ---------- word level (elementary / middle / high) ----------
function paintLevel() {
  const name = LEVELS.find((l) => l.id === currentLevel())!.name;
  const normal = STAGES.filter((x) => !x.boss).length, bosses = STAGES.length - normal;
  $('levelChip').textContent = `${name} 필수 영단어 ${ALL_WORDS.length}개 · ${normal}개 스테이지 + 보스 ${bosses}`;
  $('levelCoins').textContent = `${name} 누적 코인 ${progress.coins}`;
  $('levelRow').querySelectorAll<HTMLElement>('button').forEach((b) => b.classList.toggle('on', b.dataset.level === currentLevel()));
}
$('levelRow').innerHTML = LEVELS.map((l) => `<button class="level-btn" data-level="${l.id}">${l.name}</button>`).join('');
/** switch the active word set (shared by the title screen and the word book) */
function switchLevel(l: Level) {
  setLevel(l);
  localStorage.setItem(LEVEL_KEY, currentLevel());
  progress = loadProgress();
  stage = STAGES[0];
  paintLevel();
}
$('levelRow').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('.level-btn');
  if (!b) return;
  switchLevel(b.dataset.level as Level);
});
paintLevel();

// ---------- play speed buttons (1..5) ----------
function paintSpeed() {
  $('speedRow').querySelectorAll<HTMLElement>('.speed-btn').forEach((b) => {
    const on = Number(b.dataset.speed) === speedLevel;
    b.classList.toggle('on', on);
    b.setAttribute('aria-pressed', String(on));
  });
}
$('speedRow').innerHTML = '<span class="speed-label">속도</span>'
  + SPEED_MULT.map((_, i) => `<button class="level-btn speed-btn" data-speed="${i + 1}" aria-label="속도 ${i + 1}단계">${i + 1}</button>`).join('');
$('speedRow').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('.speed-btn');
  if (!b) return;
  speedLevel = Number(b.dataset.speed);
  localStorage.setItem(SPEED_KEY, String(speedLevel));
  paintSpeed();
});
paintSpeed();

// ---------- story books (public/books/NN/<page>.webp, rendered from the picture-book PDFs) ----------
let book = BOOKS[0], bookPage = 0;
$('shelf').innerHTML = BOOKS.map((b) => `<button class="book" data-n="${b.n}"><span class="book-no num">${b.n}</span><b>${b.en}</b><small>${b.ko}</small></button>`).join('');
function paintBook() {
  const img = $('readerImg') as HTMLImageElement;
  img.src = `./books/${String(book.n).padStart(2, '0')}/${bookPage}.webp`;
  $('readerTitle').textContent = `${book.n}권 ${book.en}`;
  $('readerNo').textContent = `${bookPage + 1} / ${book.pages}`;
  ($('readerPrev') as HTMLButtonElement).disabled = bookPage === 0;
  $('readerNext').textContent = bookPage === book.pages - 1 ? '책 목록' : '다음';
}
function showShelf() { hide('readerScreen'); show('storyScreen'); }
$('storyBtn').addEventListener('click', () => { hide('titleScreen'); show('storyScreen'); });
$('shelf').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('.book');
  if (!b) return;
  book = BOOKS.find((x) => x.n === Number(b.dataset.n))!; bookPage = 0; paintBook();
  hide('storyScreen'); show('readerScreen');
});
$('readerPrev').addEventListener('click', () => { if (bookPage > 0) { bookPage--; paintBook(); } });
$('readerNext').addEventListener('click', () => { if (bookPage < book.pages - 1) { bookPage++; paintBook(); } else showShelf(); });
$('readerBack').addEventListener('click', showShelf);
$('storyClose').addEventListener('click', () => { hide('storyScreen'); show('titleScreen'); });
const modeBtn = $('modeBtn'), modeBtn2 = $('modeBtn2');
const paintMode = () => { const t = reverse ? '문제: 영어 → 문: 한국어 뜻' : '문제: 한국어 → 문: 영어 단어'; modeBtn.textContent = t; modeBtn2.textContent = t; };
paintMode();
const toggleMode = () => { reverse = !reverse; localStorage.setItem('wordforest.reverse.v1', reverse ? '1' : '0'); paintMode(); };
modeBtn.addEventListener('click', toggleMode);
modeBtn2.addEventListener('click', toggleMode);
const musicBtn = $('musicBtn');
const paintMusic = () => { musicBtn.textContent = musicEnabled() ? '🎵 배경음악 켜짐' : '🔇 배경음악 꺼짐'; };
paintMusic();
musicBtn.addEventListener('click', () => { musicToggle(); paintMusic(); });
$('resumeBtn').addEventListener('click', () => {
  unlockSpeech(); hide('pauseScreen'); state.phase = 'play'; last = performance.now(); });
// ---------- stage map ----------
const STAR = (on: boolean) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.5 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21l1.5-7L2 9.3l7-.8z" fill="${on ? '#ffd23f' : '#d7e4dc'}" stroke="#1d3b2f" stroke-width="2" stroke-linejoin="round"/></svg>`;
const CROWN = `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M3 18h18l-1.5-10-4.5 4-3-7-3 7-4.5-4z" fill="#ffd23f" stroke="#1d3b2f" stroke-width="2" stroke-linejoin="round"/></svg>`;
function renderMap() {
  const totalStars = Object.values(progress.stars).reduce((a, b) => a + b, 0);
  $('mapLearned').textContent = `${progress.learned.length} / ${ALL_WORDS.length}`;
  $('mapStars').textContent = `${totalStars} / ${STAGES.length * 3}`;
  const chapters: Stage[][] = [];
  for (const s of STAGES) {
    const last = chapters[chapters.length - 1];
    if (last && last[0].topic === s.topic) last.push(s); else chapters.push([s]);
  }
  let current = -1;
  $('mapList').innerHTML = chapters.map((ch, ci) => `
    <section class="chapter">
      <h3><span class="ch-no">${ci + 1}장</span>${ch[0].chapter}</h3>
      <div class="stage-row">${ch.map((s) => {
        // every stage is open: the map shows memorized/total and missed words, and play uses the words that are not memorized plus the missed ones
        const st = progress.stars[s.index] ?? 0;
        const { total, known, wrong, todo } = stageStats(s.words, progress);
        const done = todo === 0; // all memorized and none missed: nothing left to practise
        const isCurrent = !done && st === 0 && current < 0;
        if (isCurrent) current = s.index;
        const head = done ? '모두 외웠어요 ✓' : s.boss ? (BOSSES[s.bossKey ?? s.topic]?.name ?? '') : s.words.slice(0, 3).map((w) => w.word).join(' · ') + ' …';
        const label = s.boss ? '보스' : String(STAGES.slice(0, s.index + 1).filter((x) => !x.boss).length);
        return `<button class="stage-btn ${s.boss ? 'boss' : ''} ${done ? 'mastered' : ''} ${isCurrent ? 'current' : ''}" data-stage="${s.index}" ${done ? 'disabled' : ''}
          aria-label="${s.boss ? '보스전' : `${label}번 스테이지`} ${s.chapter}, 암기 ${known}/${total}, 틀린 단어 ${wrong}개">
          <span class="stage-no num">${s.boss ? CROWN + label : label}</span>
          <span class="stage-stars">${[0, 1, 2].map((i) => STAR(i < st)).join('')}</span>
          <span class="stage-words">${head}<br><span class="stage-count">암기 ${known}/${total} · <b class="${wrong ? 'bad' : ''}">틀림 ${wrong}</b></span></span>
        </button>`;
      }).join('')}</div>
    </section>`).join('');
  const cur = $('mapList').querySelector<HTMLElement>('.current');
  requestAnimationFrame(() => cur?.scrollIntoView({ block: 'center' }));
}
function paintReview() {
  const n = progress.wrong.length;
  const b = $('reviewBtn') as HTMLButtonElement;
  b.disabled = n === 0;
  b.textContent = n ? `틀린 단어 복습 (${n}개)` : '틀린 단어가 아직 없어요';
}
// ---------- word book: mark words as memorized (they are skipped in stages) ----------
let wbFilter: 'all' | 'todo' | 'known' | 'wrong' = 'all';
let wbQuery = '';
let wbPage = 0;
let wbRows: WordItem[] = []; // words shown on the current page
let wbShowEx = false; // "예문 보기": show every example sentence on the page
let wbFrom: 'map' | 'title' = 'map'; // where the word book was opened from (the close button goes back there)
function renderWordBook() {
  const known = new Set(progress.known), wrong = new Set(progress.wrong);
  const q = wbQuery.trim().toLowerCase();
  const match = (w: WordItem) => {
    if (wbFilter === 'known' && !known.has(w.word)) return false;
    if (wbFilter === 'todo' && known.has(w.word)) return false;
    if (wbFilter === 'wrong' && !wrong.has(w.word)) return false;
    return !q || w.word.toLowerCase().includes(q) || w.meaning.includes(q);
  };
  // one page per stage (boss fights only repeat these words); pages with no match are skipped
  const normal = STAGES.filter((x) => !x.boss);
  const pages = normal.map((st, i) => ({ st, no: i + 1, rows: st.words.filter(match) })).filter((p) => p.rows.length);
  wbPage = Math.max(0, Math.min(wbPage, pages.length - 1));
  const cur = pages[wbPage];
  wbRows = cur?.rows ?? [];
  $('wbCount').textContent = `외운 단어 ${progress.known.length} / ${ALL_WORDS.length}`;
  $('wbStageTitle').textContent = cur ? (cur.st.label ? `${cur.st.label} · ${cur.st.words.length}단어` : `${cur.no}번 스테이지 · ${cur.st.chapter}`) : '';
  $('wbPageNo').textContent = cur ? `${wbPage + 1} / ${pages.length}` : '0 / 0';
  const allKnown = wbRows.length > 0 && wbRows.every((w) => known.has(w.word));
  const allBtn = $('wbAll') as HTMLButtonElement;
  allBtn.disabled = !wbRows.length;
  allBtn.textContent = allKnown ? '모두 해제' : '모두 외움';
  ($('wbPrev') as HTMLButtonElement).disabled = wbPage === 0;
  ($('wbNext') as HTMLButtonElement).disabled = wbPage >= pages.length - 1;
  $('wbList').scrollTop = 0;
  const lv = currentLevel();
  $('wbList').classList.toggle('one-col', lv === 'vh'); // word + pronunciation + meaning need the full width
  const withEx = hasExamples(lv); // example sentences exist for the elementary and Harry Potter lists only
  const exBtn = $('wbEx') as HTMLButtonElement;
  exBtn.hidden = !withEx;
  exBtn.textContent = wbShowEx ? '예문 닫기' : '예문 보기';
  exBtn.setAttribute('aria-pressed', String(wbShowEx));
  document.querySelectorAll<HTMLElement>('#wbLevels button').forEach((b) => b.classList.toggle('on', b.dataset.level === lv));
  $('wbList').innerHTML = wbRows.map((w) => {
    const ex = withEx ? exampleFor(w.word, lv) : undefined;
    return `<label class="wb-row ${known.has(w.word) ? 'known' : ''} ${w.ipa ? 'has-ipa' : ''}">
    <input type="checkbox" data-w="${w.word}" ${known.has(w.word) ? 'checked' : ''}>
    <b>${w.word}</b>${lv === 'vh' ? `<button type="button" class="wb-play" data-play="${w.word}" aria-label="${w.word} 발음 듣기">▶</button>` : ''}${w.ipa ? `<small class="ipa">${w.ipa}</small>` : ''}<span>${w.meaning}</span>${wrong.has(w.word) ? '<i>틀림</i>' : ''}${ex ? `<button type="button" class="wb-ex ${wbShowEx ? 'on' : ''}" data-ex="${w.word}" aria-expanded="${wbShowEx}">예문</button>` : ''}</label>`
      + (ex ? `<div class="wb-exbox" data-for="${w.word}" ${wbShowEx ? '' : 'hidden'}><p class="en" data-say="${w.word}">${ex.en}</p><p class="ko">${ex.ko}</p></div>` : '');
  }).join('')
    + (wbRows.length ? '' : '<p class="wb-more">해당하는 단어가 없어요.</p>');
  document.querySelectorAll<HTMLElement>('#wbTabs button').forEach((b) => b.classList.toggle('on', b.dataset.f === wbFilter));
}
$('wbAll').addEventListener('click', () => {
  const known = new Set(progress.known);
  const mark = !wbRows.every((w) => known.has(w.word));
  wbRows.forEach((w) => (mark ? known.add(w.word) : known.delete(w.word)));
  progress.known = [...known];
  saveProgress(progress);
  const keep = wbPage;
  renderWordBook(); // a filtered tab may now be empty on this page: stay on a valid page
  wbPage = Math.min(keep, wbPage);
});
$('wbList').addEventListener('click', (e) => {
  const t = e.target as HTMLElement;
  const play = t.closest<HTMLElement>('.wb-play');
  if (play) { // hear the word (recorded clip; the device voice if the clip is missing)
    e.preventDefault();
    const item = wbRows.find((x) => x.word === play.dataset.play);
    if (item) { unlockSpeech(); void say(item, 'en'); }
    return;
  }
  const btn = t.closest<HTMLElement>('.wb-ex');
  if (btn) { // toggle the example sentence under this word
    e.preventDefault();
    const box = $('wbList').querySelector<HTMLElement>(`.wb-exbox[data-for="${btn.dataset.ex}"]`);
    if (!box) return;
    box.hidden = !box.hidden;
    btn.setAttribute('aria-expanded', String(!box.hidden));
    btn.classList.toggle('on', !box.hidden);
    return;
  }
  const en = t.closest<HTMLElement>('.wb-exbox .en'); // tap the English sentence to hear it
  if (en) { unlockSpeech(); speak(en.textContent ?? '', 'en'); }
});
$('wbList').addEventListener('change', (e) => {
  const input = e.target as HTMLInputElement;
  const w = input.dataset.w;
  if (!w) return;
  progress.known = progress.known.filter((x) => x !== w);
  if (input.checked) progress.known.push(w);
  saveProgress(progress);
  input.closest('label')!.classList.toggle('known', input.checked);
  $('wbCount').textContent = `외운 단어 ${progress.known.length} / ${ALL_WORDS.length}`;
  const kn = new Set(progress.known);
  $('wbAll').textContent = wbRows.every((w) => kn.has(w.word)) ? '모두 해제' : '모두 외움';
});
$('wbTabs').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('button');
  if (b) { wbFilter = b.dataset.f as typeof wbFilter; wbPage = 0; renderWordBook(); }
});
$('wbSearch').addEventListener('input', (e) => { wbQuery = (e.target as HTMLInputElement).value; wbPage = 0; renderWordBook(); });
$('wbPrev').addEventListener('click', () => { wbPage--; renderWordBook(); });
$('wbNext').addEventListener('click', () => { wbPage++; renderWordBook(); });
$('wbEx').addEventListener('click', () => { // open / close all example sentences at once
  wbShowEx = !wbShowEx;
  $('wbList').querySelectorAll<HTMLElement>('.wb-exbox').forEach((b) => { b.hidden = !wbShowEx; });
  $('wbList').querySelectorAll<HTMLElement>('.wb-ex').forEach((b) => { b.classList.toggle('on', wbShowEx); b.setAttribute('aria-expanded', String(wbShowEx)); });
  $('wbEx').textContent = wbShowEx ? '예문 닫기' : '예문 보기';
  $('wbEx').setAttribute('aria-pressed', String(wbShowEx));
});
$('wbLevels').innerHTML = LEVELS.map((l) => `<button data-level="${l.id}">${l.name}</button>`).join('');
$('wbLevels').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLElement>('button');
  if (!b || b.dataset.level === currentLevel()) return;
  switchLevel(b.dataset.level as Level);
  wbPage = 0;
  renderWordBook();
});
$('wordBookBtn').addEventListener('click', () => { wbFrom = 'map'; wbPage = 0; hide('mapScreen'); renderWordBook(); show('wordBook'); });
$('wbTitleBtn').addEventListener('click', () => { wbFrom = 'title'; wbPage = 0; hide('titleScreen'); renderWordBook(); show('wordBook'); });
$('wbClose').addEventListener('click', () => { hide('wordBook'); if (wbFrom === 'title') show('titleScreen'); else openMap(); });
$('reviewBtn').addEventListener('click', () => { unlockSpeech(); startGame({ review: true } as Stage); });
$('mapList').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('.stage-btn');
  if (b && !b.disabled) { unlockSpeech(); startGame(STAGES[Number(b.dataset.stage)]); }
});
// leaving a run early (quit, or closing the page) still banks the coins collected so far
function bankUnfinishedCoins() {
  if ((state.phase === 'play' || state.phase === 'pause') && state.coins > 0) { progress.coins += state.coins; state.coins = 0; saveProgress(progress); }
}
window.addEventListener('pagehide', bankUnfinishedCoins);
function openMap() {
  bankUnfinishedCoins();
  clearWorld(); setBoost(false); resetBoss(false);
  state.phase = 'title';
  ['pauseScreen', 'resultScreen', 'hud', 'titleScreen'].forEach(hide);
  renderMap(); paintReview(); show('mapScreen');
}
$('quitBtn').addEventListener('click', openMap);
$('homeBtn').addEventListener('click', openMap);
// ---------- character select ----------
let thumbs: Record<string, string> | null = null;
async function characterThumbs(): Promise<Record<string, string>> {
  if (thumbs) return thumbs;
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  r.setSize(180, 200);
  const sc = new THREE.Scene();
  sc.add(new THREE.HemisphereLight(0xffffff, 0x88aa99, 2));
  const dl = new THREE.DirectionalLight(0xffffff, 1.6); dl.position.set(2, 4, 5); sc.add(dl);
  const cam = new THREE.PerspectiveCamera(30, 180 / 200, 0.1, 50);
  cam.position.set(0, 1.7, 6.2); cam.lookAt(0, 1.45, 0);
  const out: Record<string, string> = {};
  for (const c of CHARACTERS) {
    const m = c.build();
    m.rotation.y = -0.35;
    sc.add(m);
    await r.compileAsync(sc, cam); // shaders compile in parallel; wait or parts render blank
    r.render(sc, cam);
    out[c.id] = r.domElement.toDataURL();
    sc.remove(m);
  }
  r.dispose();
  thumbs = out;
  return out;
}
async function openCharacters() {
  hide('titleScreen'); show('charScreen');
  if (!thumbs) $('charList').innerHTML = '<p>캐릭터를 불러오는 중…</p>';
  const t = await characterThumbs();
  $('charList').innerHTML = CHARACTERS.map((c) => `
    <button class="char-card ${c.id === characterId ? 'picked' : ''}" data-char="${c.id}" aria-pressed="${c.id === characterId}">
      <img src="${t[c.id]}" alt="" width="180" height="200">
      <b>${c.name}</b><span>${c.desc}</span>
    </button>`).join('');
}
$('charList').addEventListener('click', (e) => {
  const b = (e.target as HTMLElement).closest<HTMLButtonElement>('.char-card');
  if (!b) return;
  setCharacter(b.dataset.char!);
  updateProfile(currentProfile().id, { character: characterId });
  $('charList').querySelectorAll('.char-card').forEach((x) => { x.classList.toggle('picked', x === b); x.setAttribute('aria-pressed', String(x === b)); });
  tone(660, 0.1, 'triangle', 0.08);
  updateCharButton();
});
function updateCharButton() { $('charBtnName').textContent = CHARACTERS.find((c) => c.id === characterId)!.name; }
updateCharButton();
$('charBtn').addEventListener('click', openCharacters);

// ---------- player profiles ----------
const esc = (t: string) => t.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
function updateProfileButton() { $('profileBtnName').textContent = currentProfile().name; }
updateProfileButton();
function switchProfile(id: string) {
  selectProfile(id);
  const p = currentProfile();
  useProfileProgress(p.id);
  progress = loadProgress();
  setCharacter(p.character);
  updateCharButton();
  updateProfileButton();
}
async function renderProfiles() {
  const t = await characterThumbs();
  const cur = currentProfile().id;
  const all = listProfiles();
  $('profileList').innerHTML = all.map((p) => {
    const pr = loadProgress(p.id);
    const stars = Object.values(pr.stars).reduce((a, b) => a + b, 0);
    return `<div class="profile-card ${p.id === cur ? 'picked' : ''}">
      <button class="profile-pick" data-pick="${p.id}" aria-pressed="${p.id === cur}">
        <img src="${t[p.character] ?? t.fox}" alt="" width="180" height="200">
        <b>${esc(p.name)}</b>
        <span>단어 ${pr.learned.length} · 별 ${stars}</span>
      </button>
      ${all.length > 1 ? `<button class="profile-del" data-del="${p.id}" aria-label="${esc(p.name)} 삭제">×</button>` : ''}
    </div>`;
  }).join('') + (all.length < MAX_PROFILES ? `<button class="profile-add" id="profileAddBtn"><span>+</span>새 프로필</button>` : '');
}
async function openProfiles() {
  hide('titleScreen'); show('profileScreen');
  hide('profileForm');
  if (!document.querySelector('.profile-card')) $('profileList').innerHTML = '<p>불러오는 중…</p>';
  await renderProfiles();
}
$('profileBtn').addEventListener('click', openProfiles);
$('profileDoneBtn').addEventListener('click', () => { hide('profileScreen'); show('titleScreen'); });
$('profileList').addEventListener('click', async (e) => {
  const el = e.target as HTMLElement;
  const pick = el.closest<HTMLElement>('[data-pick]');
  const del = el.closest<HTMLElement>('[data-del]');
  if (del) {
    const p = listProfiles().find((x) => x.id === del.dataset.del);
    if (p && confirm(`'${p.name}' 프로필과 기록을 모두 지울까요? 되돌릴 수 없어요.`) && removeProfile(p.id)) {
      deleteProgress(p.id);
      switchProfile(currentProfile().id);
      await renderProfiles();
    }
    return;
  }
  if (pick) { switchProfile(pick.dataset.pick!); tone(660, 0.1, 'triangle', 0.08); await renderProfiles(); return; }
  if (el.closest('#profileAddBtn')) {
    show('profileForm');
    const input = $<HTMLInputElement>('profileName');
    input.value = '';
    input.focus();
  }
});
$('profileForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = $<HTMLInputElement>('profileName').value;
  const p = addProfile(name, 'fox');
  if (!p) return;
  switchProfile(p.id);
  hide('profileForm');
  await renderProfiles();
});
$('profileCancelBtn').addEventListener('click', () => hide('profileForm'));
$('charDoneBtn').addEventListener('click', () => { hide('charScreen'); show('titleScreen'); });

$('mapBackBtn').addEventListener('click', () => { hide('mapScreen'); paintLevel(); show('titleScreen'); });
$('retryBtn').addEventListener('click', () => { unlockSpeech(); startGame(stage); });
$('nextBtn').addEventListener('click', () => { unlockSpeech(); startGame(STAGES[stage.index + 1]); });
$('startBtn').addEventListener('click', async () => {
  unlockSpeech();
  actx ??= new AudioContext();
  if (actx.state === 'suspended') await actx.resume();
  musicInit(actx);
  await Promise.all(['500 80px Fredoka', '700 80px Fredoka'].map((f) => document.fonts.load(f))).catch(() => undefined);
  openMap();
});

// ---------- loop ----------
// limb swing direction per part name (fox legs / human legs & arms)
const SWING: Record<string, number> = { legFL: 1, legBR: 1, legFR: -1, legBL: -1, legL: 1, legR: -1, armL: -1, armR: 1 };
// the question is printed on a balloon; the runner holds its string
const BALLOON_COLORS = ['#ff9aa8', '#ffd166', '#8fe3c6', '#9ecbff', '#c9a7ff', '#ffb38a'];
const handPos = new THREE.Vector3();
let bubBox: THREE.Box3 | null = null, bubW = 0, bubH = 0;
// while flying the character turns see-through so the gate words behind it stay readable
function setGhost(on: boolean) {
  if (on === ghosted) return;
  ghosted = on;
  if (on) {
    [foxBody, wings].forEach((root) => root.traverse((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh || m.userData.noGhost) return;
      ghostOrig.set(m, m.material);
      const clone = (mat: THREE.Material) => { const c = mat.clone(); c.transparent = true; c.opacity = 0.32; c.depthWrite = false; return c; };
      m.material = Array.isArray(m.material) ? m.material.map(clone) : clone(m.material);
    }));
  } else {
    ghostOrig.forEach((orig, m) => {
      [m.material].flat().forEach((c) => c.dispose()); // the clones (materials are cached elsewhere, so restore, don't edit)
      m.material = orig;
    });
    ghostOrig.clear();
  }
}
let balloonLean = 0; // 0..1 how far the balloon is blown back
let balloonOn = false; // read by the run animation: raise the arm while holding the string
function placeBubble() {
  const bub = $('bubble'), face = $('balloonFace'), str = $('balloonString');
  const show = state.phase === 'play' && !!state.gate && !state.gate.resolved;
  bub.classList.toggle('hidden', !show);
  str.classList.toggle('hidden', !show);
  balloonOn = show;
  if (!show) return;
  if (!bubBox) { bubBox = new THREE.Box3().setFromObject(foxBody); bubW = face.offsetWidth; bubH = face.offsetHeight; } // measured once per question
  // the string is tied to the ring on top of the backpack
  if (backpack) { backpack.getWorldPosition(handPos); handPos.y += 0.5 * backpack.scale.y; }
  else handPos.set(state.x, state.y + (bubBox.max.y - bubBox.min.y) * 0.7, 0);
  handPos.project(camera);
  const w = window.innerWidth, h = window.innerHeight;
  const hx = (handPos.x * 0.5 + 0.5) * w, hy = (-handPos.y * 0.5 + 0.5) * h;
  const t = state.time;
  // running fast blows the balloon back: it sinks toward the pack, flattens, tilts and flutters
  const leanTarget = Math.min(1, boostK * 0.9 + Math.max(0, state.speed - 14) / 40);
  balloonLean += (leanTarget - balloonLean) * 0.12;
  const lean = balloonLean;
  const len = Math.min(120, Math.max(70, h * 0.11)) * (1 - 0.45 * lean); // short string: the balloon rides low beside the runner, below the gate signs
  let kx = hx + (30 - 14 * lean) + Math.sin(t * 1.7) * (6 + 3 * lean) + Math.sin(t * 19) * 2 * lean;
  kx = Math.max(bubW / 2 + 8, Math.min(kx, w - bubW / 2 - 8)); // stay on screen on narrow phones
  const ky = hy - len + Math.sin(t * 2.3) * 5 + Math.sin(t * 23) * 2.5 * lean;
  bub.style.transform = `translate(${kx.toFixed(1)}px, ${ky.toFixed(1)}px) translate(-50%, -100%)`;
  face.style.rotate = `${(Math.sin(t * 1.7 + 1) * 4 + lean * (12 + Math.sin(t * 17) * 4)).toFixed(2)}deg`; // on the inner face: individual rotate/scale props would act on the position translate too
  face.style.transform = `scale(${(1 + 0.1 * lean).toFixed(3)}, ${(1 - 0.12 * lean).toFixed(3)})`; // squashed by the wind
  // a slack string that curves a little between the hand and the knot (trailing farther when fast)
  const cx = (hx + kx) / 2 + Math.sin(t * 3) * 8 + 10 + lean * 14, cy = (hy + ky) / 2 + lean * 16;
  str.firstElementChild!.setAttribute('d', `M ${hx.toFixed(1)} ${hy.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${kx.toFixed(1)} ${(ky + 13).toFixed(1)}`);
  void bubH;
}
let baseFov = 55;
function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  baseFov = w / h < 1 ? 72 : 55; // portrait phones see more of the road
  camera.fov = baseFov;
  camera.updateProjectionMatrix();
}
window.addEventListener('resize', resize);
resize();

let last = performance.now();
let dtAvg = 0;
function tick(now: number) {
  requestAnimationFrame(tick);
  const raw = Math.min(0.05, (now - last) / 1000);
  last = now;
  dtAvg = dtAvg ? dtAvg + (raw - dtAvg) * 0.35 : raw; // smooth uneven frame times: motion stays even
  const dt = state.warm > 0 ? 0 : dtAvg;
  if (state.warm > 0) state.warm -= raw;
  step(dt);
  renderer.render(scene, camera);
  placeBubble();
}
if (import.meta.env.DEV) {
  // dev-only: advance the simulation without relying on rAF timing
  Object.assign(window, {
    __step: (sec: number) => { for (let t = 0; t < sec; t += 1 / 60) step(1 / 60); },
    __state: state,
  });
}
function step(dt: number) {
  state.time += dt;
  const playing = state.phase === 'play';
  musicPlay(playing || state.phase === 'pause', !!stage?.boss);
  state.ramp = Math.min(1, state.ramp + dt / 1.4);
  boostK += (((state.boost || state.turbo > 0) && playing ? 1 : 0) - boostK) * Math.min(1, dt * 5); // ease in/out of the boost
  const speed = playing ? state.speed * (1 + (BOOST - 1) * boostK) * (0.35 + 0.65 * state.ramp) : state.phase === 'title' ? 8 : 0;
  const dz = speed * dt;

  // scroll ground & scenery
  roadTex.offset.y += dz / 10;
  for (const s of scenery) {
    s.position.z += dz;
    if (s.position.z > 12) placeScenery(s, s.position.z - 135);
  }
  updateWeather(dt, dz);
  updateBoss(dt);
  clouds.forEach((c) => { c.position.x += dt * 0.6; if (c.position.x > 70) c.position.x = -70; });

  if (playing) {
    state.distance += dz;
    // spawn
    const bossDown = stage.boss && bossState.hp <= 0;
    if (!state.gate && (state.queue.length || stage.boss) && state.hearts > 0 && !bossDown) {
      state.nextSpawnIn -= dt;
      if (state.nextSpawnIn <= 0) spawnSegment();
    }
    // gates
    if (state.gate) {
      state.gate.group.position.z += dz;
      // signs are drawn larger (and spread apart) while far away, shrinking to normal as they arrive
      const far = THREE.MathUtils.clamp((-state.gate.group.position.z - 14) / 55, 0, 1);
      const sc = 1 + 2.0 * far;
      for (const pnl of state.gate.panels) {
        pnl.scale.setScalar(sc);
        pnl.position.x = LANES[pnl.userData.lane] * sc;
        pnl.position.y = 2.9 + (sc - 1) * 0.45;
      }
      if (state.gate.group.position.z >= 0 && !state.gate.resolved) resolveGate(state.gate);
    }
    state.oldGates = state.oldGates.filter((g) => {
      g.group.position.z += dz;
      if (g.group.position.z > 15) { scene.remove(g.group); return false; }
      return true;
    });
    // devices
    state.invuln = Math.max(0, state.invuln - dt);
    state.magnet = Math.max(0, state.magnet - dt);
    state.turbo = Math.max(0, state.turbo - dt);
    state.reverse = Math.max(0, state.reverse - dt);
    const wasFlying = state.fly > 0;
    state.fly = Math.max(0, state.fly - dt);
    if (wasFlying && state.fly === 0) state.invuln = Math.max(state.invuln, 1.2); // safe landing
    state.double = Math.max(0, state.double - dt);
    for (const t of state.things) {
      const m = t.mesh;
      m.position.z += dz;
      if (t.kind === 'coin') m.rotation.z += dt * 4;
      else if (t.kind === 'gem' || t.kind === 'power' || t.kind === 'heart') { const sp = m.getObjectByName('spinY'); if (sp) sp.rotation.y += dt * 3; }
      else if (t.kind === 'sweep') {
        m.position.x = Math.sin(state.time * 1.6 + (t.phase ?? 0)) * LANES[2];
        t.lane = Math.round(m.position.x / LANES[2]) + 1;
      }
      if (t.kind === 'ghost' || t.kind === 'sweep') {
        if (theme.motion === 'float') m.position.y = Math.sin(state.time * 4 + t.lane) * 0.15;
        else if (theme.motion === 'roll') { const sp = m.getObjectByName('spin'); if (sp) sp.rotation.x -= dt * speed * 0.9; }
      }
      if (!t.alive) continue;
      const pz = m.position.z;
      // magnet pulls nearby coins and gems in
      // flying acts as a long-range magnet: every coin on the ground flies up to the runner
      if ((state.magnet > 0 || state.fly > 0) && (t.kind === 'coin' || t.kind === 'gem') && pz > (state.fly > 0 ? -60 : -16) && pz < 1.5) {
        const k = Math.min(1, dt * 9);
        m.position.x += (state.x - m.position.x) * k;
        m.position.y += (state.y + 0.9 - m.position.y) * k;
        m.position.z += (0 - pz) * k;
        if (m.position.distanceTo(new THREE.Vector3(state.x, state.y + 0.9, 0)) < 1) collect(t);
        continue;
      }
      if (Math.abs(pz) > 0.9 || t.lane !== state.lane) continue;
      const footY = state.y;
      switch (t.kind) {
        case 'coin': case 'gem':
          // on a pad launch the coins sit on the flight arc: take every one in this lane
          if (state.padFlight || state.fly > 0 || Math.abs(m.position.y - (footY + 0.9)) < 1.2) collect(t);
          break;
        case 'heart':
          t.alive = false; scene.remove(m); gainHeart();
          break;
        case 'power':
          t.alive = false; scene.remove(m); grantPower(t.power!);
          break;
        case 'pad':
          if (state.fly <= 0 && footY < 0.35) { state.vy = PAD_VY; state.padFlight = true; tone(300, 0.3, 'sine', 0.12, 1200); const top = m.getObjectByName('padTop'); if (top) top.position.y = 0.95; }
          break;
        case 'wall':
          if (state.fly <= 0 && Math.abs(pz) < 0.6) hitObstacle(t, '벽');
          break;
        default: // ghost, sweep: low enough to jump over
          if (state.fly <= 0 && Math.abs(pz) < 0.7 && footY < 1.1) hitObstacle(t, theme.obstacleName);
      }
    }
    state.things = state.things.filter((t) => {
      if (t.mesh.position.z > 12 || !t.mesh.parent) { scene.remove(t.mesh); return false; }
      return true;
    });
    wings.visible = state.fly > 0;
    setGhost(state.fly > 0);
    const flap = Math.sin(state.time * 16) * 0.55;
    wings.getObjectByName('wingL')!.rotation.z = flap;
    wings.getObjectByName('wingR')!.rotation.z = -flap;
    shieldBubble.visible = state.shield;
    shieldBubble.position.set(state.x, state.y + 1.2, 0);
    renderPowers();
    $('stats').textContent = `${Math.floor(state.distance)} m · 코인 ${state.coins} (누적 ${progress.coins + state.coins})`;
  }

  // player motion
  const targetX = LANES[state.lane];
  const prevX = state.x;
  state.x += (targetX - state.x) * Math.min(1, dt * 10);
  if (playing && state.fly > 0) { // glide up to cruising height and hover
    state.vy = 0;
    state.y += (2.5 + Math.sin(state.time * 3) * 0.2 - state.y) * Math.min(1, dt * 4);
  } else if (playing) {
    state.vy -= GRAVITY * dt;
    state.y = Math.max(0, state.y + state.vy * dt);
    if (state.y === 0) { state.vy = 0; state.padFlight = false; }
  }
  player.position.set(state.x, state.y, 0);
  player.rotation.z = (state.x - prevX) * -4;
  // integrate the stride phase: state.time * speed made the legs spin wildly whenever speed changed (start, boost)
  runPhase += (speed > 0 ? speed * 0.9 : 0) * dt;
  const run = runPhase;
  foxBody.position.y = state.y > 0 ? 0 : Math.abs(Math.sin(run)) * 0.18;
  foxBody.rotation.x = state.y > 0 ? -0.25 : Math.sin(run) * 0.06;
  const air = state.y > 0;
  foxBody.children.forEach((c) => {
    const sw = SWING[c.name];
    if (sw) c.rotation.x = air ? (c.name.startsWith('arm') ? -2.4 : sw * 0.5) : sw * Math.sin(run) * (c.name.startsWith('arm') ? 0.8 : 0.9);
    else if (c.name === 'tail') c.rotation.z = Math.sin(run * 0.5) * 0.4;
  });
  player.visible = state.invuln <= 0 || Math.floor(state.time * 14) % 2 === 0;
  shadowBlob.position.x = state.x;
  shadowBlob.scale.setScalar(1 - Math.min(0.5, state.y * 0.15));

  // particles
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.life -= dt;
    p.vel.y -= 18 * dt;
    p.mesh.position.addScaledVector(p.vel, dt);
    p.mesh.position.z += dz;
    p.mesh.rotation.x += dt * 8; p.mesh.rotation.y += dt * 6;
    p.mesh.scale.setScalar(Math.max(0.01, p.life));
    if (p.life <= 0) { scene.remove(p.mesh); particles.splice(i, 1); }
  }

  // camera
  state.shake = Math.max(0, state.shake - dt);
  const sh = state.shake * 1.2;
  camera.position.set(CAM_BASE.x + state.x * 0.45 + (Math.random() - 0.5) * sh, CAM_BASE.y + (Math.random() - 0.5) * sh, CAM_BASE.z);
  // boss fights tilt the camera up so the boss shows below the question card
  camera.lookAt(state.x * 0.35, boss.visible ? 3.6 : 1.4, -8);
  // wider FOV while boosting = sense of speed
  const fovTarget = baseFov + ((state.boost || state.turbo > 0) && playing ? 12 : 0);
  if (Math.abs(camera.fov - fovTarget) > 0.05) { camera.fov += (fovTarget - camera.fov) * Math.min(1, dt * 6); camera.updateProjectionMatrix(); }
  sun.position.set(state.x + 6, 14, 6); sun.target.position.set(state.x, 0, -4);

}
requestAnimationFrame(tick);
