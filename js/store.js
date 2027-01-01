// Alt lagres bare på enheten: egne poser og galleri i IndexedDB,
// favoritter og bruk i localStorage.
const open = () => new Promise((ok, fail) => {
  const r = indexedDB.open('pose', 2);
  r.onupgradeneeded = () => {
    for (const s of ['own', 'gallery']) {
      if (!r.result.objectStoreNames.contains(s)) r.result.createObjectStore(s, { keyPath: 'id' });
    }
  };
  r.onsuccess = () => { r.result.onversionchange = () => r.result.close(); ok(r.result); };
  r.onerror = () => fail(r.error);
});
async function run(store, mode, fn) {
  const db = await open();
  try {
    return await new Promise((ok, fail) => {
      const tx = db.transaction(store, mode);
      const r = fn(tx.objectStore(store));
      tx.oncomplete = () => ok(r.result);
      tx.onerror = tx.onabort = () => fail(tx.error);
    });
  } finally { db.close(); }
}
const table = (name) => ({
  all: () => run(name, 'readonly', (s) => s.getAll()),
  save: (v) => run(name, 'readwrite', (s) => s.put(v)),
  remove: (id) => run(name, 'readwrite', (s) => s.delete(id)),
});
export const ownStore = table('own');
export const galleryStore = table('gallery');

const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const write = (key, v) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* privat modus */ } };

let favs = read('pose.favoritter', []);
let uses = read('pose.bruk', {});
export const favorites = () => favs;
export const isFavorite = (id) => favs.includes(id);
export function toggleFavorite(id) {
  favs = isFavorite(id) ? favs.filter((f) => f !== id) : [id, ...favs];
  write('pose.favoritter', favs);
  return isFavorite(id);
}
export const useCounts = () => uses;
export function countUse(id) { uses = { ...uses, [id]: (uses[id] ?? 0) + 1 }; write('pose.bruk', uses); }
export function forgetPose(id) {
  const { [id]: _, ...rest } = uses;
  uses = rest; favs = favs.filter((f) => f !== id);
  write('pose.bruk', uses); write('pose.favoritter', favs);
}
export const lastPose = () => read('pose.sist', null);
export const setLastPose = (id) => write('pose.sist', id);

async function decode(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    return img;
  } finally { URL.revokeObjectURL(url); }
}

/** Beskjærer til 3:4 og krymper, så malen dekker samme utsnitt som kameraet. */
export async function fileToPose(file) {
  const img = await decode(file);
  const w = Math.min(img.naturalWidth, img.naturalHeight * 0.75), h = w / 0.75;
  const c = document.createElement('canvas');
  c.width = 900; c.height = 1200;
  c.getContext('2d').drawImage(img, (img.naturalWidth - w) / 2, (img.naturalHeight - h) / 2, w, h, 0, 0, 900, 1200);
  return { id: `egen-${Date.now()}`, name: 'Min pose', category: 'Mine', image: c.toDataURL('image/jpeg', 0.85) };
}

/** Krymper til maks 2000 px, så galleriet ikke fyller opp mobilen. */
export async function fileToPhoto(file) {
  const img = await decode(file);
  const k = Math.min(1, 2000 / Math.max(img.naturalWidth, img.naturalHeight));
  const c = document.createElement('canvas');
  c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  const blob = await new Promise((ok) => c.toBlob(ok, 'image/jpeg', 0.88));
  if (!blob) throw new Error('Kunne ikke lese bildet');
  return blob;
}
