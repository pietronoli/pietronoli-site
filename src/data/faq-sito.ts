// Domande frequenti della pagina /faq (italiano e inglese).
// Per aggiungere una domanda basta una voce in più nel gruppo giusto.
// (Le FAQ dell'appartamento di Celle sono in un altro file: faq.ts.)
import { i18n, type Lang } from '../i18n';

export function faqSito(lang: Lang) {
  const { L, u } = i18n(lang);
  return [
    {
      titolo: L('Consulenza', 'Consulting'),
      voci: [
        {
          d: L('Di che cosa ti occupi?', 'What do you do?'),
          r: L('Lavoro sulla Business Intelligence (BI), cioè gli strumenti che trasformano i dati aziendali in report e cruscotti, con IBM Cognos Analytics e Power BI. Faccio consulenza e sviluppo, formazione e progetti di intelligenza artificiale costruiti sopra la BI esistente.', 'I work on Business Intelligence (BI), the tools that turn company data into reports and dashboards, with IBM Cognos Analytics and Power BI. I offer consulting and development, training, and artificial intelligence projects built on top of your existing BI.'),
          link: { href: u('/servizi'), testo: L('Vedi i servizi', 'See the services') },
        },
        {
          d: L('Lavori a tempo o a progetto?', 'Do you work by the day or by project?'),
          r: L('In entrambi i modi: in modalità “time & material”, cioè pagando il tempo impiegato, oppure a corpo, assumendomi la responsabilità dell’intero progetto.', 'Both: on a time & material basis, paying for the time spent, or at a fixed price, taking responsibility for the whole project.'),
        },
        {
          d: L('Da dove si comincia?', 'Where do we start?'),
          r: L('Di solito da una valutazione (assessment) dei sistemi che hai: punti di forza e debolezze, anomalie e proposte di miglioramento. Se non sai quale servizio ti serve, scrivimi due righe e ti indico il punto di partenza.', 'Usually with an assessment of the systems you have: strengths and weaknesses, design flaws and proposed improvements. If you are not sure which service you need, send me a couple of lines and I will suggest a starting point.'),
          link: { href: u('/contatti'), testo: L('Scrivimi', 'Get in touch') },
        },
        {
          d: L('Per il tuo lavoro utilizzi strumenti particolari?', 'Do you use any particular tools in your work?'),
          r: L('Sì, per l’assessment mi appoggio a BI Atlas, un programma che ho sviluppato personalmente: legge l’ambiente IBM Cognos o Power BI senza modificarlo e segnala criticità e possibili miglioramenti.', 'Yes, for assessments I use BI Atlas, a program I developed myself: it reads the IBM Cognos or Power BI environment without changing it and reports critical issues and possible improvements.'),
          link: { href: u('/software'), testo: L('Scopri BI Atlas', 'Discover BI Atlas') },
        },
      ],
    },
    {
      titolo: L('Intelligenza artificiale', 'Artificial intelligence'),
      voci: [
        {
          d: L('Per usare l’AI bisogna rifare tutta la BI?', 'Do we need to rebuild our BI to use AI?'),
          r: L('No. Si parte dai dati e dai modelli che già usi, per esempio i modelli semantici di Power BI, cioè le tabelle, le relazioni e le misure su cui si basano i report.', 'No. We start from the data and models you already use, for example Power BI semantic models: the tables, relationships and measures your reports are based on.'),
        },
        {
          d: L('Che cos’è la Conversational BI?', 'What is Conversational BI?'),
          r: L('È la possibilità di interrogare i dati aziendali scrivendo una domanda in linguaggio naturale, senza conoscere SQL (il linguaggio delle banche dati) o strumenti di reporting.', 'It means querying company data by typing a question in plain language, without knowing SQL (the database language) or reporting tools.'),
          link: { href: u('/demo'), testo: L('Prova la demo', 'Try the demo') },
        },
        {
          d: L('I dati della demo sono veri?', 'Is the data in the demo real?'),
          r: L('No, l’azienda e le vendite sono inventate. La domanda che scrivi viene inviata a un servizio di AI (Anthropic) per essere interpretata e mi viene segnalata via email: non scrivere dati personali.', 'No, the company and its sales are made up. The question you type is sent to an AI service (Anthropic) to be interpreted and is forwarded to me by email: do not enter personal data.'),
          link: { href: u('/privacy'), testo: L('Informativa sulla privacy', 'Privacy notice') },
        },
        {
          d: L('Si può provare l’AI prima di investire?', 'Can we try AI before investing?'),
          r: L('Sì, si può partire da un prototipo di agente AI (un assistente che risponde e svolge compiti) sui tuoi dati, per verificarne l’utilità.', 'Yes, we can start with a prototype AI agent (an assistant that answers and carries out tasks) on your data, to check how useful it is.'),
        },
      ],
    },
    {
      titolo: L('Corsi', 'Courses'),
      voci: [
        {
          d: L('Quali corsi tieni?', 'Which courses do you teach?'),
          r: L('Corsi su Microsoft AI, Power BI, Power Automate, Power Apps e IBM Cognos Analytics. Sono MCT (Istruttore Microsoft Certificato) e propongo anche percorsi su misura.', 'Courses on Microsoft AI, Power BI, Power Automate, Power Apps and IBM Cognos Analytics. I am an MCT (Microsoft Certified Trainer) and I also offer tailored programmes.'),
          link: { href: u('/corsi'), testo: L('Vedi il catalogo', 'See the catalogue') },
        },
        {
          d: L('I corsi sono in presenza o da remoto?', 'Are courses on site or remote?'),
          r: L('Entrambe le modalità, a giornate intere o a mezze giornate, in italiano o in inglese.', 'Both, in full days or half days, in Italian or English.'),
        },
        {
          d: L('Quante persone possono partecipare?', 'How many people can attend?'),
          r: L('Al massimo 10 per classe.', 'At most 10 per class.'),
        },
        {
          d: L('I corsi preparano alle certificazioni Microsoft?', 'Do courses prepare for Microsoft certifications?'),
          r: L('Sì, i corsi di intelligenza artificiale e di Power BI preparano agli esami di certificazione Microsoft. In ogni scheda del catalogo è indicato l’esame, quando previsto.', 'Yes, the artificial intelligence and Power BI courses prepare for Microsoft certification exams. Each course card in the catalogue names the exam, where there is one.'),
        },
        {
          d: L('Che cosa ricevono i partecipanti?', 'What do participants receive?'),
          r: L('Di solito il manuale in PDF con le slides, demo, esercizi, quiz di auto-valutazione e l’attestato di completamento.', 'Usually a PDF manual with the slides, demos, exercises, self-assessment quizzes and a certificate of completion.'),
        },
        {
          d: L('Quanto costa un corso?', 'How much does a course cost?'),
          r: L('Dipende da contenuti, durata e modalità: chiedimi un preventivo.', 'It depends on content, length and format: ask me for a quote.'),
          link: { href: u('/contatti'), testo: L('Richiedi un preventivo', 'Request a quote') },
        },
      ],
    },
    {
      titolo: L('Contatti e fatturazione', 'Contact and invoicing'),
      voci: [
        {
          d: L('Sei un libero professionista? Sulle tue fatture si paga l’IVA?', 'Are you a freelancer? Do you charge VAT on your invoices?'),
          r: L('Sì. Sono un libero professionista in regime ordinario (non forfettario): le fatture ai clienti italiani riportano l’IVA e, se dovuta, la ritenuta d’acconto. Per i clienti esteri valgono le regole sull’IVA delle prestazioni internazionali.', 'Yes. I am a self-employed professional under the ordinary Italian tax regime (not the flat-rate scheme): invoices to Italian clients include VAT and, where due, withholding tax. For foreign clients the VAT rules for international services apply.'),
        },
        {
          d: L('In quanto tempo rispondi?', 'How quickly do you reply?'),
          r: L('Rispondo io direttamente, di solito entro un giorno lavorativo.', 'I reply personally, usually within one working day.'),
        },
        {
          d: L('Lavori solo a Milano?', 'Do you only work in Milan?'),
          r: L('No. Ho sede a Milano e lavoro in tutta Italia e anche all’estero, in presenza o da remoto; ho tenuto corsi in più di 10 nazioni, in italiano e in inglese.', 'No. I am based in Milan and work all over Italy and abroad, on site or remotely; I have taught courses in more than 10 countries, in Italian and English.'),
        },
      ],
    },
  ];
}
