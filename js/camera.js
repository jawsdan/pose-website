const $ = (s) => document.querySelector(s);
const video = $('#video'), stage = $('#stage'), guide = $('#guide'), msg = $('#cam-msg');
let stream = null, facing = 'environment', token = 0, timer = 0, counting = null, active = false;
let view = { x: 0, y: 0, s: 1, flip: false };
let shot = null;

/** Settes av app.js: taken() når et bilde er tatt, keep(blob) for å legge det i galleriet. */
export const hooks = {};

function applyView() {
  const r = stage.getBoundingClientRect();
  guide.style.transform = `translate(${view.x * r.width}px, ${view.y * r.height}px) scale(${view.flip ? -view.s : view.s}, ${view.s})`;
}

export function setGuide(pose) {
  stage.classList.toggle('wide', !!pose.wide);
  guide.innerHTML = `<img src="${pose.guide ?? pose.image}" alt="">`;
  const range = $('#opacity');
  range.value = pose.guide ? 60 : 45;
  guide.style.opacity = range.value / 100;
  view = { x: 0, y: 0, s: 1, flip: false };
  applyView();
}

const ERRORS = {
  NotAllowedError: 'Appen har ikke tilgang til kameraet. Tillat kamera for denne siden i nettleserinnstillingene, og prøv igjen.',
  NotFoundError: 'Fant ikke noe kamera på denne enheten. Åpne appen på mobilen.',
  NotReadableError: 'Kameraet er i bruk av en annen app. Lukk den og prøv igjen.',
};

export async function startCamera() {
  stopCamera();
  active = true;
  const mine = ++token;
  msg.hidden = true;
  try {
    if (!navigator.mediaDevices) throw Object.assign(new Error(), { name: 'Insecure' });
    const s = await navigator.mediaDevices.getUserMedia({
      audio: false, video: { facingMode: facing, width: { ideal: 2560 }, height: { ideal: 1920 } },
    });
    if (mine !== token) { s.getTracks().forEach((t) => t.stop()); return; }
    stream = s;
    video.srcObject = s;
    video.classList.toggle('mirror', facing === 'user');
    await video.play();
  } catch (e) {
    if (mine !== token) return;
    msg.hidden = false;
    $('#cam-msg-text').textContent = e.name === 'Insecure'
      ? 'Kameraet virker bare på en sikker adresse (https).'
      : ERRORS[e.name] ?? 'Kameraet kunne ikke starte. Prøv igjen.';
  }
}

export function stopCamera() {
  active = false;
  token++;
  cancelCount();
  stream?.getTracks().forEach((t) => t.stop());
  stream = null;
  video.srcObject = null;
  closeShot();
}

function cancelCount() {
  clearInterval(counting);
  counting = null;
  $('#count').textContent = '';
  $('#shutter').classList.remove('busy');
}

async function capture() {
  const vw = video.videoWidth, vh = video.videoHeight;
  if (!stream || !vw) return;
  // Samme utsnitt som vises på skjermen. Malen blir ikke med.
  const ratio = stage.classList.contains('wide') ? 4 / 3 : 3 / 4;
  const w = Math.min(vw, vh * ratio), h = w / ratio;
  const c = document.createElement('canvas');
  c.width = Math.round(w); c.height = Math.round(h);
  const g = c.getContext('2d');
  if (facing === 'user') { g.translate(c.width, 0); g.scale(-1, 1); }
  g.drawImage(video, (vw - w) / 2, (vh - h) / 2, w, h, 0, 0, c.width, c.height);
  stage.classList.remove('flash'); void stage.offsetWidth; stage.classList.add('flash');
  const blob = await new Promise((ok) => c.toBlob(ok, 'image/jpeg', 0.93));
  if (!active || !blob) return;
  shot = { blob, url: URL.createObjectURL(blob) };
  $('#shot-img').src = shot.url;
  $('#keep').disabled = false;
  $('#keep').textContent = 'Legg i galleriet';
  $('#camera').classList.add('has-shot');
  hooks.taken?.();
}

