import { RAW, RAW_MID, RAW_HIGH, RAW_TOEIC, TOPICS } from './words';
import { RAW_HP, HP_CHAPTERS } from './words-hp';
import { RAW_HP2 } from './words-hp2';
import { EL_TESTS } from './el-tests';
import { RAW_WK1 } from './words-wk1';

export type Level = 'el' | 'mid' | 'high' | 'toeic' | 'hp' | 'hp2' | 'wk1' | 'vh';
// 보카헌터 list (80 days x 20 words) is private and git-ignored: src/words-vh.ts may not exist, then the level is simply hidden
const vhModule = import.meta.glob<{ RAW_VH: string }>('./words-vh.ts', { eager: true });
const RAW_VH = Object.values(vhModule)[0]?.RAW_VH ?? '';
export const LEVELS: { id: Level; name: string }[] = [
  { id: 'el', name: '초등' }, { id: 'mid', name: '중등' }, { id: 'high', name: '고등' }, { id: 'toeic', name: '토익' }, { id: 'hp', name: '해리포터1' }, { id: 'hp2', name: '해리포터2' }, { id: 'wk1', name: '윔피키드1' },
  ...(RAW_VH ? [{ id: 'vh' as Level, name: '보카헌터' }] : []),
];
const RAW_OF: Record<Level, string> = { el: RAW, mid: RAW_MID, high: RAW_HIGH, toeic: RAW_TOEIC, hp: RAW_HP, hp2: RAW_HP2, wk1: RAW_WK1, vh: RAW_VH };
let level: Level = 'el';
export const currentLevel = () => level;

export interface WordItem {
  word: string;
  meaning: string;
  topic: string;
  ipa?: string; // pronunciation in brackets, e.g. "[sʌn]" (only some levels have it)
}

export interface Stage {
  index: number; // 0-based, global order
  topic: string;
  chapter: string; // e.g. "동물 친구 숲"
  label?: string; // optional short name shown instead of the part number, e.g. "Day 3"
  part: number; // 1-based within topic
  parts: number;
  words: WordItem[];
  boss?: boolean; // every 5 stages: review the words of those 5 stages vs the boss
  review?: boolean; // always-open stage built from the player's missed words
  bossKey?: string; // which boss model (bosses.ts) — unique per boss fight
}

const parseWords = (raw: string): WordItem[] => raw.trim().split('\n').map((line) => {
  const [word, meaning, topic, ipa] = line.split('|');
  return ipa ? { word, meaning, topic, ipa } : { word, meaning, topic };
});
export let ALL_WORDS: WordItem[] = parseWords(RAW);

// easier, concrete topics first; grammar words last
const TOPIC_ORDER = ['an', 'fd', 'cl', 'bd', 'pp', 'hm', 'sc', 'nt', 'na', 'pl', 'sp', 'fe', 'vb', 'jb', 'fn'];
const STAGE_SIZE = 20;

const STAGES_PER_BOSS = 5;

interface Draft { topic: string; chapter: string; label?: string; part: number; parts: number; words: WordItem[]; }
/** the plain stages of the current level (bosses are added by buildStages) */
function planStages(): Draft[] {
  const drafts: Draft[] = [];
  if (level === 'el') {
    // 초등 800: one stage per test sheet (제1~20회, 40 words each, in the sheet's order); five tests make a chapter
    const byWord = new Map(ALL_WORDS.map((w) => [w.word, w]));
    const tests = EL_TESTS.trim().split(/\r?\n/).map((l) => l.split(',').map((w) => byWord.get(w)!));
    tests.forEach((words, i) => {
      const g = Math.floor(i / STAGES_PER_BOSS);
      drafts.push({
        topic: TOPIC_ORDER[g % TOPIC_ORDER.length], chapter: `제${g * STAGES_PER_BOSS + 1}~${Math.min((g + 1) * STAGES_PER_BOSS, tests.length)}회`,
        label: `제${i + 1}회`, part: (i % STAGES_PER_BOSS) + 1, parts: STAGES_PER_BOSS, words,
      });
    });
    return drafts;
  }
  if (level === 'vh') {
    // 보카헌터: one stage per day (20 words); five days make a chapter that ends with a boss.
    // The topic only picks the scenery and the boss, so it cycles through the game's topics.
    const days = [...new Set(ALL_WORDS.map((w) => w.topic))];
    days.forEach((d, i) => {
      const g = Math.floor(i / STAGES_PER_BOSS);
      drafts.push({
        topic: TOPIC_ORDER[g % TOPIC_ORDER.length], chapter: `Day ${g * STAGES_PER_BOSS + 1}~${Math.min((g + 1) * STAGES_PER_BOSS, days.length)}`,
        label: `Day ${i + 1}`, part: (i % STAGES_PER_BOSS) + 1, parts: STAGES_PER_BOSS, words: ALL_WORDS.filter((w) => w.topic === d),
      });
    });
    return drafts;
  }
  for (const topic of TOPIC_ORDER) {
    const words = ALL_WORDS.filter((w) => w.topic === topic);
    if (!words.length) continue;
    const parts = Math.max(1, Math.round(words.length / STAGE_SIZE));
    for (let p = 0; p < parts; p++) {
      const from = Math.round((p * words.length) / parts);
      const to = Math.round(((p + 1) * words.length) / parts);
      drafts.push({ topic, chapter: (level === 'hp' || level === 'hp2' ? HP_CHAPTERS[topic] : undefined) ?? TOPICS[topic], part: p + 1, parts, words: words.slice(from, to) });
    }
  }
  return drafts;
}

