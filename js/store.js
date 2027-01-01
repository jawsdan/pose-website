// Egne poser lagres bare på enheten (IndexedDB).
const open = () => new Promise((ok, fail) => {
  const r = indexedDB.open('pose', 1);
  r.onupgradeneeded = () => r.result.createObjectStore('own', { keyPath: 'id' });
  r.onsuccess = () => ok(r.result);
  r.onerror = () => fail(r.error);
});
async function run(mode, fn) {
  const db = await open();
  try {
    return await new Promise((ok, fail) => {
      const tx = db.transaction('own', mode);
      const r = fn(tx.objectStore('own'));
      tx.oncomplete = () => ok(r.result);
      tx.onerror = tx.onabort = () => fail(tx.error);
    });
  } finally { db.close(); }
}
export const allOwn = () => run('readonly', (s) => s.getAll());
export const saveOwn = (p) => run('readwrite', (s) => s.put(p));
export const deleteOwn = (id) => run('readwrite', (s) => s.delete(id));

/** Beskjærer til 3:4 og krymper, så malen dekker samme utsnitt som kameraet. */
export async function fileToPose(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const w = Math.min(img.naturalWidth, img.naturalHeight * 0.75), h = w / 0.75;
    const c = document.createElement('canvas');
    c.width = 900; c.height = 1200;
    c.getContext('2d').drawImage(img, (img.naturalWidth - w) / 2, (img.naturalHeight - h) / 2, w, h, 0, 0, 900, 1200);
    return { id: `egen-${Date.now()}`, name: 'Min pose', category: 'Mine', image: c.toDataURL('image/jpeg', 0.85) };
  } finally { URL.revokeObjectURL(url); }
}
