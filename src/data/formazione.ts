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
  // (Power BI, Power Automate, Power Apps e IBM Cognos). Commenti anonimi, con la data della valutazione; corretti solo refusi e punteggiatura, a volte abbreviati.
  const numeri = [
    { valore: '242', testo: L('valutazioni raccolte tra giugno 2024 e novembre 2026', 'evaluations collected between June 2024 and November 2026') },
    { valore: '97%', testo: L('giudica l’istruttore “eccellente” o “buono”', 'rate the trainer “excellent” or “good”') },
    { valore: '95%', testo: L('ha visto soddisfatte le proprie aspettative, del tutto o abbastanza', 'say the course met their expectations, totally or fairly well') },
  ];
  const commenti = [
    {
      corso: 'Power BI',
      data: L('novembre 2026', 'November 2026'),
      testo: L('Formazione efficace, con esempi concreti e spiegazioni chiare che hanno facilitato l’apprendimento.', 'Effective training, with concrete examples and clear explanations that made learning easier.'),
    },
    {
      corso: 'Power BI',
      data: L('luglio 2026', 'July 2026'),
      testo: L('Ho apprezzato il buon equilibrio tra la parte teorica e le esercitazioni pratiche, in un ambiente piacevole e collaborativo.', 'I appreciated the good balance between theory and practical exercises, in a pleasant and collaborative environment.'),
    },
    {
      corso: 'Power BI',
      data: L('aprile 2026', 'April 2026'),
      testo: L('Il mix giusto tra formazione-esercizi-test, la documentazione, la completezza (per essere un corso base) e il buon clima (che ha reso il corso “leggero”, pur essendo impegnativo).', 'The right mix of teaching, exercises and tests, the documentation, the completeness (for a basic course) and the good atmosphere (which made the course feel “light”, demanding as it was).'),
    },
    {
      corso: 'Power BI',
      data: L('aprile 2026', 'April 2026'),
      testo: L('Qualsiasi aspetto del corso, dai materiali messi a disposizione alla chiarezza di esposizione e alla competenza del docente.', 'Every aspect of the course, from the materials provided to the clarity of the explanations and the trainer’s expertise.'),
    },
    {
      corso: 'Power BI',
      data: L('novembre 2025', 'November 2025'),
      testo: L('Il docente rende le lezioni interessanti e divertenti. È coinvolgente e non è noioso nelle spiegazioni.', 'The trainer makes the lessons interesting and fun. Engaging, and never boring when explaining.'),
    },
    {
      corso: 'Power BI',
      data: L('giugno 2025', 'June 2025'),
      testo: L('Ho apprezzato molto la modalità interattiva adottata dal docente durante il training. Questo approccio ha contribuito a mantenere alta l’attenzione e l’interesse.', 'I really appreciated the interactive approach the trainer took. It helped keep attention and interest high.'),
    },
    {
      corso: 'Power BI',
      data: L('maggio 2025', 'May 2025'),
      testo: L('Ho apprezzato tutto, Pietro è bravissimo e molto preparato. Sa sdrammatizzare momenti difficili durante la lezione.', 'I appreciated everything: Pietro is excellent and very knowledgeable, and knows how to lighten difficult moments during the lesson.'),
    },
    {
      corso: 'Power Apps',
      data: L('marzo 2025', 'March 2025'),
      testo: L('La chiarezza di spiegazione e l’accostamento della teoria agli esercizi.', 'The clarity of the explanations and the way theory was paired with exercises.'),
    },
    {
      corso: 'Power BI',
      data: L('marzo 2025', 'March 2025'),
      testo: L('Ha permesso di acquisire le competenze necessarie per poter gestire un progetto dalla A alla Z.', 'It gave me the skills needed to manage a project from A to Z.'),
    },
    {
      corso: 'Power BI',
      data: L('febbraio 2025', 'February 2025'),
      testo: L('La dinamica con la quale si è svolto, tenendo sempre attivi i partecipanti e senza mai annoiarli, nonostante la complessità dell’argomento.', 'The lively way it was run, keeping participants active and never bored, despite the complexity of the subject.'),
    },
    {
      corso: 'IBM Cognos Analytics',
      data: L('febbraio 2025', 'February 2025'),
      testo: L('La disponibilità dell’istruttore nel rispondere a domande e proporre esercizi calzanti con il nostro ambiente.', 'The trainer’s readiness to answer questions and suggest exercises that fit our environment.'),
    },
    {
      corso: 'IBM Cognos Analytics',
      data: L('febbraio 2025', 'February 2025'),
      testo: L('Il training mi ha fornito gli strumenti concettuali e progettuali oltre che tecnici per migliorare nell’utilizzo del prodotto.', 'The training gave me the conceptual and design tools, as well as the technical ones, to get better at using the product.'),
    },
    {
      corso: 'Power BI',
      data: L('febbraio 2025', 'February 2025'),
      testo: L('Ho apprezzato molto il trainer e il suo metodo, perché coinvolgente e in grado di farmi scaturire curiosità nell’approfondire l’uso di Power BI.', 'I really appreciated the trainer and the method: engaging, and it made me curious to learn more about using Power BI.'),
    },
    {
      corso: 'Power BI',
      data: L('febbraio 2025', 'February 2025'),
      testo: L('Il docente è stato molto chiaro e coinvolgente nelle spiegazioni, inoltre è riuscito a creare un’atmosfera distesa in cui si potevano fare domande e imparare serenamente.', 'The trainer explained very clearly and engagingly, and created a relaxed atmosphere where we could ask questions and learn at ease.'),
    },
    {
      corso: 'Power Automate',
      data: L('febbraio 2025', 'February 2025'),
      testo: L('La preparazione di Pietro e la sua capacità di trasmettere il suo sapere in modo coinvolgente, e perché no divertente!', 'Pietro’s expertise and ability to pass on knowledge in an engaging and, why not, fun way!'),
    },
    {
      corso: 'Power BI',
      data: L('gennaio 2025', 'January 2025'),
      testo: L('Il mix tra teoria ed esercizi per mettere subito in pratica quanto appreso.', 'The mix of theory and exercises, to put what you learn into practice straight away.'),
    },
    {
      corso: 'Power BI',
      data: L('ottobre 2024', 'October 2024'),
      testo: L('Ho apprezzato molto il fatto di avere la possibilità di mettere da subito in pratica quello che veniva spiegato a livello teorico. Esercizi e materiale utili e ben strutturati.', 'I really appreciated being able to put the theory into practice at once. Useful and well-structured exercises and material.'),
    },
    {
      corso: 'Power BI',
      data: L('ottobre 2024', 'October 2024'),
      testo: L('Il corso è strutturato al top anche per chi parte da zero come me, le slide un lavoro superlativo.', 'The course is superbly structured, even for those starting from scratch like me; the slides are outstanding work.'),
    },
    {
      corso: 'Power BI',
      data: L('luglio 2024', 'July 2024'),
      testo: L('La professionalità del docente e la sua chiarezza; la possibilità di fare esercizi pratici; slide molto chiare; ambiente didattico interattivo e leggero.', 'The trainer’s professionalism and clarity; the chance to do practical exercises; very clear slides; an interactive, easy-going learning environment.'),
    },
    {
      corso: 'Power BI',
      data: L('giugno 2024', 'June 2024'),
      testo: L('Ho apprezzato molto la modalità di fruizione del training: parte di teoria, spiegata davvero bene, e poi subito esercizi per fissare le informazioni recepite.', 'I really liked the format: a theory part, very well explained, and then exercises right away to fix what we had learnt.'),
    },
    {
      corso: 'Power BI',
      data: L('giugno 2024', 'June 2024'),
      testo: L('Trainer molto preparato, coinvolgente e chiaro nell’esposizione. Materiale fornito molto utile.', 'Very knowledgeable trainer, engaging and clear when explaining. The material provided was very useful.'),
    },
  ];

  return { materiale, fasi, numeri, commenti };
}
