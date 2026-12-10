// Builds data/work/vh-ipa.json (word -> "[IPA]", American English) for the 보카헌터 list.
// Source: the CMU Pronouncing Dictionary (ARPAbet), converted to IPA with stress marks and syllable breaks.
// Needs the dictionary once, without touching package.json:  npm i --no-save cmu-pronouncing-dictionary
// Run: node scripts/gen-ipa.mjs   (then node scripts/gen-vh.mjs to put it into the game list)
import fs from 'node:fs';
import { dictionary as DICT } from 'cmu-pronouncing-dictionary';

const root = new URL('../', import.meta.url);
const words = [...new Set(fs.readFileSync(new URL('data/work/vh-pairs.txt', root), 'utf8').split(/\r?\n/).filter(Boolean).map((l) => l.split('|')[1]))];

// words the dictionary does not have (hand-written; stress marks included)
const MANUAL = {
  toothache: 'ˈtuθˌeɪk', stomachache: 'ˈstʌməkˌeɪk', ramen: 'ˈrɑmən', sharpener: 'ˈʃɑrpənɚ', café: 'kæˈfeɪ',
  dragonfly: 'ˈdræɡənˌflaɪ', persimmon: 'pɚˈsɪmən', semicircle: 'ˈsɛmiˌsɝkəl', prehistory: 'priˈhɪstəri',
  mr: 'ˈmɪstɚ', ms: 'mɪz', a: 'eɪ', b: 'bi',
};

const VOWEL = { AA: 'ɑ', AE: 'æ', AH: 'ʌ', AO: 'ɔ', AW: 'aʊ', AY: 'aɪ', EH: 'ɛ', ER: 'ɝ', EY: 'eɪ', IH: 'ɪ', IY: 'i', OW: 'oʊ', OY: 'ɔɪ', UH: 'ʊ', UW: 'u' };
const CONS = { B: 'b', CH: 'tʃ', D: 'd', DH: 'ð', F: 'f', G: 'ɡ', HH: 'h', JH: 'dʒ', K: 'k', L: 'l', M: 'm', N: 'n', NG: 'ŋ', P: 'p', R: 'r', S: 's', SH: 'ʃ', T: 't', TH: 'θ', V: 'v', W: 'w', Y: 'j', Z: 'z', ZH: 'ʒ' };

// clusters that may start an English syllable (used to decide where a syllable break goes)
const ONSET2 = new Set(['pl', 'pr', 'bl', 'br', 'tr', 'dr', 'kl', 'kr', 'gl', 'gr', 'fl', 'fr', 'θr', 'ʃr', 'sp', 'st', 'sk', 'sm', 'sn', 'sl', 'sw', 'sf', 'tw', 'dw', 'kw', 'gw', 'θw', 'pj', 'bj', 'tj', 'dj', 'kj', 'gj', 'fj', 'vj', 'mj', 'nj', 'lj', 'hj', 'sj']);
const ONSET3 = new Set(['spl', 'spr', 'str', 'skr', 'skw', 'skl']);
const validOnset = (c) => c.length <= 1 || (c.length === 2 && ONSET2.has(c.join(''))) || (c.length === 3 && ONSET3.has(c.join('')));

/** ARPAbet phonemes of one word -> IPA with ˈ ˌ at syllable starts (one-syllable words get no mark) */
function toIpa(arpa) {
  const ph = arpa.split(' ').map((p) => {
    const m = p.match(/^([A-Z]+)([012])?$/);
    const base = m[1], stress = m[2];
    if (VOWEL[base]) {
      let s = VOWEL[base];
      if (stress === '0' && base === 'AH') s = 'ə';
      if (stress === '0' && base === 'ER') s = 'ɚ';
      return { v: true, s, stress: stress ?? '0' };
    }
    return { v: false, s: CONS[base] };
  });
  // split into syllables: each starts with its onset consonants
  const idx = ph.map((p, i) => (p.v ? i : -1)).filter((i) => i >= 0);
  if (!idx.length) return ph.map((p) => p.s).join('');
  const starts = [0];
  for (let k = 1; k < idx.length; k++) {
    const between = ph.slice(idx[k - 1] + 1, idx[k]).map((p) => p.s);
    let cut = 0; // how many consonants stay with the previous syllable
    while (cut < between.length && !validOnset(between.slice(cut))) cut++;
    starts.push(idx[k - 1] + 1 + cut);
  }
  let out = '';
  starts.forEach((st, k) => {
    const end = k + 1 < starts.length ? starts[k + 1] : ph.length;
    const vowel = ph[idx[k]];
    const mark = idx.length > 1 ? (vowel.stress === '1' ? 'ˈ' : vowel.stress === '2' ? 'ˌ' : '') : '';
    out += mark + ph.slice(st, end).map((p) => p.s).join('');
  });
  return out;
}

function wordIpa(raw) {
  const k = raw.toLowerCase();
  if (MANUAL[k]) return MANUAL[k];
  if (DICT[k]) return toIpa(DICT[k]);
  return null;
}

const tokens = (w) => w.replace(/[~()]/g, ' ').split(/[\s-]+/).map((t) => t.replace(/[.,]/g, '').replace(/'s$/, '').replace(/'/g, '')).filter(Boolean);

const result = {}, missing = [];
for (const w of words) {
  const parts = tokens(w).map((t) => {
    if (t === 'A' || t === 'B') return MANUAL[t.toLowerCase()]; // placeholders in grammar patterns are read as letters
    return wordIpa(t);
  });
  if (!parts.length || parts.some((p) => !p)) { missing.push(w); continue; }
  result[w] = '[' + parts.join(' ') + ']';
}
fs.writeFileSync(new URL('data/work/vh-ipa.json', root), JSON.stringify(result, null, 1));
console.log('words', words.length, 'with ipa', Object.keys(result).length, 'missing', missing);
