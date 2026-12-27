// ============================================================================
// DOMANDE FREQUENTI della pagina Celle Ligure (italiano e inglese).
// La sezione compare solo se c'è almeno una domanda. Aggiungi una voce per ogni domanda:
//   { it: { d: 'domanda', r: 'risposta' }, en: { d: 'question', r: 'answer' } }
// Google può mostrare queste risposte direttamente nei risultati di ricerca.
// ============================================================================
export type Faq = { it: { d: string; r: string }; en: { d: string; r: string } };
export const faq: Faq[] = [
  {
    it: {
      d: "A che piano è l'appartamento? C'è l'ascensore?",
      r: "L'appartamento è al terzo e ultimo piano e non c'è l'ascensore: tienilo presente se tu o qualcuno degli ospiti ha difficoltà con le scale."
    },
    en: {
      d: 'Which floor is the apartment on? Is there a lift?',
      r: 'The apartment is on the third and top floor and there is no lift: please bear this in mind if you or any of your guests find stairs difficult.'
    }
  },
  {
    it: {
      d: 'Si accettano animali domestici?',
      r: 'Sì, si accettano animali di piccola taglia, purché non arrechino disturbo ai vicini con deiezioni, odori sgradevoli o rumori molesti.'
    },
    en: {
      d: 'Are pets allowed?',
      r: 'Yes, small pets are welcome, as long as they do not disturb the neighbours with waste, unpleasant smells or noise.'
    }
  },
  {
    it: {
      d: "Ci sono il wifi, il telefono fisso o l'aria condizionata? Come si riscalda l'appartamento?",
      r: "Nell'appartamento non ci sono né il wifi, né il telefono fisso, né l'aria condizionata. Il riscaldamento è autonomo. Essendo all'ultimo piano, l'appartamento è molto ventilato."
    },
    en: {
      d: 'Is there wifi, a landline or air conditioning? How is the apartment heated?',
      r: 'The apartment has no wifi, no landline and no air conditioning. The heating is independent. Because it is on the top floor, the apartment is very well ventilated.'
    }
  },
  {
    it: {
      d: 'Come avviene la consegna delle chiavi?',
      r: "Le chiavi vengono consegnate da una persona che si trova sul posto: si concorda con lei l'appuntamento per la consegna."
    },
    en: {
      d: 'How do I get the keys?',
      r: 'The keys are handed over by a person who lives locally. You arrange the time of the handover with them.'
    }
  },
  {
    it: {
      d: 'Le pulizie finali sono incluse?',
      r: "Si chiede di lasciare l'appartamento nelle stesse condizioni in cui lo si è trovato all'inizio del soggiorno. Se questo non avviene, le spese per ripristinare le condizioni iniziali vengono detratte dal deposito cauzionale."
    },
    en: {
      d: 'Is the final cleaning included?',
      r: 'Guests are asked to leave the apartment in the same condition in which they found it at the start of the stay. If this does not happen, the cost of restoring it is deducted from the security deposit.'
    }
  },
  {
    it: {
      d: 'Posso affittare per un periodo diverso da un mese intero?',
      r: "No, l'appartamento si affitta solo per mesi interi."
    },
    en: {
      d: 'Can I rent for a period other than a full month?',
      r: 'No, the apartment is rented only for full months.'
    }
  },
  {
    it: {
      d: 'Come si paga? Come funziona la prenotazione?',
      r: "Il pagamento avviene con bonifico. Per prenotare basta versare un terzo della somma di tariffa e deposito cauzionale, e il saldo va pagato entro 15 giorni prima dell'inizio del soggiorno. Anche il deposito cauzionale di € 250 viene restituito con bonifico, alla fine del soggiorno."
    },
    en: {
      d: 'How do I pay? How does booking work?',
      r: 'Payment is made by bank transfer. To book, one third of the sum of the rate and the security deposit is enough, and the balance is due 15 days before the start of the stay. The € 250 security deposit is also returned by bank transfer at the end of the stay.'
    }
  },
  {
    it: {
      d: 'Lenzuola e asciugamani sono forniti?',
      r: 'No, li porta l\'ospite. Non è possibile averli a pagamento.'
    },
    en: {
      d: 'Are sheets and towels provided?',
      r: 'No, guests bring their own. It is not possible to rent them.'
    }
  },
  {
    it: {
      d: "Come si arriva all'appartamento? C'è un supermercato vicino?",
      r: "Si arriva comodamente in auto o in treno (la stazione ferroviaria dista circa 10 minuti a piedi). Il supermercato più vicino, il Carrefour Express di via Venezia 1, è a 500 metri dall'appartamento."
    },
    en: {
      d: 'How do I get to the apartment? Is there a supermarket nearby?',
      r: 'You can easily arrive by car or by train (the railway station is about 10 minutes on foot). The nearest supermarket, the Carrefour Express at Via Venezia 1, is 500 metres from the apartment.'
    }
  }
];
