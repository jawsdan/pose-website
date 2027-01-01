// Tegner en person ut fra leddpunkter. Samme ledd gir både eksempelbildet
// (fargelagt scene) og kameramalen (omriss), så de to alltid stemmer overens.
// Koordinater: et bilde er 300 x 400.

let uid = 0;
const n = (v) => Math.round(v * 10) / 10;

/** Avsmalnende «pølse» mellom to sirkler. */
function limb([x1, y1], r1, [x2, y2], r2) {
  const d = Math.hypot(x2 - x1, y2 - y1);
  if (d <= Math.abs(r1 - r2) + 0.1) return ball(r1 > r2 ? [x1, y1] : [x2, y2], Math.max(r1, r2));
  const a = Math.atan2(y2 - y1, x2 - x1);
  const p = Math.acos((r1 - r2) / d);
  const at = (x, y, r, t) => `${n(x + r * Math.cos(t))} ${n(y + r * Math.sin(t))}`;
  const wide = p > Math.PI / 2 ? 1 : 0;
  return `M${at(x1, y1, r1, a + p)}L${at(x2, y2, r2, a + p)}` +
    `A${r2} ${r2} 0 ${wide} 0 ${at(x2, y2, r2, a - p)}L${at(x1, y1, r1, a - p)}` +
    `A${r1} ${r1} 0 ${1 - wide} 0 ${at(x1, y1, r1, a + p)}Z`;
}
const ball = ([x, y], r) => `M${n(x - r)} ${n(y)}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** Ellipse rotert `deg` grader. */
function oval([x, y], rx, ry, deg = 0) {
  const t = (deg * Math.PI) / 180, dx = rx * Math.cos(t), dy = rx * Math.sin(t);
  return `M${n(x - dx)} ${n(y - dy)}A${rx} ${ry} ${deg} 1 0 ${n(x + dx)} ${n(y + dy)}A${rx} ${ry} ${deg} 1 0 ${n(x - dx)} ${n(y - dy)}Z`;
}

function torso(f) {
  const { sL, sR, hL, hR, neck } = f;
  const mS = mix(sL, sR, 0.5), mH = mix(hL, hR, 0.5);
  const w = f.waist ?? 0.8;
  const c = mix(mS, mH, 0.62);
  const half = ((Math.hypot(sR[0] - sL[0], sR[1] - sL[1]) + Math.hypot(hR[0] - hL[0], hR[1] - hL[1])) / 4 + 5) * w;
  const ax = Math.atan2(mH[1] - mS[1], mH[0] - mS[0]);
  const nx = Math.sin(ax), ny = -Math.cos(ax);
  const wR = [c[0] + nx * half, c[1] + ny * half], wL = [c[0] - nx * half, c[1] - ny * half];
  const p = (q) => `${n(q[0])} ${n(q[1])}`;
  return limb(sL, 9, sR, 9) + limb(hL, 14, hR, 14) + limb(mix(neck, mS, 0.3), 9, mS, 13) +
    // Samme omløpsretning som limb(), ellers blir det hull der formene overlapper.
    `M${p(sL)}L${n(sL[0] - nx * 8)} ${n(sL[1] - ny * 8)}Q${p(wL)} ${n(hL[0] - nx * 13)} ${n(hL[1] - ny * 13)}L${p(hL)}L${p(hR)}` +
    `L${n(hR[0] + nx * 13)} ${n(hR[1] + ny * 13)}Q${p(wR)} ${n(sR[0] + nx * 8)} ${n(sR[1] + ny * 8)}L${p(sR)}Z`;
}

/** Returnerer lag bakfra og forover; hvert lag er en liste [sti, farge]. */
function layers(f) {
  const c = { skin: '#c98d68', hair: '#2b1d1a', top: '#f4f1ea', legs: '#27324a', shoes: '#f4f1ea', ...f.colors };
  const leg = (h, k, a, t) => [
    [limb(mix(k, a, 0.75), 6.5, a, 5.5), c.skin],
    [limb(a, 5.5, t, 4.5), c.shoes],
    [limb(h, 14.5, k, 9.5) + limb(k, 9.5, mix(k, a, 0.86), f.wide ? 10 : 7.5), c.legs],
  ];
  const arm = (s, e, w) => {
    const d = Math.hypot(w[0] - e[0], w[1] - e[1]) || 1;
    const tip = mix(e, w, 1 + 9 / d);
    const skin = limb(e, 6, w, 4.3) + limb(w, 4.6, tip, 4);
    return f.sleeves === 'short'
      ? [[limb(s, 7.5, e, 6) + skin, c.skin], [limb(s, 9, mix(s, e, 0.55), 8.5), c.top]]
      : [[skin, c.skin], [limb(s, 9, e, 7) + limb(e, 7, mix(e, w, 0.88), 5.8), c.top]];
  };
  const [hx, hy] = f.head, tilt = f.tilt ?? 0, look = f.look ?? 0;
  const head = [];
  head.push([limb(f.neck, 7, mix(f.neck, f.head, 0.6), 7), c.skin]);
  if (f.back) {
    head.push([oval([hx, hy], 16, 19.5, tilt), c.hair]);
  } else {
    head.push([oval([hx - look * 4, hy - 3], 16.5, 18.5, tilt), c.hair]);
    head.push([oval([hx + look * 3.5, hy + 3], 13 - Math.abs(look) * 1.5, 16.5, tilt) +
      (Math.abs(look) > 0.7 ? limb([hx + look * 11, hy + 1], 3, [hx + look * 15.5, hy + 5], 1.8) : ''), c.skin]);
    // Lugg
    head.push([oval([hx - look * 3, hy - 13], 13.5, 7.5, tilt - look * 14), c.hair]);
  }
  const hair = [];
  if (f.hair === 'long') hair.push([limb([hx - look * 6, hy], 16, [hx - look * 9 + (f.sway ?? 0), hy + 38], 12), c.hair]);
  if (f.hair === 'bun') hair.push([ball([hx - look * 9, hy - 22], 8), c.hair]);

  const parts = {
    hair, head,
    torso: [[torso(f), c.top], [limb(f.hL, 14.9, f.hR, 14.9), c.legs]],
    legL: leg(f.hL, f.kL, f.aL, f.tL), legR: leg(f.hR, f.kR, f.aR, f.tR),
    armL: arm(f.sL, f.eL, f.wL), armR: arm(f.sR, f.eR, f.wR),
  };
  const base = f.back ? ['legL', 'legR', 'armL', 'armR', 'torso', 'head', 'hair'] : ['hair', 'legL', 'legR', 'torso', 'head', 'armL', 'armR'];
  return (f.order ?? base).map((k) => parts[k]).filter((l) => l.length);
}

const place = (f) => (f.at ? ` transform="translate(${f.at[0]} ${f.at[1]}) scale(${f.at[2] ?? 1})"` : '');
const paths = (l) => l.map(([d, c]) => `<path d="${d}" fill="${c}"/>`).join('');

/** Fargelagt eksempelbilde. */
export function exampleSVG(pose) {
  const people = pose.people.map((f) => `<g${place(f)}>${layers(f).map(paths).join('')}</g>`).join('');
  return `<svg viewBox="0 0 300 400" role="img" aria-label="Eksempel: ${pose.name}" preserveAspectRatio="xMidYMid slice">${pose.scene}${people}${pose.front ?? ''}</svg>`;
}

/** Gjennomsiktig mal til kameraet: omriss der fremre kroppsdeler dekker bakre. */
export function guideSVG(pose) {
  const people = pose.people.map((f) => {
    const ls = layers(f).map((l) => l.map(([d]) => d).join(''));
    const w = 2.4 / (f.at?.[2] ?? 1);
    const id = `m${uid++}`;
    const masks = ls.map((_, i) =>
      `<mask id="${id}-${i}" maskUnits="userSpaceOnUse" x="-300" y="-300" width="900" height="1000"><path d="M-300-300H600V700H-300Z" fill="#fff"/><path d="${ls.slice(i).join('')}" fill="#000"/></mask>`).join('');
    const stroke = (color, width) => ls.map((d, i) =>
      `<g mask="url(#${id}-${i})"><path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round"/></g>`).join('');
    return `<g${place(f)}><defs>${masks}</defs><path d="${ls.join('')}" fill="#fff" fill-opacity=".2"/>${stroke('rgba(0,0,0,.45)', w * 3.2)}${stroke('#fff', w * 2)}</g>`;
  }).join('');
  return `<svg viewBox="0 0 300 400" aria-hidden="true">${people}</svg>`;
}
