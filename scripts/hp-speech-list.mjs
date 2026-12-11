// Step 1 for the 해리포터1/2 clips: list the words that have no clip yet in public/audio/{en,ko}.
// usage: node scripts/hp-speech-list.mjs <out.json>   then tts-windows.ps1, then: node scripts/encode-mp3.mjs <wavdir>
import fs from 'node:fs';

const out = process.argv[2];
if (!out) throw new Error('usage: node scripts/hp-speech-list.mjs <out.json>');
const root = new URL('../', import.meta.url);
const raw = (f, n) => fs.readFileSync(new URL(f, root), 'utf8').match(new RegExp('export const ' + n + ' = `([\\s\\S]*?)`'))[1]
  .trim().split(/\r?\n/).map((l) => l.split('|'));
const have = (lang) => new Set(fs.readdirSync(new URL(`public/audio/${lang}/`, root)).map((f) => decodeURIComponent(f.replace(/\.mp3$/, ''))));
const en = have('en'), ko = have('ko');

// same rule as the game's spoken() (what is said for the Korean meaning)
const spokenKo = (m) => m.replace(/\(.*?\)/g, '').replace(/~/g, '').replace(/\s+/g, ' ').trim();
const spokenEn = (w) => w.replace(/-/g, ' ').replace(/\s+/g, ' ').trim();

const seen = new Set();
const list = [];
for (const [word, meaning] of [...raw('src/words-hp.ts', 'RAW_HP'), ...raw('src/words-hp2.ts', 'RAW_HP2')]) {
  if (seen.has(word) || (en.has(word) && ko.has(word))) continue;
  seen.add(word);
  list.push({ word, en: spokenEn(word), ko: spokenKo(meaning) });
}
fs.writeFileSync(out, JSON.stringify(list, null, 1), 'utf8');
console.log(`${list.length} entries -> ${out}`);
