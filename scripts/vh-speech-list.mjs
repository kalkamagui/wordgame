// Step 1 for the 보카헌터 clips: export what each clip should say (private list data/work/vh-pairs.txt).
// usage: node scripts/vh-speech-list.mjs <out.json>   then tts-windows.ps1, then: node scripts/encode-mp3.mjs <wavdir> vh
import fs from 'node:fs';

const out = process.argv[2];
if (!out) throw new Error('usage: node scripts/vh-speech-list.mjs <out.json>');
const root = new URL('../', import.meta.url);

const rows = fs.readFileSync(new URL('data/work/vh-pairs.txt', root), 'utf8').split(/\r?\n/).filter(Boolean).map((l) => {
  const [, word, ko] = l.split('|');
  return { word, ko };
});

// same rules as scripts/gen-vh.mjs (meaning) and the game's spoken() (what is said)
const meaning = (s) => s.replace(/; /g, ', ');
const spokenKo = (m) => m.replace(/\(.*?\)/g, '').replace(/~/g, '').replace(/\s+/g, ' ').trim();
// make the English text easy for the voice: letters A/B, abbreviations, hyphens, brackets
const spokenEn = (w) => w
  .replace(/\(also\)/g, 'also')
  .replace(/\bA\b/g, 'ay').replace(/\bB\b/g, 'bee')
  .replace(/^Mr\.$/, 'mister').replace(/^Ms\.$/, 'miz')
  .replace(/-/g, ' ')
  .replace(/\s+/g, ' ').trim();

const seen = new Set();
const list = rows.filter((r) => !seen.has(r.word) && seen.add(r.word)).map((r) => ({ word: r.word, en: spokenEn(r.word), ko: spokenKo(meaning(r.ko)) }));
fs.writeFileSync(out, JSON.stringify(list, null, 1), 'utf8');
console.log(`${list.length} entries -> ${out}`);
