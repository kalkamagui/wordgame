// Procedural background music (no audio files, no copyright): a bouncy chiptune loop built with WebAudio.
const KEY = 'wordforest.music.v1';
const N = (m: number) => 440 * Math.pow(2, (m - 69) / 12);
// bars of [bass root, chord tones] in MIDI
const NORMAL = { bpm: 126, bars: [[48, [60, 64, 67]], [45, [57, 60, 64]], [53, [60, 65, 69]], [43, [59, 62, 67]]] as [number, number[]][], mel: [72, 76, 79, 76, 74, 72, 69, 72] };
const BOSS = { bpm: 150, bars: [[45, [57, 60, 64]], [41, [57, 60, 65]], [43, [55, 59, 62]], [40, [56, 59, 64]]] as [number, number[]][], mel: [69, 72, 76, 72, 71, 69, 65, 68] };

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let enabled = localStorage.getItem(KEY) !== 'off';
let wanted = false;
let boss = false;
let timer = 0;
let step = 0;
let nextT = 0;

function note(f: number, t: number, dur: number, type: OscillatorType, vol: number) {
  const o = ctx!.createOscillator(), g = ctx!.createGain();
  o.type = type; o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master!);
  o.start(t); o.stop(t + dur + 0.02);
}
function schedule() {
  if (!ctx || !master) return;
  const song = boss ? BOSS : NORMAL;
  const eighth = 60 / song.bpm / 2;
  while (nextT < ctx.currentTime + 0.4) {
    const bar = Math.floor(step / 8) % 4, k = step % 8;
    const [root, chord] = song.bars[bar];
    if (k % 2 === 0) note(N(root), nextT, eighth * 1.6, 'triangle', 0.5); // bass on every beat
    note(N(chord[[0, 1, 2, 1][k % 4]] + 12), nextT, eighth * 0.9, 'square', 0.1); // arpeggio
    if (bar % 2 === 1 || boss) note(N(song.mel[k] + (bar === 3 ? 2 : 0)), nextT, eighth * 1.4, 'triangle', 0.3); // tune
    step++;
    nextT += eighth;
  }
}
function applyGain() {
  if (!ctx || !master) return;
  const on = enabled && wanted;
  master.gain.cancelScheduledValues(ctx.currentTime);
  master.gain.setTargetAtTime(on ? 0.35 : 0, ctx.currentTime, 0.25);
  if (on && !timer) { nextT = Math.max(nextT, ctx.currentTime + 0.05); timer = window.setInterval(schedule, 120); }
  if (!on && timer) { // let the fade finish, then stop scheduling
    const t = timer; timer = 0;
    setTimeout(() => { if (!timer) clearInterval(t); else clearInterval(t); }, 900);
  }
}
export function musicInit(audio: AudioContext) {
  if (ctx) return;
  ctx = audio;
  master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);
}
/** true while a stage is being played; boss = faster, darker tune */
export function musicPlay(on: boolean, isBoss = false) {
  if (on === wanted && isBoss === boss) return;
  if (isBoss !== boss) { boss = isBoss; step = 0; }
  wanted = on;
  applyGain();
}
export function musicToggle(): boolean {
  enabled = !enabled;
  localStorage.setItem(KEY, enabled ? 'on' : 'off');
  applyGain();
  return enabled;
}
export const musicEnabled = () => enabled;
