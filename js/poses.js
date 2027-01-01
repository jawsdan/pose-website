// Posebiblioteket. Legg til en pose ved å kopiere et objekt og flytte leddene.
// L/R betyr venstre/høyre I BILDET. s=skulder e=albue w=håndledd h=hofte k=kne a=ankel t=tå

const studio = (wall, floor, extra = '') =>
  `<path d="M0 0H300V400H0Z" fill="${wall}"/><path d="M0 318Q150 300 300 318V400H0Z" fill="${floor}"/>${extra}`;
const shadow = (x, y, rx) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="6" fill="#000" opacity=".18"/>`;

export const CATEGORIES = ['Stående', 'Sittende', 'Bevegelse', 'Nærbilde', 'Par'];

export const POSES = [
  {
    id: 'hand-i-lommen', name: 'Hånd i lommen', category: 'Stående',
    model: ['Legg vekten på det ene beinet og la det andre kneet slappe av.', 'La tommelen stikke ut av lommen, så ser hånden mindre stiv ut.', 'Senk skuldrene og pust ut rett før bildet tas.'],
    camera: 'Hold mobilen i hoftehøyde. Da virker beina lengre.',
    scene: studio('#e4572e', '#c94520', shadow(150, 352, 62)),
    people: [{
      head: [144, 72], neck: [147, 101], tilt: -5, look: -0.3, sL: [122, 115], sR: [173, 111], hL: [137, 194], hR: [163, 198],
      eL: [103, 156], wL: [123, 190], eR: [186, 160], wR: [189, 202], kL: [133, 270], aL: [137, 341], tL: [128, 350], kR: [178, 268], aR: [182, 340], tR: [197, 348],
      order: ['hair', 'legR', 'legL', 'armL', 'torso', 'head', 'armR'], colors: { top: '#fff3e3', legs: '#1f2a44' },
    }],
  },
  {
    id: 'over-skulderen', name: 'Over skulderen', category: 'Stående',
    model: ['Stå med ryggen til og vri bare hodet tilbake mot kameraet.', 'Slipp skulderen nærmest kameraet litt ned.', 'Se forbi kameraet først, og så inn i det.'],
    camera: 'Stå i øyehøyde og gå litt nærmere enn du tror.',
    scene: studio('#3b6ea5', '#2c5683', `<circle cx="222" cy="104" r="46" fill="#f6c667"/>${shadow(150, 352, 55)}`),
    people: [{
      head: [156, 72], neck: [150, 101], tilt: 8, look: 0.9, hair: 'bun', sL: [124, 112], sR: [175, 115], hL: [135, 196], hR: [163, 194],
      eL: [112, 158], wL: [116, 202], eR: [190, 158], wR: [181, 200], kL: [138, 270], aL: [135, 341], tL: [132, 346], kR: [160, 268], aR: [170, 338], tR: [177, 345],
      order: ['legR', 'legL', 'armL', 'armR', 'torso', 'hair', 'head'], colors: { top: '#f7d9c4', legs: '#14213d', skin: '#8d5a3b' },
    }],
  },
  {
    id: 'hand-i-haret', name: 'Hånd i håret', category: 'Stående',
    model: ['Løft albuen ut til siden, ikke frem mot kameraet.', 'Rør håret så vidt. Ikke ta tak i det.', 'Skyv hoften ut mot den siden der armen er løftet.'],
    camera: 'Gi plass over albuen, så den ikke blir kuttet.',
    scene: studio('#2f7f86', '#24676d', shadow(150, 352, 55)),
    people: [{
      head: [150, 76], neck: [151, 103], tilt: 7, look: 0.3, hair: 'long', sway: -4, sleeves: 'short', sL: [126, 116], sR: [175, 110], hL: [139, 197], hR: [166, 193],
      eL: [108, 156], wL: [125, 190], eR: [203, 78], wR: [170, 58], kL: [126, 268], aL: [121, 340], tL: [109, 348], kR: [165, 269], aR: [157, 341], tR: [164, 351],
      order: ['hair', 'legL', 'legR', 'torso', 'head', 'armL', 'armR'], colors: { top: '#5b2a3c', legs: '#f7efe6', hair: '#6b2f16', skin: '#e9b793', shoes: '#5b2a3c' },
    }],
  },
  {
    id: 'armer-i-kors', name: 'Armene i kors', category: 'Stående',
    model: ['Hold armene løst, litt ut fra kroppen.', 'Vri overkroppen litt bort fra kameraet.', 'Stå med beina i skulderbredde.'],
    camera: 'Øyehøyde, rett forfra. Fint til profilbilder.',
    scene: studio('#4d7c64', '#3b6350', shadow(150, 352, 66)),
    people: [{
      head: [150, 70], neck: [150, 100], look: 0.15, sL: [121, 112], sR: [179, 112], hL: [136, 196], hR: [164, 196], waist: 0.92,
      eL: [111, 158], wL: [158, 149], eR: [189, 158], wR: [143, 158], kL: [128, 270], aL: [123, 341], tL: [113, 350], kR: [172, 270], aR: [177, 341], tR: [187, 350],
      colors: { top: '#f0c048', legs: '#22302b', skin: '#6f452f', hair: '#17110f' },
    }],
  },
  {
    id: 'mot-veggen', name: 'Len deg mot veggen', category: 'Stående',
    model: ['Hvil øvre del av ryggen mot veggen og skyv hoften litt frem.', 'Sett den ene foten flatt mot veggen.', 'Se ut av bildet, mot den åpne siden.'],
    camera: 'Ta bildet fra siden og la det være luft i blikkretningen.',
    scene: studio('#f3d9a4', '#d9b777', `<path d="M222 0H300V400H222Z" fill="#b5533c"/><path d="M222 70H300M222 140H300M222 210H300M222 280H300M222 350H300M260 0V70M244 70V140M278 140V210M248 210V280M272 280V350" stroke="#9c4330" stroke-width="3"/>${shadow(180, 354, 42)}`),
    people: [{
      head: [190, 78], neck: [199, 106], tilt: -4, look: -1, sL: [200, 120], sR: [207, 120], hL: [185, 200], hR: [191, 200], waist: 1.05,
      eL: [189, 166], wL: [169, 203], eR: [207, 166], wR: [190, 204], kL: [150, 258], aL: [207, 288], tL: [212, 301], kR: [184, 274], aR: [181, 344], tR: [162, 349],
      order: ['hair', 'armR', 'legR', 'legL', 'torso', 'head', 'armL'], colors: { top: '#2e4057', legs: '#48639c', hair: '#3a2618' },
    }],
  },
  {
    id: 'pa-krakken', name: 'På krakken', category: 'Sittende',
    model: ['Sitt helt ytterst på krakken.', 'Hvil underarmene på lårene og la hendene møtes.', 'Len deg frem fra hoften og hold nakken lang.'],
    camera: 'Gå ned på kne, så kameraet er i brysthøyde.',
    scene: studio('#8fa6c9', '#7088ae', `${shadow(150, 356, 70)}<path d="M112 240H188V254H112ZM120 254H130L122 356H112ZM170 254H180L188 356H178Z" fill="#5a3825"/>`),
    people: [{
      head: [150, 112], neck: [150, 140], sL: [121, 154], sR: [179, 154], hL: [136, 232], hR: [164, 232], waist: 0.95,
      eL: [108, 204], wL: [141, 236], eR: [192, 204], wR: [159, 236], kL: [106, 250], aL: [112, 338], tL: [101, 349], kR: [194, 250], aR: [188, 338], tR: [199, 349],
      colors: { top: '#d1495b', legs: '#23283b', hair: '#1c1513' },
    }],
  },
  {
    id: 'pa-gulvet', name: 'På gulvet', category: 'Sittende',
    model: ['Trekk knærne opp og hvil armene løst på dem.', 'Rett ryggen og len deg bitte litt bakover.', 'Snu ansiktet mot lyset.'],
    camera: 'Helt ned på gulvet. Hold mobilen like høyt som knærne.',
    scene: studio('#d8c3e0', '#bda2c9', `<path d="M30 40H120V190H30Z" fill="#fff7dd"/><path d="M75 40V190M30 115H120" stroke="#d8c3e0" stroke-width="5"/>${shadow(160, 352, 90)}`),
    people: [{
      head: [118, 186], neck: [115, 215], tilt: 4, look: 1, hair: 'bun', sL: [108, 230], sR: [116, 230], hL: [110, 328], hR: [118, 328], waist: 1.05,
      eL: [142, 262], wL: [182, 264], eR: [148, 258], wR: [188, 258], kL: [182, 276], aL: [204, 340], tL: [224, 347], kR: [194, 272], aR: [220, 338], tR: [240, 345],
      order: ['hair', 'armR', 'legR', 'legL', 'torso', 'head', 'armL'], colors: { top: '#ef8354', legs: '#3d405b', skin: '#a86f4c' },
    }],
  },
  {
    id: 'ga-mot-kamera', name: 'Gå mot kameraet', category: 'Bevegelse',
    model: ['Gå sakte, og sett føttene nesten på én linje.', 'La armene svinge naturlig.', 'Se opp akkurat idet foten treffer bakken.'],
    camera: 'Ta mange bilder på rad. Ett av dem treffer steget.',
    scene: `<path d="M0 0H300V230H0Z" fill="#a9d3e0"/><path d="M0 110H70V230H0ZM230 80H300V230H230Z" fill="#6f95a6"/><path d="M70 150H112V230H70ZM192 140H230V230H192Z" fill="#88b0bf"/><path d="M0 230H300V400H0Z" fill="#59656f"/><path d="M146 230H154L160 290H140ZM134 330H166L172 400H128Z" fill="#e8e4d8"/>${shadow(152, 354, 42)}`,
    people: [{
      head: [151, 72], neck: [150, 101], tilt: 3, hair: 'long', sway: 12, sL: [125, 113], sR: [175, 111], hL: [137, 196], hR: [163, 194],
      eL: [107, 154], wL: [121, 192], eR: [194, 152], wR: [199, 196], kL: [141, 270], aL: [148, 344], tL: [148, 356], kR: [166, 264], aR: [161, 322], tR: [165, 333],
      order: ['hair', 'armR', 'legR', 'legL', 'torso', 'head', 'armL'], colors: { top: '#e9b44c', legs: '#f6f1e7', hair: '#4a2c1a', shoes: '#b33f2e' },
    }],
  },
  {
    id: 'hopp', name: 'Hopp', category: 'Bevegelse',
    model: ['Bøy knærne godt før du hopper.', 'Kast armene opp og ut.', 'Smil på vei opp, ikke først når du er på toppen.'],
    camera: 'Hold mobilen lavt og ta bildet på toppen av hoppet.',
    scene: studio('#f5c62c', '#dca916', shadow(150, 366, 44)),
    people: [{
      head: [150, 82], neck: [150, 110], tilt: -6, hair: 'long', sway: 0, sleeves: 'short', sL: [125, 121], sR: [175, 121], hL: [137, 200], hR: [163, 200],
      eL: [88, 88], wL: [66, 46], eR: [212, 92], wR: [238, 54], kL: [100, 244], aL: [72, 304], tL: [58, 312], kR: [204, 236], aR: [194, 302], tR: [206, 314],
      colors: { top: '#1d6f8c', legs: '#b93a5b', skin: '#7d4f35', hair: '#1b1210' },
    }],
  },
  {
    id: 'hand-ved-haken', name: 'Hånd ved haken', category: 'Nærbilde',
    model: ['La fingrene så vidt berøre kjeven.', 'Skyv haken litt frem og ned.', 'Slapp av i hånden og vis siden av den, ikke håndflaten.'],
    camera: 'Litt over øyehøyde. Bruk 2x zoom i stedet for å gå helt inntil.',
    scene: '<path d="M0 0H300V400H0Z" fill="#7b2d43"/><path d="M190 0H300V400H100Z" fill="#953b53"/>',
    people: [{
      at: [-255, -125, 2.7],
      head: [150, 104], neck: [150, 133], tilt: 5, look: 0.25, hair: 'long', sway: 4, sL: [122, 147], sR: [178, 147], hL: [134, 230], hR: [166, 230], waist: 0.95,
      eL: [108, 190], wL: [118, 232], eR: [190, 180], wR: [166, 131], kL: [134, 300], aL: [134, 360], tL: [134, 366], kR: [166, 300], aR: [166, 360], tR: [166, 366],
      order: ['hair', 'legL', 'legR', 'torso', 'head', 'armL', 'armR'], colors: { top: '#f3e2cf', hair: '#1f1514', skin: '#dba27d' },
    }],
  },
  {
    id: 'arm-rundt', name: 'Arm rundt skulderen', category: 'Par',
    model: ['Stå tett, hofte mot hofte.', 'Len hodene lett mot hverandre.', 'Ha den ytterste hånden avslappet eller i lommen.'],
    camera: 'Hold mobilen i brysthøyde og sentrer mellomrommet mellom hodene.',
    scene: studio('#f0895f', '#c6603f', `<circle cx="150" cy="150" r="92" fill="#fbd38a"/>${shadow(150, 354, 88)}`),
    people: [
      {
        at: [38, 0], head: [148, 88], neck: [149, 114], tilt: -8, look: -0.2, hair: 'long', sway: 6, sL: [126, 126], sR: [172, 126], hL: [136, 204], hR: [160, 204],
        eL: [116, 166], wL: [122, 204], eR: [188, 168], wR: [182, 208], kL: [136, 274], aL: [133, 341], tL: [126, 350], kR: [163, 274], aR: [168, 341], tR: [177, 350],
        colors: { top: '#fff4e4', legs: '#2d4a53', hair: '#8a4a22', skin: '#eab992' },
      },
      {
        at: [-42, 0], head: [154, 70], neck: [151, 100], tilt: 7, look: 0.2, sL: [122, 112], sR: [180, 112], hL: [137, 198], hR: [165, 198], waist: 0.92,
        eL: [103, 156], wL: [122, 192], eR: [222, 124], wR: [250, 138], kL: [132, 271], aL: [128, 341], tL: [119, 350], kR: [168, 271], aR: [170, 341], tR: [178, 350],
        order: ['legL', 'legR', 'armL', 'torso', 'head', 'armR'], colors: { top: '#264653', legs: '#1b1f2b', skin: '#8a5a3c', hair: '#17110f' },
      },
    ],
  },
  {
    id: 'hand-i-hand', name: 'Hånd i hånd', category: 'Par',
    model: ['Gå i takt, med en armlengde mellom dere.', 'Se på hverandre, ikke på kameraet.', 'Snakk sammen mens bildet tas, så blir smilene ekte.'],
    camera: 'Gå baklengs foran paret, eller stå stille og ta mange bilder på rad.',
    scene: `<path d="M0 0H300V400H0Z" fill="#bfe0d2"/><path d="M0 236Q80 190 160 226T300 206V400H0Z" fill="#6ba583"/><path d="M0 290Q150 268 300 290V400H0Z" fill="#e7cf9b"/>${shadow(84, 354, 34)}${shadow(216, 354, 34)}`,
    people: [
      {
        at: [-64, 0], head: [152, 72], neck: [150, 101], look: 0.8, sL: [122, 113], sR: [177, 113], hL: [137, 197], hR: [163, 197], waist: 0.92,
        eL: [106, 155], wL: [98, 196], eR: [196, 157], wR: [211, 196], kL: [140, 270], aL: [146, 344], tL: [148, 355], kR: [168, 265], aR: [163, 324], tR: [168, 334],
        order: ['legR', 'legL', 'torso', 'head', 'armL', 'armR'], colors: { top: '#d95d39', legs: '#26374d' },
      },
      {
        at: [66, 0], head: [148, 88], neck: [150, 115], look: -0.8, hair: 'long', sway: 4, sL: [127, 127], sR: [172, 127], hL: [138, 204], hR: [161, 204],
        eL: [106, 166], wL: [86, 196], eR: [190, 165], wR: [198, 205], kL: [135, 270], aL: [140, 326], tL: [137, 336], kR: [159, 274], aR: [153, 344], tR: [152, 355],
        colors: { top: '#fff6e0', legs: '#8c2f4b', hair: '#241815', skin: '#9c6646', shoes: '#26374d' },
      },
    ],
  },
];