function buildStages(): Stage[] {
  const out: Stage[] = [];
  let sinceBoss: Stage[] = [];
  const usedBosses = new Set<string>();
  const FALLBACK = ['na', 'an', 'fd', 'cl', 'pp', 'hm', 'pl', 'fe', 'bd', 'sc', 'nt', 'sp', 'vb', 'jb'];
  const pushBoss = (final = false) => {
    const last = sinceBoss[sinceBoss.length - 1];
    // prefer the chapter just played; never repeat a boss; the last fight is always the ghost king
    const own = [...sinceBoss].reverse().map((st) => st.topic).filter((t) => t !== 'fn');
    const bossKey = final ? 'fn' : [...own, ...FALLBACK].find((t) => !usedBosses.has(t)) ?? 'fn'; // 'fn' again once every boss was used (long levels)
    usedBosses.add(bossKey);
    // the boss reviews every word of the stages since the previous boss, in the last stage's chapter
    out.push({ index: out.length, topic: last.topic, chapter: last.chapter, part: last.part + 1, parts: last.parts,
      words: sinceBoss.flatMap((st) => st.words), boss: true, bossKey });
    sinceBoss = [];
  };
  const drafts = planStages();
  drafts.forEach((d, i) => {
    const st: Stage = { index: out.length, ...d };
    out.push(st);
    sinceBoss.push(st);
    // 보카헌터 is a whole number of chapters: its last boss is the ghost king too
    if (sinceBoss.length === STAGES_PER_BOSS) pushBoss((level === 'vh' || level === 'el') && i === drafts.length - 1);
  });
  if (sinceBoss.length) pushBoss(true); // final boss
  return out;
}
export let STAGES: Stage[] = buildStages();
/** switch the word set (elementary / middle / high); call loadProgress() afterwards */
export function setLevel(l: Level) {
  level = l;
  ALL_WORDS = parseWords(RAW_OF[l]);
  STAGES = buildStages();
}

// two words "clash" when they share a Korean meaning (big/large = 큰, see/look = 보다 ...)
const norm = (m: string) =>
  m.split(',').map((s) => s.replace(/\(.*?\)/g, '').replace(/하다$/, '').replace(/^~/, '').trim());
export function meaningsClash(a: WordItem, b: WordItem): boolean {
  const na = norm(a.meaning), nb = norm(b.meaning);
  return na.some((x) => nb.includes(x));
}

export function pickDistractors(answer: WordItem, stage: Stage, n = 2): string[] {
  const ok = (w: WordItem) => w.word !== answer.word && !meaningsClash(w, answer);
  const pool = shuffle(stage.words.filter(ok));
  if (pool.length < n) pool.push(...shuffle(ALL_WORDS.filter((w) => ok(w) && !pool.includes(w))));
  // the two wrong options shouldn't share a meaning with each other either (hat/cap)
  const picked: WordItem[] = [];
  for (const w of pool) {
    if (picked.length >= n) break;
    if (!picked.some((p) => meaningsClash(p, w))) picked.push(w);
  }
  return picked.map((w) => w.word);
}

