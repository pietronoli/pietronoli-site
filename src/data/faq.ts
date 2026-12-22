// ============================================================================
// DOMANDE FREQUENTI della pagina Celle Ligure (italiano e inglese).
// La sezione compare solo se c'è almeno una domanda. Aggiungi una voce per ogni domanda:
//   { it: { d: 'domanda', r: 'risposta' }, en: { d: 'question', r: 'answer' } }
// Google può mostrare queste risposte direttamente nei risultati di ricerca.
// ============================================================================
export type Faq = { it: { d: string; r: string }; en: { d: string; r: string } };
export const faq: Faq[] = [];
