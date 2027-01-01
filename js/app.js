import { POSES, CATEGORIES } from './poses.js';
import { exampleSVG, guideSVG } from './figure.js';
import { allOwn, saveOwn, deleteOwn, fileToPose } from './store.js';
import { setGuide, startCamera, stopCamera } from './camera.js';

const $ = (s) => document.querySelector(s);
let own = [], filter = 'Alle', screen = '';

const all = () => [...own, ...POSES];
const find = (id) => all().find((p) => p.id === id);
const picture = (p) => (p.image ? `<img src="${p.image}" alt="Din egen pose">` : exampleSVG(p));

function renderHome() {
  $('#filters').innerHTML = ['Alle', ...CATEGORIES, 'Mine']
    .map((c) => `<button type="button" aria-pressed="${c === filter}" data-cat="${c}">${c}</button>`).join('');
  const list = all().filter((p) => filter === 'Alle' || p.category === filter);
  $('#poses').innerHTML = list
    .map((p) => `<li><a href="#/pose/${p.id}"><span class="pic">${picture(p)}</span><span class="name">${p.name}</span></a></li>`).join('');
  $('#empty').hidden = list.length > 0;
}

function renderDetail(p) {
  $('#d-pic').innerHTML = picture(p);
  $('#d-guide').innerHTML = p.image ? '' : guideSVG(p);
  $('#d-pic').parentElement.classList.remove('show-guide');
  $('#d-toggle').hidden = !!p.image;
  $('#d-toggle').textContent = 'Vis malen';
  $('#d-name').textContent = p.name;
  $('#d-tips').hidden = !p.model;
  $('#d-own').hidden = !p.image;
  $('#d-model').innerHTML = (p.model ?? []).map((t) => `<li>${t}</li>`).join('');
  $('#d-camera').textContent = p.camera ?? '';
  $('#d-open').href = `#/kamera/${p.id}`;
  $('#d-delete').onclick = async () => {
    if (!confirm('Slette denne posen?')) return;
    await deleteOwn(p.id);
    own = own.filter((o) => o.id !== p.id);
    location.hash = '#/';
  };
}

function renderCamera(p) {
  setGuide(p);
  $('#c-name').textContent = p.name;
  $('#c-back').href = `#/pose/${p.id}`;
  $('#strip').innerHTML = all()
    .map((q) => `<button type="button" data-id="${q.id}" aria-label="${q.name}" aria-pressed="${q.id === p.id}">${picture(q)}</button>`).join('');
  $('#strip [aria-pressed=true]').scrollIntoView({ inline: 'center', block: 'nearest' });
}

function route() {
  const [, name = '', id] = location.hash.split('/');
  const pose = find(id);
  const next = pose && ['pose', 'kamera'].includes(name) ? name : 'hjem';
  if (screen === 'kamera' && next !== 'kamera') stopCamera();
  $('#home').hidden = next !== 'hjem';
  $('#detail').hidden = next !== 'pose';
  $('#camera').hidden = next !== 'kamera';
  if (next === 'hjem') renderHome();
  if (next === 'pose') { renderDetail(pose); scrollTo(0, 0); }
  if (next === 'kamera') {
    renderCamera(pose);
    if (screen !== 'kamera') startCamera();
  }
  screen = next;
}

$('#filters').onclick = (e) => {
  const c = e.target.closest('button')?.dataset.cat;
  if (c) { filter = c; renderHome(); $(`#filters [data-cat="${c}"]`).focus(); }
};
$('#strip').onclick = (e) => {
  const id = e.target.closest('button')?.dataset.id;
  if (id) location.replace(`#/kamera/${id}`);
};
$('#d-toggle').onclick = (e) => {
  const on = $('#d-pic').parentElement.classList.toggle('show-guide');
  e.currentTarget.textContent = on ? 'Skjul malen' : 'Vis malen';
};
$('#upload').onchange = async (e) => {
  const file = e.target.files[0];
  e.target.value = '';
  if (!file) return;
  $('#upload-error').hidden = true;
  try {
    const p = await fileToPose(file);
    await saveOwn(p);
    own.unshift(p);
    location.hash = `#/pose/${p.id}`;
  } catch {
    $('#upload-error').hidden = false;
  }
};

addEventListener('hashchange', route);
try { own = (await allOwn()).reverse(); } catch { /* f.eks. privat modus: biblioteket virker uansett */ }
route();
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
