import { POSES, CATEGORIES } from './poses.js?v=6';
import {
  ownStore, galleryStore, fileToPose, fileToPhoto, favorites, isFavorite, toggleFavorite,
  useCounts, countUse, forgetPose, lastPose, setLastPose,
} from './store.js?v=6';
import { setGuide, startCamera, stopCamera, hooks, savePhoto } from './camera.js?v=6';

const $ = (s) => document.querySelector(s);
const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.3 4.3 12.7a4.9 4.9 0 0 1 0-7 4.9 4.9 0 0 1 7 0l.7.8.7-.8a4.9 4.9 0 0 1 7 0 4.9 4.9 0 0 1 0 7Z"/></svg>';
// Hele figurer som ikke er kuttet i kanten, så de kan stå fritt på forsidekortet.
const DAILY = ['tett', 'vifte', 'hold', 'trapp', 'tennis', 'caps', 'kyss', 'bord', 'speil', 'skulder', 'fang', 'kant', 'bro', 'sitt', 'ettben'];

let own = [], gallery = [], filter = 'Alle', screen = '', shownList = '', visit = new Set();
const urls = new Map(), scroll = {};

const all = () => [...own, ...POSES];
const find = (id) => all().find((p) => p.id === id);
const isOwn = (p) => p.category === 'Mine';
const tone = (p) => `tone-${p.category.toLowerCase()}`;
const picture = (p) => `<img${p.wide ? ' class="wide"' : p.scene ? ' class="scene"' : ''} loading="lazy" src="${p.image}" alt="">`;
const heart = (p) => `<button type="button" class="heart" data-fav="${p.id}" aria-pressed="${isFavorite(p.id)}" aria-label="Favoritt: ${p.name}">${HEART}</button>`;
const card = (p) => `<li><a href="#/pose/${p.id}"><span class="pic ${tone(p)}">${picture(p)}</span><span class="name">${p.name}</span></a>${heart(p)}</li>`;
const photoUrl = (g) => {
  if (!urls.has(g.id)) urls.set(g.id, URL.createObjectURL(g.blob));
  return urls.get(g.id);
};
const times = (n) => `${n} ${n === 1 ? 'gang' : 'ganger'}`;

function renderHome() {
  const list = all().filter((p) => filter === 'Alle' || p.category === filter);
  const key = filter + list.map((p) => p.id);
  if (key === shownList) return;
  shownList = key;
  $('#filters').innerHTML = ['Alle', ...CATEGORIES, 'Mine']
    .map((c) => `<button type="button" aria-pressed="${c === filter}" data-cat="${c}">${c}</button>`).join('');
  $('#poses').innerHTML = list.map(card).join('');
  $('#empty').hidden = list.length > 0;
  const now = new Date();
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);
  const p = find(DAILY[day % DAILY.length]);
  $('#daily').hidden = filter !== 'Alle';
  $('#daily').className = `daily ${tone(p)}`;
  $('#daily').innerHTML = `<a href="#/pose/${p.id}"><span class="daily-text"><span>Dagens pose</span><strong>${p.name}</strong><em>Prøv den</em></span><img${p.scene ? ' class="scene"' : ''} src="${p.image}" alt=""></a>`;
}

function renderDetail(p) {
  $('#d-pic').innerHTML = picture(p);
  $('#d-pic').className = `pic ${tone(p)}${p.wide ? ' wide' : ''}`;
  $('#d-heart').innerHTML = heart(p);
  $('#d-name').textContent = p.name;
  const n = useCounts()[p.id];
  $('#d-used').textContent = n ? `Du har brukt den ${times(n)}` : '';
  $('#d-tips').hidden = !p.model;
  $('#d-own').hidden = !isOwn(p);
  $('#d-model').innerHTML = (p.model ?? []).map((t) => `<li>${t}</li>`).join('');
  $('#d-camera').textContent = p.camera ?? '';
  $('#d-open').href = `#/kamera/${p.id}`;
  $('#d-delete').onclick = async () => {
    if (!confirm('Slette denne posen?')) return;
    await ownStore.remove(p.id);
    own = own.filter((o) => o.id !== p.id);
    forgetPose(p.id);
    location.hash = '#/';
  };
}

