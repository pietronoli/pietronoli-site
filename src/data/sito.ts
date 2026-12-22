// ============================================================================
// IMPOSTAZIONI COMUNI DEL SITO — da compilare UNA SOLA VOLTA.
//
// formspreeId : il codice del modulo di contatto su Formspree. Lo trovi su formspree.io,
//               nel tuo modulo, alla voce "Integration": l'indirizzo è
//               https://formspree.io/f/QUESTO-CODICE   -> incolla solo la parte finale.
// Lo usano sia il modulo di "Contatti" sia il modulo della pagina Celle Ligure.
// ============================================================================
export const formspreeId = 'mnpqeveg';

// ============================================================================
// DATI DEL TITOLARE per l'informativa sulla privacy (pagine /privacy e /en/privacy).
// Compila qui i dati mancanti: se un campo è vuoto, la riga corrispondente non compare nell'informativa.
// ============================================================================
export const titolare = {
  nome: 'ing. Pietro Noli',
  partitaIva: 'IT05098960965', // es. '12345678901'
  sede: 'Viale dei Mille, 26 - 20129 Milano (MI)', // es. 'Via Esempio 1, 20100 Milano (MI)'
  email: 'pietro@pietronoli.it'
};
