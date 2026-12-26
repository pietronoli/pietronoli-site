// Testi sulla formazione usati sia dalla pagina Corsi sia dal catalogo PDF.
// Dopo una modifica, rigenera il catalogo con: npm run catalogo
import { i18n, type Lang } from '../i18n';

export function formazione(lang: Lang) {
  const { L } = i18n(lang);

  const materiale = [
    L('Slides presentate dal docente;', 'Slides presented by the trainer;'),
    L('Manuale Pdf con la raccolta delle slides, fornito agli studenti;', 'PDF manual collecting the slides, provided to students;'),
    L('Demo svolte dal docente;', 'Demos performed by the trainer;'),
    L('Esercizi in autonomia;', 'Independent exercises;'),
    L('Quiz di auto-valutazione;', 'Self-assessment quizzes;'),
    L('Prova pratica finale (se prevista);', 'Final practical test (if planned);'),
    L('Attestato di completamento del corso;', 'Certificate of course completion;'),
    L('Valutazione finale del corso e del trainer.', 'Final evaluation of the course and the trainer.'),
  ];

  // Riquadro "Come si svolge un corso".
  const fasi = [
    {
      titolo: L('Prima del corso', 'Before the course'),
      testo: L('Mi racconti le esigenze del tuo team e concordiamo contenuti, durata, lingua (italiano o inglese) e modalità: in presenza o da remoto, a giornate intere o a mezze giornate.', "You tell me your team's needs and we agree on content, length, language (Italian or English) and format: on site or remote, in full days or half days."),
    },
    {
      titolo: L('Durante il corso', 'During the course'),
      testo: L('Alterno spiegazioni con le slides e demo dal vivo. I partecipanti (massimo 10 per classe) si mettono alla prova con esercizi in autonomia e quiz di auto-valutazione.', 'I alternate explanations with slides and live demos. Participants (at most 10 per class) test themselves with independent exercises and self-assessment quizzes.'),
    },
    {
      titolo: L('Alla fine', 'At the end'),
      testo: L('Si svolge una prova pratica (se prevista), i partecipanti ricevono l’attestato di completamento e valutano il corso e il trainer.', 'There is a practical test (if planned), participants receive a certificate of completion and they evaluate the course and the trainer.'),
    },
  ];

  // Riquadro "Cosa dicono i partecipanti": 242 valutazioni di corsi tra giugno 2024 e novembre 2026
  // (Power BI, Power Automate, Power Apps e IBM Cognos). Commenti anonimi, riportati come sono stati scritti.
  const numeri = [
    { valore: '242', testo: L('valutazioni raccolte tra giugno 2024 e novembre 2026', 'evaluations collected between June 2024 and November 2026') },
    { valore: '97%', testo: L('giudica l’istruttore “eccellente” o “buono”', 'rate the trainer “excellent” or “good”') },
    { valore: '95%', testo: L('ha visto soddisfatte le proprie aspettative, del tutto o abbastanza', 'say the course met their expectations, totally or fairly well') },
  ];
  const commenti = [
    {
      corso: 'Power BI',
      testo: L('Trainer molto preparato, coinvolgente e chiaro nell’esposizione. Materiale fornito molto utile.', 'Very knowledgeable trainer, engaging and clear when explaining. The material provided was very useful.'),
    },
    {
      corso: 'Power Automate',
      testo: L('La preparazione di Pietro e la sua capacità di trasmettere il suo sapere in modo coinvolgente, e perché no divertente!', 'Pietro’s expertise and ability to pass on knowledge in an engaging and, why not, fun way!'),
    },
    {
      corso: 'IBM Cognos Analytics',
      testo: L('Il training mi ha fornito gli strumenti concettuali e progettuali oltre che tecnici per migliorare nell’utilizzo del prodotto.', 'The training gave me the conceptual and design tools, as well as the technical ones, to get better at using the product.'),
    },
    {
      corso: 'Power BI',
      testo: L('Il mix giusto tra formazione-esercizi-test, la documentazione, la completezza (per essere un corso base) e il buon clima (che ha reso il corso “leggero”, pur essendo impegnativo).', 'The right mix of teaching, exercises and tests, the documentation, the completeness (for a basic course) and the good atmosphere (which made the course feel “light”, demanding as it was).'),
    },
    {
      corso: 'Power BI',
      testo: L('Ho apprezzato il buon equilibrio tra la parte teorica e le esercitazioni pratiche, in un ambiente piacevole e collaborativo.', 'I appreciated the good balance between theory and practical exercises, in a pleasant and collaborative environment.'),
    },
  ];

  return { materiale, fasi, numeri, commenti };
}