function renderCamera(p) {
  setGuide(p);
  setLastPose(p.id);
  $('#c-name').textContent = p.name;
  $('#c-back').href = `#/pose/${p.id}`;
  $('#strip').innerHTML = all()
    .map((q) => `<button type="button" class="${tone(q)}" data-id="${q.id}" aria-label="${q.name}" aria-pressed="${q.id === p.id}">${picture(q)}</button>`).join('');
  $('#strip [aria-pressed=true]').scrollIntoView({ inline: 'center', block: 'nearest' });
}

function renderProfile() {
  const top = Object.entries(useCounts()).map(([id, n]) => ({ p: find(id), n })).filter((t) => t.p)
    .sort((a, b) => b.n - a.n).slice(0, 3);
  $('#top-empty').hidden = top.length > 0;
  $('#top').innerHTML = top.map(({ p, n }, i) => `<li class="${tone(p)}"><a href="#/pose/${p.id}">${picture(p)}<span><strong>${p.name}</strong>${i ? '' : 'Mest brukt, '}${times(n)}</span></a></li>`).join('');

  const favs = favorites().map(find).filter(Boolean);
  $('#favs').innerHTML = favs.map(card).join('');
  $('#favs-empty').hidden = favs.length > 0;
  $('#favs-count').textContent = favs.length || '';

  $('#gallery').innerHTML = gallery.map((g) => `<li><a href="#/bilde/${g.id}"><img src="${photoUrl(g)}" alt="${find(g.pose)?.name ?? 'Bilde i galleriet'}"></a></li>`).join('');
  $('#gallery-empty').hidden = gallery.length > 0;
  $('#gallery-note').hidden = gallery.length === 0;
  $('#gallery-count').textContent = gallery.length || '';
}

function renderPhoto(g) {
  $('#p-img').src = photoUrl(g);
  $('#p-date').textContent = new Date(g.date).toLocaleDateString('nb-NO', { day: 'numeric', month: 'long', year: 'numeric' });
  $('#p-pose').innerHTML = '<option value="">Ingen pose valgt</option>' + all().map((p) => `<option value="${p.id}">${p.name}</option>`).join('');
  $('#p-pose').value = find(g.pose) ? g.pose : '';
  $('#p-note').value = g.note ?? '';
  const link = () => { $('#p-again').hidden = !g.pose || !find(g.pose); $('#p-again').href = `#/kamera/${g.pose}`; };
  link();
  const keep = () => galleryStore.save(g).then(() => { $('#p-error').hidden = true; }, () => { $('#p-error').hidden = false; });
  $('#p-pose').onchange = (e) => { g.pose = e.target.value || null; link(); keep(); };
  $('#p-note').oninput = (e) => { g.note = e.target.value; keep(); };
  $('#p-save').onclick = () => savePhoto(g.blob);
  $('#p-delete').onclick = async () => {
    if (!confirm('Slette bildet fra galleriet?')) return;
    await galleryStore.remove(g.id);
    gallery = gallery.filter((x) => x !== g);
    URL.revokeObjectURL(photoUrl(g));
    urls.delete(g.id);
    location.hash = '#/profil';
  };
}

async function addPhoto(blob, pose) {
  const g = { id: `bilde-${Date.now()}`, blob, pose: pose ?? null, note: '', date: Date.now() };
  await galleryStore.save(g);
  gallery.unshift(g);
  navigator.storage?.persist?.().catch(() => {});
  return g;
}

function show(next, pose, photo) {
  for (const [id, name] of [['home', 'hjem'], ['detail', 'pose'], ['camera', 'kamera'], ['profile', 'profil'], ['photo', 'bilde']]) $(`#${id}`).hidden = next !== name;
  $('#nav').hidden = !['hjem', 'profil'].includes(next);
  $('#nav-home').toggleAttribute('aria-current', next === 'hjem');
  $('#nav-profile').toggleAttribute('aria-current', next === 'profil');
  $('#nav-camera').href = `#/kamera/${find(lastPose())?.id ?? POSES[0].id}`;
  if (next === 'hjem') renderHome();
  if (next === 'pose') renderDetail(pose);
  if (next === 'profil') renderProfile();
  if (next === 'bilde') renderPhoto(photo);
  if (next === 'kamera') {
    renderCamera(pose);
    if (screen !== 'kamera') { visit = new Set(); startCamera(); }
  } else scrollTo(0, ['hjem', 'profil'].includes(next) ? scroll[next] ?? 0 : 0);
  screen = next;
}

