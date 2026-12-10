// Step 3: trim silence and encode the WAVs to small mono MP3s in public/audio/{en,ko}/<word>.mp3.
// usage: node scripts/encode-mp3.mjs <wavdir> [subdir]   (subdir e.g. "vh" writes public/audio/vh/{en,ko}/ instead)
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const wavDir = process.argv[2];
if (!wavDir) throw new Error('usage: node scripts/encode-mp3.mjs <wavdir>');
const sub = process.argv[3];
const outDir = new URL(sub ? `../public/audio/${sub}/` : '../public/audio/', import.meta.url);

// lamejs' CommonJS entry is broken on Node; its prebuilt browser bundle works in a sandbox
const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(new URL('../node_modules/lamejs/lame.all.js', import.meta.url), 'utf8') + ';this.lamejs = lamejs;', ctx);
const { Mp3Encoder } = ctx.lamejs;

function readWav(file) {
  const b = fs.readFileSync(file);
  let p = 12, rate = 22050, data = null;
  while (p < b.length - 8) {
    const id = b.toString('ascii', p, p + 4), size = b.readUInt32LE(p + 4);
    if (id === 'fmt ') rate = b.readUInt32LE(p + 12);
    if (id === 'data') data = new Int16Array(b.buffer.slice(b.byteOffset + p + 8, b.byteOffset + p + 8 + size));
    p += 8 + size + (size % 2);
  }
  return { rate, data };
}

function trim(pcm, rate) {
  const th = 400, pad = Math.round(rate * 0.04);
  let a = 0, z = pcm.length - 1;
  while (a < z && Math.abs(pcm[a]) < th) a++;
  while (z > a && Math.abs(pcm[z]) < th) z--;
  return pcm.slice(Math.max(0, a - pad), Math.min(pcm.length, z + pad));
}

function encode(pcm, rate) {
  const enc = new Mp3Encoder(1, rate, 40);
  const parts = [];
  for (let i = 0; i < pcm.length; i += 1152) {
    const buf = enc.encodeBuffer(pcm.subarray(i, i + 1152));
    if (buf.length) parts.push(Buffer.from(buf));
  }
  const end = enc.flush();
  if (end.length) parts.push(Buffer.from(end));
  return Buffer.concat(parts);
}

let count = 0, bytes = 0;
for (const lang of ['en', 'ko']) {
  const dir = new URL(`${lang}/`, outDir);
  fs.mkdirSync(dir, { recursive: true });
  for (const f of fs.readdirSync(path.join(wavDir, lang))) {
    if (!f.endsWith('.wav')) continue;
    const { rate, data } = readWav(path.join(wavDir, lang, f));
    const mp3 = encode(trim(data, rate), rate);
    fs.writeFileSync(new URL(f.replace(/\.wav$/, '.mp3'), dir), mp3);
    count++; bytes += mp3.length;
  }
}
// 0.2 s of silence, used to unlock audio playback on phones inside a tap
if (!sub) fs.writeFileSync(new URL('silence.mp3', outDir), encode(new Int16Array(4410), 22050));
console.log(`${count} clips, ${(bytes / 1024 / 1024).toFixed(1)} MB`);
