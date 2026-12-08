// Step 1: export the text each clip should say, from src/words.ts.
// usage: node scripts/speech-list.mjs <out.json>
import fs from 'node:fs';

const out = process.argv[2];
if (!out) throw new Error('usage: node scripts/speech-list.mjs <out.json>');
const src = fs.readFileSync(new URL('../src/words.ts', import.meta.url), 'utf8');
const raw = src.split('RAW = `')[1].split('`')[0];
// same rule as the game's spoken(): drop "(동물)" style hints and "~" placeholders
const spoken = (m) => m.replace(/\(.*?\)/g, '').replace(/~/g, '').replace(/\s+/g, ' ').trim();
const list = raw.trim().split('\n').map((line) => {
  const [word, meaning] = line.split('|');
  return { word, en: word.replace(/-/g, ' '), ko: spoken(meaning) };
});
fs.writeFileSync(out, JSON.stringify(list, null, 1), 'utf8');
console.log(`${list.length} entries → ${out}`);