export function shuffle<T>(a: T[]): T[] {
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

// ---------- saved progress (per device) ----------
export interface Progress {
  stars: Record<number, number>;
  learned: string[]; // words answered correctly at least once
  known: string[]; // words the player marked as memorized: skipped in stages
  wrong: string[]; // words missed and not yet answered correctly since — bosses ask these first
  coins: number; // coins collected over all runs in this word book
}
const KEY = 'wordforest.progress.v3'; // v3: one boss per 5 stages (indices changed)
// progress is stored per player profile: KEY.<profileId>; plain KEY is the pre-profile record
let profileId = '';
export function useProfileProgress(id: string, inheritLegacy = false) {
  profileId = id;
  if (!inheritLegacy) return;
  try { // first run with profiles: hand the old single-player record to the first profile
    const old = localStorage.getItem(KEY);
    if (old && !localStorage.getItem(`${KEY}.${id}`)) localStorage.setItem(`${KEY}.${id}`, old);
  } catch { /* storage unavailable */ }
}
// elementary keeps the original key so existing records stay; other levels get their own suffix
const keyFor = (id = profileId) => (id ? `${KEY}.${id}` : KEY) + (level === 'el' ? '' : `.${level}`);
export function loadProgress(id?: string): Progress {
  try {
    const p = JSON.parse(localStorage.getItem(keyFor(id)) ?? '');
    if (p && typeof p === 'object') return { stars: p.stars ?? {}, learned: p.learned ?? [], known: p.known ?? [], wrong: p.wrong ?? [], coins: Number(p.coins) || 0 };
  } catch { /* empty or blocked storage */ }
  return { stars: {}, learned: [], known: [], wrong: [], coins: 0 };
}
export function saveProgress(p: Progress) {
  try { localStorage.setItem(keyFor(), JSON.stringify(p)); } catch { /* storage unavailable */ }
}
/** coins only add up while the program runs: call once at startup to zero them in every saved record */
export function resetAllCoins() {
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k || !k.startsWith(KEY)) continue;
      const p = JSON.parse(localStorage.getItem(k) ?? '');
      if (p && typeof p === 'object' && p.coins) { p.coins = 0; localStorage.setItem(k, JSON.stringify(p)); }
    }
  } catch { /* storage unavailable */ }
}
export function deleteProgress(id: string) {
  try { localStorage.removeItem(keyFor(id)); } catch { /* storage unavailable */ }
}
/** a word is still to practise when it is not memorized, or when it was missed (even if it is marked memorized) */
const isTodo = (w: WordItem, p: Progress) => !p.known.includes(w.word) || p.wrong.includes(w.word);
/** numbers shown on the stage map: memorized / total words, missed words, and words left to practise */
export function stageStats(words: WordItem[], p: Progress) {
  return {
    total: words.length,
    known: words.filter((w) => p.known.includes(w.word)).length,
    wrong: words.filter((w) => p.wrong.includes(w.word)).length,
    todo: words.filter((w) => isTodo(w, p)).length,
  };
}

// boss question order: missed words first, then never-answered words, then the rest
/** words to play in a stage: the not-yet-memorized ones plus the missed ones (if there are none, the whole stage is replayed) */
export function activeWords(words: WordItem[], p: Progress): WordItem[] {
  const todo = words.filter((w) => isTodo(w, p));
  return todo.length ? todo : words;
}
export function bossQueue(stage: Stage, p: Progress): WordItem[] {
  const wrong = activeWords(stage.words, p).filter((w) => p.wrong.includes(w.word));
  const fresh = activeWords(stage.words, p).filter((w) => !p.wrong.includes(w.word) && !p.learned.includes(w.word));
  const rest = activeWords(stage.words, p).filter((w) => !p.wrong.includes(w.word) && p.learned.includes(w.word));
  return [...shuffle(wrong), ...shuffle(fresh), ...shuffle(rest)];
}

// the always-open review stage: up to 20 of the words the player has missed
export const REVIEW_MAX = 20;
export function makeReviewStage(p: Progress): Stage | null {
  const words = shuffle(ALL_WORDS.filter((w) => p.wrong.includes(w.word))).slice(0, REVIEW_MAX);
  if (!words.length) return null;
  return { index: 18, topic: words[0].topic, chapter: '틀린 단어 복습', part: 1, parts: 1, words, review: true };
}
