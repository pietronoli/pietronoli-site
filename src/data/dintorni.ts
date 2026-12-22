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
};
export const dintorni: Dintorno[] = [
  {
    titolo: { it: 'Le spiagge', en: 'The beaches' },
    testo: {
      it: 'Le spiagge che consiglio sono i bagni Augustus (la più vicina all\'appartamento), i bagni Lido, i bagni Sole e lo stabilimento "Bouffou Bau Beach", che accetta anche i cani.',
      en: 'The beaches I recommend are Bagni Augustus (the closest one to the apartment), Bagni Lido, Bagni Sole and "Bouffou Bau Beach", which also welcomes dogs.'
    }
  },
  {
    titolo: { it: 'La passeggiata romana in via Crocetta', en: 'The Roman walk on Via Crocetta' },
    testo: {
      it: "Una passeggiata molto carina nella via Crocetta, sopra l'Aurelia (la strada statale che attraversa la costa).",
      en: 'A very pleasant walk along Via Crocetta, above the Aurelia (the main road that runs along the coast).'
    }
  },
  {
    titolo: { it: 'La passeggiata sul lungomare', en: 'The seafront promenade' },
    testo: {
      it: 'Un\'altra passeggiata molto carina, sul lungomare di Celle Ligure, lunga oltre 1,4 km.',
      en: 'Another very pleasant walk, along the seafront of Celle Ligure, more than 1.4 km long.'
    }
  },
  {
    titolo: { it: 'Dove mangiare', en: 'Where to eat' },
    testo: {
      it: 'Il ristorante Chalet Lido, in via Crocetta, di fianco ai bagni Lido. Per una focaccia, la Focacceria della Piazza, in via Ghiglino 18.',
      en: 'The Chalet Lido restaurant, on Via Crocetta, next to Bagni Lido. For a focaccia (the typical Ligurian flatbread), Focacceria della Piazza, at Via Ghiglino 18.'
    }
  },
  {
    titolo: { it: 'Gita in giornata: l\'Acquario di Genova', en: 'Day trip: the Genoa Aquarium' },
    testo: {
      it: "Una gita in giornata all'Acquario di Genova, che dista circa 40 km da Celle Ligure.",
      en: 'A day trip to the Genoa Aquarium, about 40 km from Celle Ligure.'
    }
  },
  {
    titolo: { it: 'Supermercato e farmacia', en: 'Supermarket and pharmacy' },
    testo: {
      it: 'Il supermercato Carrefour Express (via Venezia 1) è a 500 metri. La farmacia Brunetti (largo Giovanni Giolitti 12) è a 650 metri.',
      en: 'The Carrefour Express supermarket (Via Venezia 1) is 500 metres away. Farmacia Brunetti, the pharmacy (Largo Giovanni Giolitti 12), is 650 metres away.'
    }
  }
];
