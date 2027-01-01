// Posebiblioteket. Hver pose har to bilder i poses/, begge i 3:4:
//   <id>.jpg   dukken på svart bakgrunn (biblioteket)
//   <id>.webp  dukken uten bakgrunn (malen over kameraet)

export const CATEGORIES = ['Stående', 'Sittende', 'Bevegelse', 'Nærbilde', 'Par'];

export const POSES = [
  {
    id: 'omfavn', name: 'Omfavnelse', category: 'Par',
    model: ['Den bakerste legger begge armene rundt og hviler haken lett mot hodet foran.', 'Den forreste holder hendene løst mot ansiktet, uten å presse.', 'Stå helt inntil hverandre og senk skuldrene.'],
    camera: 'Hold mobilen i brysthøyde, og ta med fra livet og opp.',
  },
  {
    id: 'kyss', name: 'Kysset', category: 'Par',
    model: ['Den som lener seg bakover, holder armene rundt nakken til den andre.', 'Den som står, har føttene godt fra hverandre og støtter med en hånd på midjen.', 'Gå rolig inn i posen, og hold den bare noen sekunder.'],
    camera: 'Ta bildet rett fra siden, så begge profilene synes. Få med føttene.',
  },
  {
    id: 'ettben', name: 'På ett bein', category: 'Par',
    model: ['Stå tett, og bruk armen rundt skulderen som støtte.', 'Bøy det ytterste beinet og la føttene møtes på midten.', 'Strekk den frie armen ut for balansen.'],
    camera: 'Stå rett foran i hoftehøyde, og ta flere bilder på rad.',
  },
  {
    id: 'sitt', name: 'Hodet i hendene', category: 'Sittende',
    model: ['Sitt på noe lavt, med knærne og føttene samlet.', 'Sett albuene på knærne og hvil hodet lett i hendene.', 'Legg hodet litt på skakke og slapp av i fingrene.'],
    camera: 'Gå ned på kne, så mobilen er på høyde med ansiktet.',
  },
  {
    id: 'ovenfra', name: 'Ovenfra', category: 'Sittende',
    model: ['Sitt på gulvet og støtt deg på den ene hånden.', 'Bøy knærne og la det ene beinet falle ut til siden.', 'Løft solbrillene mot kameraet og se opp.'],
    camera: 'Stå over og hold mobilen rett ned. Hold den godt fast.',
  },
].map((p) => ({ ...p, image: `poses/${p.id}.jpg`, guide: `poses/${p.id}.webp` }));