const tile = (id) => id && document.querySelector(`main:not([hidden]) li a[href="#/pose/${id}"] .pic`);
let openPose = null;
function route() {
  const [, name = '', id] = location.hash.split('/');
  const pose = find(id), photo = gallery.find((g) => g.id === id);
  let next = 'hjem';
  if (pose && ['pose', 'kamera'].includes(name)) next = name;
  if (photo && name === 'bilde') next = name;
  if (name === 'profil') next = name;
  if (screen === 'kamera' && next !== 'kamera') stopCamera();
  const from = screen, left = openPose;
  openPose = next === 'pose' ? id : null;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!from || from === 'kamera' || next === 'kamera' || calm || !document.startViewTransition) return show(next, pose, photo);
  // Dukken glir fra kortet og opp i stort format, og tilbake igjen.
  const start = next === 'pose' ? tile(id) : null;
  if (start) start.style.viewTransitionName = 'dukke';
  let end = null;
  const t = document.startViewTransition(() => {
    if (start) start.style.viewTransitionName = '';
    show(next, pose, photo);
    end = left && next !== 'pose' ? tile(left) : null;
    if (end) end.style.viewTransitionName = 'dukke';
  });
  t.finished.finally(() => { if (end) end.style.viewTransitionName = ''; });
  t.ready.catch(() => {});
}

addEventListener('scroll', () => { if (['hjem', 'profil'].includes(screen) && !$('#nav').hidden) scroll[screen] = scrollY; }, { passive: true });
addEventListener('click', (e) => {
  const b = e.target.closest('[data-fav]');
  if (!b) return;
  const on = toggleFavorite(b.dataset.fav);
  for (const h of document.querySelectorAll(`[data-fav="${b.dataset.fav}"]`)) h.setAttribute('aria-pressed', on);
  b.classList.remove('pop'); void b.offsetWidth; if (on) b.classList.add('pop');
  navigator.vibrate?.(12);
  if (screen === 'profil') renderProfile();
});
$('#filters').onclick = (e) => {
  const c = e.target.closest('button')?.dataset.cat;
  if (!c || c === filter) return;
  filter = c;
  renderHome();
  $(`#filters [data-cat="${c}"]`).focus({ preventScroll: true });
  const grid = $('#poses');
  grid.classList.remove('enter'); void grid.offsetWidth; grid.classList.add('enter');
};
$('#strip').onclick = (e) => {
  const id = e.target.closest('button')?.dataset.id;
  if (id) location.replace(`#/kamera/${id}`);
};
const picker = (input, error, fn) => {
  $(input).onchange = async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    $(error).hidden = true;
    try { await fn(file); } catch { $(error).hidden = false; }
  };
};
picker('#upload', '#upload-error', async (file) => {
  const p = await fileToPose(file);
  await ownStore.save(p);
  own.unshift(p);
  location.hash = `#/pose/${p.id}`;
});
picker('#add-photo', '#photo-error', async (file) => {
  const g = await addPhoto(await fileToPhoto(file));
  location.hash = `#/bilde/${g.id}`;
});

// En pose teller én gang per besøk i kameraet, uansett hvor mange forsøk man tar.
hooks.taken = () => {
  const id = location.hash.split('/')[2];
  if (!visit.has(id)) { visit.add(id); countUse(id); }
};
hooks.keep = (blob) => addPhoto(blob, location.hash.split('/')[2]);

addEventListener('hashchange', route);
const newest = (a, b) => b.id.localeCompare(a.id);
try { [own, gallery] = (await Promise.all([ownStore.all(), galleryStore.all()])).map((l) => l.sort(newest)); } catch { /* f.eks. privat modus */ }
route();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