function closeShot() {
  if (shot) URL.revokeObjectURL(shot.url);
  shot = null;
  $('#shot-img').removeAttribute('src');
  $('#camera').classList.remove('has-shot');
}

/** Deler bildet til mobilens bildelager, eller laster det ned. */
export async function savePhoto(blob) {
  const name = `pose-${new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')}.jpg`;
  const file = new File([blob], name, { type: 'image/jpeg' });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}

$('#shutter').onclick = () => {
  if (counting) return cancelCount();
  if (!stream) return;
  if (!timer) return capture();
  let left = timer;
  $('#count').textContent = left;
  $('#shutter').classList.add('busy');
  counting = setInterval(() => {
    if (--left > 0) $('#count').textContent = left;
    else { cancelCount(); capture(); }
  }, 1000);
};
$('#timer').onclick = (e) => {
  timer = { 0: 3, 3: 10, 10: 0 }[timer];
  e.currentTarget.textContent = timer ? `Timer ${timer} s` : 'Timer av';
};
$('#switch').onclick = () => { facing = facing === 'user' ? 'environment' : 'user'; startCamera(); };
$('#flip').onclick = () => { view.flip = !view.flip; applyView(); };
$('#reset').onclick = () => { view = { x: 0, y: 0, s: 1, flip: view.flip }; applyView(); };
$('#grid').onclick = (e) => {
  const on = stage.classList.toggle('thirds');
  e.currentTarget.setAttribute('aria-pressed', on);
};
$('#opacity').oninput = (e) => { guide.style.opacity = e.target.value / 100; };
$('#retry').onclick = startCamera;
$('#retake').onclick = closeShot;
$('#save').onclick = () => shot && savePhoto(shot.blob);
$('#keep').onclick = async (e) => {
  const b = e.currentTarget;
  if (!shot) return;
  b.disabled = true;
  try { await hooks.keep(shot.blob); b.textContent = 'Lagt i galleriet'; } catch { b.disabled = false; b.textContent = 'Gikk ikke, prøv igjen'; }
};

// Dra malen med én finger, skaler med to.
const fingers = new Map();
const gesture = () => {
  const p = [...fingers.values()];
  const cx = p.reduce((a, q) => a + q.x, 0) / p.length, cy = p.reduce((a, q) => a + q.y, 0) / p.length;
  return { cx, cy, d: p.length > 1 ? Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y) : 0 };
};
stage.addEventListener('pointerdown', (e) => {
  if (shot || e.target.closest('button')) return;
  stage.setPointerCapture(e.pointerId);
  fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
});
stage.addEventListener('pointermove', (e) => {
  if (!fingers.has(e.pointerId)) return;
  const a = gesture();
  fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  const b = gesture(), r = stage.getBoundingClientRect();
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const s = a.d ? clamp(view.s * (b.d / a.d), 0.3, 3) : view.s;
  // Hold punktet mellom fingrene i ro mens malen skaleres.
  const ox = a.cx - r.left - r.width / 2, oy = a.cy - r.top - r.height / 2, k = s / view.s;
  view.x = clamp((ox - (ox - view.x * r.width) * k + b.cx - a.cx) / r.width, -1, 1);
  view.y = clamp((oy - (oy - view.y * r.height) * k + b.cy - a.cy) / r.height, -1, 1);
  view.s = s;
  applyView();
});
for (const t of ['pointerup', 'pointercancel']) stage.addEventListener(t, (e) => fingers.delete(e.pointerId));
stage.addEventListener('wheel', (e) => {
  e.preventDefault();
  view.s = Math.min(3, Math.max(0.3, view.s * (e.deltaY < 0 ? 1.05 : 0.95)));
  applyView();
}, { passive: false });
addEventListener('resize', applyView);

// Mobiler slår av kameraet når appen legges i bakgrunnen.
document.addEventListener('visibilitychange', () => {
  if (!active || shot) return;
  if (document.hidden) cancelCount();
  else if (!stream || stream.getTracks().some((t) => t.readyState === 'ended')) startCamera();
  else video.play().catch(() => {});
});
