// Posebiblioteket. Hver pose har to bilder i poses/, begge i 3:4 (4:3 med wide: true):
//   <id>-dukke.webp  dukken uten bakgrunn (biblioteket)
//   <id>-scene.webp  dukken med dempet bakgrunn (biblioteket, for poser med scene: true)
//   <id>.webp        samme dukke med hvit kant (malen over kameraet)
// Nye poser må også inn i listen i sw.js, så de virker uten nett.

export const CATEGORIES = ['Mann', 'Dame', 'Par'];

export const POSES = [
  {
    id: 'paris', name: 'Tett sammen', category: 'Par',
    model: ['Den bakerste legger armen løst over skulderen og lener hodet inntil.', 'Den forreste holder lett rundt håndleddet til den andre.', 'Ha den ledige hånden i lommen, og se hver deres vei.'],
    camera: 'Stå litt lavt og ta med fra lårene og opp.',
  },
  {
    id: 'vifte', name: 'Med vifte', category: 'Dame', scene: true,
    model: ['Len hoften lett mot et rekkverk eller en lav mur, og støtt den ene hånden på kanten.', 'Hold viften ved kinnet, så den dekker litt av ansiktet.', 'Kryss det ene kneet foran det andre.'],
    camera: 'Hold mobilen i hoftehøyde, så beina virker lengre. Ingen vifte? Bruk en hatt eller en bok.',
  },
  {
    id: 'nakke', name: 'Nært kyss', category: 'Par',
    model: ['Den ene lener seg inn fra siden og holder en hånd bak sin egen nakke.', 'Den andre lener hodet bakover og løfter haken.', 'Lukk øynene og stopp rett før dere møtes.'],
    camera: 'Gå tett på, og la skuldrene bli kuttet i kanten av bildet.',
  },
  {
    id: 'kafe', name: 'På kafé', category: 'Dame',
    model: ['Sitt på skrå ved bordet med beina i kors.', 'Sett albuen på bordet og hvil kinnet lett i hånden.', 'Legg den andre armen foran deg på bordet.'],
    camera: 'Sitt rett overfor, med mobilen på høyde med ansiktet. Få med koppen.',
  },
  {
    id: 'kors', name: 'Armene i kors', category: 'Mann', scene: true,
    model: ['Hold armene løst i kors, og la den ene hånden hvile synlig på overarmen.', 'Snu hodet til siden og se ut av bildet.', 'Stå stødig med beina litt fra hverandre, og senk skuldrene.'],
    camera: 'Hold mobilen i brysthøyde, og ta med fra lårene og opp.',
  },
  {
    id: 'kyss', name: 'Kysset', category: 'Par',
    model: ['Den som lener seg bakover, holder armene rundt nakken til den andre.', 'Den som står, har føttene godt fra hverandre og støtter med en hånd på midjen.', 'Gå rolig inn i posen, og hold den bare noen sekunder.'],
    camera: 'Ta bildet rett fra siden, så begge profilene synes. Få med føttene.',
  },
  {
    id: 'trapp', name: 'I trappen', category: 'Dame', scene: true,
    model: ['Sitt på et trappetrinn med beina samlet ned mot siden.', 'Sett albuen på kneet og hvil kinnet lett i hånden.', 'La den andre armen ligge avslappet over låret.'],
    camera: 'Stå noen trinn ned og litt på skrå. Hold mobilen på høyde med knærne.',
  },
  {
    id: 'hold', name: 'Hold rundt', category: 'Par',
    model: ['Den bakerste legger begge armene rundt den andre.', 'Den forreste legger armene i kors og lener hodet bakover mot skulderen.', 'Stå helt inntil hverandre, og se samme vei.'],
    camera: 'Hold mobilen i hoftehøyde, og få med føttene.',
  },
  {
    id: 'bord', name: 'Ved kafébordet', category: 'Dame',
    model: ['Len den ene underarmen på bordet, og la hånden henge løst.', 'Legg den andre hånden på toppen av hodet, med albuen ut til siden.', 'Kryss beina og strekk dem ut på skrå.'],
    camera: 'Gå litt bakover, så både bordet og føttene kommer med.',
  },
  {
    id: 'park', name: 'På parkbenken', category: 'Dame', scene: true,
    model: ['Sitt litt på skrå på benken, og kryss beina.', 'Legg den ene armen over ryggen på benken.', 'Ta en slurk av koppen og se til siden.'],
    camera: 'Gå ned på høyde med benken, og få med skoene.',
  },
  {
    id: 'tennis', name: 'Tenniskysset', category: 'Par',
    model: ['Stå tett, med en hånd rundt midjen.', 'Den forreste løfter den ene foten bak seg og strekker seg opp.', 'Hold racketene løst ned langs siden.'],
    camera: 'Få med hele kroppen og litt luft rundt. Ta bildet i brysthøyde.',
  },
  {
    id: 'kant', name: 'På kanten', category: 'Dame', scene: true,
    model: ['Sitt på en lav kant eller et trinn, og len skulderen mot veggen.', 'Trekk opp det ene kneet og fold hendene rundt ankelen.', 'Strekk det andre beinet frem, og se til siden.'],
    camera: 'Sett deg på huk, så mobilen er på høyde med knærne.',
  },
  {
    id: 'omfavn', name: 'Omfavnelse', category: 'Par',
    model: ['Den bakerste legger begge armene rundt og hviler haken lett mot hodet foran.', 'Den forreste holder hendene løst mot ansiktet, uten å presse.', 'Stå helt inntil hverandre og senk skuldrene.'],
    camera: 'Hold mobilen i brysthøyde, og ta med fra livet og opp.',
  },
  {
    id: 'capskyss', name: 'Kyss på kinnet', category: 'Par',
    model: ['Sitt tett, og legg armen løst rundt skuldrene til den andre.', 'Den ene kysser kinnet, og den andre løfter haken litt.', 'Snu capsen bak frem, så skyggen ikke er i veien.'],
    camera: 'Ta med fra livet og opp, med mobilen i brysthøyde.',
  },
  {
    id: 'hvile', name: 'Hvil på hendene', category: 'Dame', wide: true,
    model: ['Len deg over et bord, eller ligg på magen.', 'Legg hendene oppå hverandre, og hvil kinnet lett på dem.', 'Senk skuldrene, og la albuene peke ut til hver sin side.'],
    camera: 'Hold mobilen på høyde med bordplaten. Snu gjerne mobilen på siden.',
  },
  {
    id: 'kopp', name: 'Plukk opp koppen', category: 'Dame',
    model: ['Sett koppen på bakken rett ved føttene.', 'Bøy deg fra hoften med nesten strake bein, og strekk den ene armen ned.', 'Hold vesken i den andre hånden.'],
    camera: 'Hold mobilen i knehøyde. Hodet og ryggen skal kuttes i toppen av bildet.',
  },
  {
    id: 'bro', name: 'Kysset ved rekkverket', category: 'Par', scene: true,
    model: ['Den ene lener seg bakover mot et solid rekkverk eller en stolpe, med beina strakt frem.', 'Den andre lener seg inntil og legger armene rundt nakken.', 'Løft den ene foten bak, og stå på tå med den andre.'],
    camera: 'Ta bildet rett fra siden. Sjekk at rekkverket er trygt å lene seg på.',
  },
  {
    id: 'benk', name: 'Tilbakelent', category: 'Dame', scene: true,
    model: ['Sitt på en lav mur eller benk, og støtt deg på den ene hånden bak deg.', 'Kryss beina og strekk dem ut på skrå mot kameraet.', 'Rett ryggen, og sett vesken ved siden av deg.'],
    camera: 'Hold mobilen i brysthøyde, og få med skoene nederst.',
  },
  {
    id: 'speil', name: 'Speilselfie', category: 'Par',
    model: ['Den ene holder mobilen foran ansiktet, og den andre kysser på hodet.', 'Ha den ene hånden i lommen og den andre rundt midjen.', 'Kryss det ene beinet foran det andre.'],
    camera: 'La en tredje person ta bildet rett forfra, så malen passer.',
  },
  {
    id: 'handihand', name: 'Hånd i hånd', category: 'Par',
    model: ['Stå tett, med ryggen mot kameraet.', 'Snu hodene mot hverandre og kyss.', 'Hold hverandre i hånden mellom dere, med løse armer.'],
    camera: 'Stå bak dem med mobilen i brysthøyde, og ta med fra knærne og opp.',
  },
  {
    id: 'caps', name: 'Drømmeren', category: 'Dame', scene: true,
    model: ['Sitt på en lav mur med den ene foten ned mot bakken.', 'Sett den andre foten opp på kanten, med albuen på kneet.', 'Hvil kinnet i hånden og se langt til siden.'],
    camera: 'Stå rett foran, et stykke unna, så utsikten også får plass.',
  },
  {
    id: 'tett', name: 'Kyss på tå', category: 'Par',
    model: ['Den høyeste bøyer seg frem og holder rundt midjen.', 'Den andre legger hendene på skulderen og nakken, og lener seg litt bakover.', 'Stå på tå med den ene foten, og løft den andre bak.'],
    camera: 'Ta bildet rett fra siden, og få med føttene.',
  },
  {
    id: 'skulder', name: 'Bar skulder', category: 'Dame',
    model: ['Sitt på en høy kant, og støtt den ene hånden ved siden av deg.', 'Trekk opp det ene kneet, og la det andre beinet henge ned.', 'Legg hånden på skulderen, og hodet på skakke mot den andre siden.'],
    camera: 'Stå rett foran, og hold mobilen på høyde med kneet.',
  },
  {
    id: 'fang', name: 'I armkroken', category: 'Par',
    model: ['Den bakerste sitter på en lav kant, og den andre på gulvet mellom beina.', 'Den bakerste holder hånden lett under haken. Ikke press mot halsen.', 'Den forreste holder rundt håndleddet og ser opp.'],
    camera: 'Gå ned på kne, og få med alle føttene.',
  },
  {
    id: 'sitt', name: 'Hodet i hendene', category: 'Dame',
    model: ['Sitt på noe lavt, med knærne og føttene samlet.', 'Sett albuene på knærne og hvil hodet lett i hendene.', 'Legg hodet litt på skakke og slapp av i fingrene.'],
    camera: 'Gå ned på kne, så mobilen er på høyde med ansiktet.',
  },
  {
    id: 'ettben', name: 'På ett bein', category: 'Par', scene: true,
    model: ['Stå tett, og bruk armen rundt skulderen som støtte.', 'Bøy det ytterste beinet og la føttene møtes på midten.', 'Strekk den frie armen ut for balansen.'],
    camera: 'Stå rett foran i hoftehøyde, og ta flere bilder på rad.',
  },
  {
    id: 'ovenfra', name: 'Ovenfra', category: 'Dame',
    model: ['Sitt på gulvet og støtt deg på den ene hånden.', 'Bøy knærne og la det ene beinet falle ut til siden.', 'Løft solbrillene mot kameraet og se opp.'],
    camera: 'Stå over og hold mobilen rett ned. Hold den godt fast.',
  },
].map((p) => ({ ...p, image: `poses/${p.id}-${p.scene ? 'scene' : 'dukke'}.webp`, guide: `poses/${p.id}.webp` }));
