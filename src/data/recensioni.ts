// ============================================================================
// RECENSIONI DEGLI OSPITI — compaiono sulla pagina Celle Ligure SOLO se "vera" è true.
//
// Le tre righe qui sotto sono ESEMPI DI PROVA (vera: false): non sono mai pubblicate.
// Quando hai le recensioni reali, con il consenso dell'ospite:
//   1. sostituisci i testi di esempio con quelli veri (it = italiano, en = inglese),
//   2. cambia  vera: false  in  vera: true.
// Se nessuna recensione è vera, l'intera sezione resta nascosta.
//
// Campi: autore (nome o iniziali), paese (facoltativo), soggiorno (es. 'Luglio 2026'),
//        stelle (1-5, facoltativo), it e en (testo della recensione).
// ============================================================================
export type Recensione = {
  autore: string;
  paese?: string;
  soggiorno?: string;
  stelle?: number;
  it: string;
  en: string;
  vera: boolean;
};

export const recensioni: Recensione[] = [
  {
    autore: 'Nome Esempio 1',
    paese: 'Italia',
    soggiorno: 'Luglio 2026',
    stelle: 5,
    it: 'TESTO DI PROVA. Qui andrà la recensione di un ospite che ha soggiornato nell\'appartamento.',
    en: 'SAMPLE TEXT. A real guest review will appear here.',
    vera: false
  },
  {
    autore: 'Nome Esempio 2',
    paese: 'Germania',
    soggiorno: 'Settembre 2026',
    stelle: 5,
    it: 'TESTO DI PROVA. Seconda recensione di esempio.',
    en: 'SAMPLE TEXT. Second example review.',
    vera: false
  },
  {
    autore: 'Nome Esempio 3',
    soggiorno: 'Maggio 2026',
    stelle: 4,
    it: 'TESTO DI PROVA. Terza recensione di esempio.',
    en: 'SAMPLE TEXT. Third example review.',
    vera: false
  }
];
