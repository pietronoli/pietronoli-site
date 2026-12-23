// ============================================================================
// "COSA FARE NEI DINTORNI" della pagina Celle Ligure (italiano e inglese).
// La sezione compare solo se c'è almeno una voce. Una voce per luogo o attività:
//   { titolo: { it: 'Titolo', en: 'Title' }, testo: { it: '...', en: '...' }, distanza: { it: '5 min a piedi', en: '5 min on foot' } }
// "distanza" è facoltativo.
// ============================================================================
export type Dintorno = {
  titolo: { it: string; en: string };
  testo: { it: string; en: string };
  distanza?: { it: string; en: string };
  foto?: string; // nome del file in public/img/celle/dintorni/ (senza cartella), facoltativo
  fotoAlt?: { it: string; en: string };
  fotoNota?: { it: string; en: string }; // piccola didascalia sotto la foto, facoltativa
};
export const dintorni: Dintorno[] = [
  {
    titolo: { it: 'Le spiagge consigliate', en: 'Recommended beaches' },
    foto: 'spiagge.jpg',
    fotoAlt: { it: "La spiaggia di Celle Ligure con file di ombrelloni blu e il mare", en: "The beach at Celle Ligure with rows of blue umbrellas and the sea" },
    testo: {
      it: 'I bagni Augustus (la più vicina all\'appartamento), i bagni Lido, i bagni Sole e lo stabilimento "Bouffou Bau Beach", che accetta anche i cani.',
      en: 'Bagni Augustus (the closest one to the apartment), Bagni Lido, Bagni Sole and "Bouffou Bau Beach", which also welcomes dogs.'
    }
  },
  {
    titolo: { it: 'La passeggiata romana in via Crocetta', en: 'The Roman walk on Via Crocetta' },
    foto: 'passeggiata-romana.jpg',
    fotoAlt: { it: "Passeggiata acciottolata sopra il mare, con vista sulla spiaggia", en: "A cobbled walk above the sea, with a view over the beach" },
    testo: {
      it: "Una passeggiata molto carina nella via Crocetta, sopra l'Aurelia (la strada statale che attraversa la costa).",
      en: 'A very pleasant walk along Via Crocetta, above the Aurelia (the main road that runs along the coast).'
    }
  },
  {
    titolo: { it: 'La passeggiata sul lungomare', en: 'The seafront promenade' },
    foto: 'lungomare.jpg',
    fotoAlt: { it: "Il lungomare con le palme e le case colorate", en: "The seafront with palm trees and colourful houses" },
    testo: {
      it: 'Un\'altra passeggiata molto carina, sul lungomare di Celle Ligure, lunga 1,5 km circa.',
      en: 'Another very pleasant walk, along the seafront of Celle Ligure, about 1.5 km long.'
    }
  },
  {
    titolo: { it: 'Dove mangiare', en: 'Where to eat' },
    foto: 'focaccia.jpg',
    fotoAlt: { it: "Focaccia ligure appena sfornata", en: "Freshly baked Ligurian focaccia" },
    testo: {
      it: 'Il ristorante Chalet Lido, in via Crocetta, di fianco ai bagni Lido. Per una focaccia, la Focacceria della Piazza, in via Ghiglino 18.',
      en: 'The Chalet Lido restaurant, on Via Crocetta, next to Bagni Lido. For a focaccia (the typical Ligurian flatbread), Focacceria della Piazza, at Via Ghiglino 18.'
    }
  },
  {
    titolo: { it: 'Gita in giornata: l\'Acquario di Genova', en: 'Day trip: the Genoa Aquarium' },
    foto: 'acquario.jpg',
    fotoAlt: { it: "Il tunnel di una vasca dell'acquario con i delfini", en: "The tunnel of an aquarium tank with dolphins" },
    fotoNota: { it: 'Illustrazione', en: 'Illustration' },
    testo: {
      it: "Una gita in giornata all'Acquario di Genova, che dista circa 40 km da Celle Ligure.",
      en: 'A day trip to the Genoa Aquarium, about 40 km from Celle Ligure.'
    }
  },
  {
    titolo: { it: 'Supermercato e farmacia', en: 'Supermarket and pharmacy' },
    foto: 'supermercato-farmacia.jpg',
    fotoAlt: { it: "Illustrazione di un supermercato e di una farmacia", en: "Illustration of a supermarket and a pharmacy" },
    fotoNota: { it: 'Illustrazione', en: 'Illustration' },
    testo: {
      it: 'Il supermercato Carrefour Express (via Venezia 1) è a 500 metri. La farmacia Brunetti (largo Giovanni Giolitti 12) è a 650 metri.',
      en: 'The Carrefour Express supermarket (Via Venezia 1) is 500 metres away. Farmacia Brunetti, the pharmacy (Largo Giovanni Giolitti 12), is 650 metres away.'
    }
  }
];
