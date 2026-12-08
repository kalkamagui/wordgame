// Players on this device. Each profile has its own progress (see stage.ts) and chosen character.
// Everything stays in this browser's localStorage; nothing is sent anywhere.
export interface Profile { id: string; name: string; character: string; }
interface Store { profiles: Profile[]; current: string; }

const KEY = 'wordforest.profiles.v1';
const LEGACY_CHARACTER = 'wordforest.character';
export const MAX_PROFILES = 8;
export const NAME_MAX = 10;

function read(): Store | null {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? '');
    if (s && Array.isArray(s.profiles) && s.profiles.length) return s;
  } catch { /* empty or blocked storage */ }
  return null;
}
function write(s: Store) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage unavailable */ }
}

const newId = () => Math.random().toString(36).slice(2, 10);

// first run: one default player that inherits the character picked before profiles existed
let store: Store = read() ?? (() => {
  let character = 'fox';
  try { character = localStorage.getItem(LEGACY_CHARACTER) ?? 'fox'; } catch { /* ignore */ }
  const first: Profile = { id: newId(), name: '플레이어 1', character };
  const s = { profiles: [first], current: first.id, migrateLegacyTo: first.id } as Store & { migrateLegacyTo?: string };
  write(s);
  return s;
})();

export const listProfiles = () => store.profiles;
export const currentProfile = () => store.profiles.find((p) => p.id === store.current) ?? store.profiles[0];
// id of the profile that should receive progress saved before profiles existed (first run only)
export const legacyOwner = () => (store as Store & { migrateLegacyTo?: string }).migrateLegacyTo;
export function clearLegacyOwner() {
  delete (store as Store & { migrateLegacyTo?: string }).migrateLegacyTo;
  write(store);
}

export function selectProfile(id: string) {
  if (store.profiles.some((p) => p.id === id)) { store.current = id; write(store); }
}
export function addProfile(name: string, character = 'fox'): Profile | null {
  const clean = name.trim().slice(0, NAME_MAX);
  if (!clean || store.profiles.length >= MAX_PROFILES) return null;
  const p: Profile = { id: newId(), name: clean, character };
  store.profiles.push(p);
  store.current = p.id;
  write(store);
  return p;
}
export function updateProfile(id: string, patch: Partial<Omit<Profile, 'id'>>) {
  const p = store.profiles.find((x) => x.id === id);
  if (!p) return;
  Object.assign(p, patch);
  write(store);
}
export function removeProfile(id: string): boolean {
  if (store.profiles.length <= 1) return false;
  store.profiles = store.profiles.filter((p) => p.id !== id);
  if (store.current === id) store.current = store.profiles[0].id;
  write(store);
  return true;
}
