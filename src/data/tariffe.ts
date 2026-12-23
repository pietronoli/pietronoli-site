// ============================================================================
// TARIFFE E DISPONIBILITÀ — è l'unico file da modificare quando affitti un periodo.
//
// Una riga per periodo. Quattro campi:
//   periodo : il testo che vede il cliente        (es. 'Aprile 2027')
//   nota    : facoltativa, in grigio accanto       (es. 'fino al 6 gennaio')
//   fine    : ultimo giorno del periodo, AAAA-MM-GG. Passata questa data la riga
//             sparisce da sola dal sito, senza che tu debba fare nulla.
//   prezzo  : solo il numero, senza euro e senza punti (es. 1100)
//   stato   : 'libero'  oppure  'occupato'
//
// QUANDO TI PRENOTANO UN PERIODO: cambia soltanto la parola  'libero'  in  'occupato'
// nella riga giusta, poi premi "Commit changes". Dopo circa un minuto il sito è aggiornato.
//
// ALL'INIZIO DI OGNI ANNO (o quando vuoi): copia una riga in fondo e aggiorna periodo, fine, prezzo.
// ============================================================================

export type Tariffa = {
  periodo: string;
  nota?: string;
  fine: string;
  prezzo: number;
  stato: 'libero' | 'occupato';
};

export const aggiornamento = 'Aggiornato al 22 dicembre 2026';

export const tariffe: Tariffa[] = [
  { periodo: 'Ottobre 2026',   fine: '2026-10-31', prezzo: 850,  stato: 'occupato' },
  { periodo: 'Novembre 2026',  fine: '2026-11-30', prezzo: 400,  stato: 'occupato' },
  { periodo: 'Dicembre 2026',  nota: 'fino al 6 gennaio', fine: '2027-01-06', prezzo: 500, stato: 'occupato' },
  { periodo: 'Gennaio 2027',   nota: 'dal 7 gennaio',     fine: '2027-01-31', prezzo: 350, stato: 'occupato' },
  { periodo: 'Febbraio 2027',  fine: '2027-02-28', prezzo: 450,  stato: 'occupato' },
  { periodo: 'Marzo 2027',     fine: '2027-03-31', prezzo: 600,  stato: 'occupato' },
  { periodo: 'Aprile 2027',    fine: '2027-04-30', prezzo: 700,  stato: 'libero' },
  { periodo: 'Maggio 2027',    nota: 'fino al 30 maggio', fine: '2027-05-30', prezzo: 1100, stato: 'libero' },
  { periodo: 'Giugno 2027',    nota: 'dal 2 giugno',      fine: '2027-06-30', prezzo: 1500, stato: 'occupato' },
  { periodo: 'Luglio 2027',    fine: '2027-07-31', prezzo: 2800, stato: 'occupato' },
  { periodo: 'Agosto 2027',    fine: '2027-08-31', prezzo: 3000, stato: 'occupato' },
  { periodo: 'Settembre 2027', nota: 'fino al 27 settembre', fine: '2027-09-27', prezzo: 1100, stato: 'libero' },
  { periodo: 'Ottobre 2027',   fine: '2027-10-31', prezzo: 850,  stato: 'libero' },
  { periodo: 'Novembre 2027',  fine: '2027-11-30', prezzo: 400,  stato: 'libero' },
  { periodo: 'Dicembre 2027',  nota: 'fino al 6 gennaio', fine: '2028-01-06', prezzo: 500, stato: 'libero' },
  { periodo: 'Gennaio 2028',   nota: 'dal 7 gennaio',     fine: '2028-01-31', prezzo: 350, stato: 'libero' },
  // Mesi del 2028: PREZZI COPIATI dagli stessi mesi del 2027, da confermare.
  { periodo: 'Febbraio 2028',  fine: '2028-02-29', prezzo: 450,  stato: 'libero' },
  { periodo: 'Marzo 2028',     fine: '2028-03-31', prezzo: 600,  stato: 'occupato' },
  { periodo: 'Aprile 2028',    fine: '2028-04-30', prezzo: 700,  stato: 'libero' },
  { periodo: 'Maggio 2028',    fine: '2028-05-31', prezzo: 1100, stato: 'libero' }
];
