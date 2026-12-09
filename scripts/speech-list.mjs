// Step 1: export the text each clip should say, from src/words.ts.
// usage: node scripts/speech-list.mjs <out.json>
import fs from 'node:fs';

const out = process.argv[2];
if (!out) throw new Error('usage: node scripts/speech-list.mjs <out.json>');
const src = fs.readFileSync(new URL('../src/words.ts', import.meta.url), 'utf8');
const raw = ['RAW = `', 'RAW_MID = `', 'RAW_HIGH = `', 'RAW_TOEIC = `'].map((k) => src.split(k)[1].split('`')[0]).join('\n');
// same rule as the game's spoken(): drop "(동물)" style hints and "~" placeholders
const spoken = (m) => m.replace(/\(.*?\)/g, '').replace(/~/g, '').replace(/\s+/g, ' ').trim();
// skip words whose clips already exist, so adding a word set only synthesizes the new ones
const have = (w) => ['en', 'ko'].every((l) => fs.existsSync(new URL(`../public/audio/${l}/${w}.mp3`, import.meta.url)));
const list = raw.split('\n').map((l) => l.trim()).filter((l) => l && !have(l.split('|')[0])).map((line) => {
  const [word, meaning] = line.split('|');
  return { word, en: word.replace(/-/g, ' '), ko: spoken(meaning) };
});
fs.writeFileSync(out, JSON.stringify(list, null, 1), 'utf8');
console.log(`${list.length} entries → ${out}`);
