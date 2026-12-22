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
export const dintorni: Dintorno[] = [];
