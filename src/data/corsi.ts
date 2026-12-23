// Catalogo dei corsi. Per aggiungere o modificare un corso basta cambiare questo file.
// 'argomenti' è l'elenco dei capitoli (si apre con "Vedi il programma"). Se è vuoto, il pulsante non compare.
// 'esame' è l'esame di certificazione a cui il corso prepara (lascialo vuoto se non ce n'è nessuno).

export interface Corso {
  titolo: string;
  durata: string;
  descrizione: string;
  target?: string;
  esame?: string;
  notaDocente?: string;
  argomenti: string[];
}

export interface AreaCorsi {
  id: string;
  nome: string;
  intro: string;
  corsi: Corso[];
  // Corsi senza programma dettagliato: solo titolo e durata.
  elenco?: { titolo: string; durata: string }[];
}

const targetPowerPlatform =
  'Utenti finali o sviluppatori, con buone competenze in informatica.';
const targetPowerBI =
  'Utenti finali o creatori di report, con buone competenze in informatica, che desiderano creare report sofisticati.';

export const aree: AreaCorsi[] = [
  {
    id: 'microsoft-ai',
    nome: 'Microsoft AI',
    intro: 'Dai concetti di base dell\'intelligenza artificiale allo sviluppo di applicazioni e agenti su Microsoft Azure.',
    corsi: [
      {
        titolo: 'AI-901 — Fondamenti di Intelligenza Artificiale con Azure AI',
        durata: '1 giorno (7 ore)',
        descrizione:
          'Introduzione ai concetti fondamentali dell\'intelligenza artificiale e ai principali servizi di AI di Microsoft Azure. È un corso trasversale, senza programmazione: l\'obiettivo non è sviluppare modelli complessi, ma capire che cosa può fare l\'AI e come usarla tramite i servizi Microsoft.',
        target:
          'Principianti assoluti nel campo dell\'AI, figure non tecniche (business analyst, marketing, vendite, manager), studenti e professionisti che vogliono una base sull\'AI, IT generalisti che vogliono capire le capacità AI di Azure prima di approfondire corsi più tecnici.',
        esame: 'AI-901 (Microsoft Azure AI Fundamentals)',
        notaDocente: 'Ho superato l\'esame AI-900.',
        argomenti: [
          'Concetti fondamentali di intelligenza artificiale',
          'Machine Learning',
          'AI generativa e agenti',
          'Elaborazione del linguaggio naturale (NLP)',
          'Computer vision (visione artificiale)',
          'Estrazione di informazioni e conoscenza',
        ],
      },
      {
        titolo: 'App e agenti AI con Microsoft Foundry',
        durata: '3 giorni',
        descrizione:
          'Corso per progettare e sviluppare applicazioni e agenti di intelligenza artificiale con Microsoft Foundry, la piattaforma Microsoft per le applicazioni AI.',
        target:
          'Sviluppatori e tecnici IT che vogliono creare applicazioni e agenti di intelligenza artificiale su Microsoft Azure, nonché professionisti che si preparano all\'esame di certificazione AI-103.',
        esame: 'AI-103 (Azure AI Apps and Agents Developer Associate)',
        argomenti: [
          'Concetti generali sui modelli di AI',
          'Creazione del laboratorio AI',
          'Uso di modelli di AI in Microsoft Foundry',
          'Creazione di un\'app che utilizza modelli AI',
          'Funzionalità avanzate con i modelli AI',
          'Retrieval-Augmented Generation e Azure AI Search',
          'Creazione e uso di agenti AI',
          'Funzionalità avanzate con gli agenti AI',
          'Architetture avanzate di agenti AI',
          'Sviluppare soluzioni per l\'analisi di testi',
          'Sviluppare soluzioni con supporto vocale',
          'Sviluppare soluzioni con supporto per immagini e video',
          'Sicurezza e governance delle soluzioni AI',
          'Valutazione e monitoraggio delle soluzioni AI',
        ],
      },
    ],
  },
  {
    id: 'microsoft-bi',
    nome: 'Microsoft Power BI e Power Platform',
    intro: 'Dalla preparazione dei dati alla pubblicazione dei report, fino all\'automazione dei processi e alle app senza codice. Tutti i corsi Power BI preparano all\'esame PL-300.',
    corsi: [
      {
        titolo: 'Power BI completo (base + avanzato)',
        durata: '4 giorni (durata standard)',
        descrizione:
          'Corso per la modellazione dei dati e la creazione e condivisione di report con Microsoft Power BI: l\'intero percorso, dal primo progetto alle funzionalità avanzate.',
        target: targetPowerBI,
        esame: 'PL-300 (Power BI Data Analyst Associate)',
        argomenti: [
          'Panoramica di Power BI',
          'Connessione ad una fonte dati',
          'Preparazione dei dati con Power Query Editor',
          'Modellazione dei dati',
          'Proprietà di tabelle e campi',
          'Creazione di report ed uso di oggetti visivi',
          'Formattazione e layout dei report',
          'Operazioni con i dati',
          'Funzionalità per l\'interattività',
          'Pubblicazione di report sul cloud di Power BI Service',
          'Uso del linguaggio DAX',
          'Dimensione delle date',
          'Ottimizzazione delle performance di un modello',
          'Funzionalità avanzate in Power BI Service',
          'Funzionalità analitiche e di intelligenza artificiale',
          'Impostazione della security',
          'Strumenti esterni di supporto a Power BI',
          'Condivisione ed export',
          'Funzionalità avanzate di Power Query Editor',
          'Funzionalità avanzate di Power BI Desktop',
        ],
      },
      {
        titolo: 'Power BI base',
        durata: '3 giorni',
        descrizione:
          'Corso base per la modellazione dei dati e la creazione e condivisione di report con Microsoft Power BI.',
        target: targetPowerBI,
        esame: 'PL-300 (Power BI Data Analyst Associate)',
        argomenti: [
          'Panoramica di Power BI',
          'Connessione ad una fonte dati',
          'Preparazione dei dati con Power Query Editor',
          'Modellazione dei dati',
          'Proprietà di tabelle e campi',
          'Creazione di report ed uso di oggetti visivi',
          'Formattazione e layout dei report',
          'Operazioni con i dati',
          'Funzionalità per l\'interattività',
          'Pubblicazione di report sul cloud di Power BI Service',
          'Uso del linguaggio DAX',
          'Dimensione delle date',
          'Ottimizzazione delle performance di un modello',
          'Funzionalità avanzate in Power BI Service',
          'Funzionalità analitiche e di intelligenza artificiale',
        ],
      },
      {
        titolo: 'Power BI avanzato',
        durata: '1,5 giorni',
        descrizione:
          'Corso avanzato che completa il corso base: interattività, sicurezza dei dati, ottimizzazione e strumenti esterni.',
        target: targetPowerBI,
        esame: 'PL-300 (Power BI Data Analyst Associate)',
        argomenti: [
          'Funzionalità per l\'interattività',
          'Impostazione della security (RLS, OLS, MLS, VLS, PLS)',
          'Strumenti esterni di supporto a Power BI',
          'Ottimizzazione delle performance di un modello',
          'Funzionalità avanzate di Power Query Editor',
          'Funzionalità avanzate di Power BI Desktop',
          'Funzionalità avanzate in Power BI Service',
        ],
      },
      {
        titolo: 'Power Automate',
        durata: '1 giorno',
        descrizione:
          'Corso per la creazione e la configurazione di flussi di lavoro automatici in Microsoft Power Automate.',
        target: targetPowerPlatform + ' Per chi desidera creare flussi di lavoro.',
        argomenti: [
          'Panoramica di Power Automate',
          'Creazione di un flusso di lavoro',
          'Esecuzione di un flusso di lavoro',
          'Utilizzo di contenuti dinamici e di controlli in un flusso',
          'Utilizzo di variabili e parametri',
          'Gestione delle approvazioni',
        ],
      },
      {
        titolo: 'Power Apps',
        durata: '1 giorno',
        descrizione:
          'Corso per la creazione e la configurazione di applicazioni low-code (cioè con poco o nessun codice) in Microsoft Power Apps.',
        target: targetPowerPlatform + ' Per chi desidera creare rapidamente applicazioni.',
        argomenti: [
          'Panoramica di Power Apps',
          'Introduzione alle app',
          'Progettazione di un\'app',
          'Uso di dati esterni in un\'app',
          'Variabili e collezioni',
          'Ottimizzazione delle app',
        ],
      },
    ],
  },
  {
    id: 'ibm-cognos',
    nome: 'IBM Cognos Analytics',
    intro: 'Ho tenuto più di 360 corsi su IBM Cognos, come docente ufficiale per Cognos Italia e per IBM Italia. Il programma dettagliato di ogni corso è disponibile su richiesta.',
    corsi: [],
    elenco: [
      { titolo: 'Reporting base', durata: '3 giorni' },
      { titolo: 'Reporting avanzato', durata: '1 giorno' },
      { titolo: 'Framework Manager', durata: '4 giorni' },
      { titolo: 'Data Module', durata: '0,5 giorni' },
      { titolo: 'Dashboard', durata: '0,5 giorni' },
      { titolo: 'Query Studio', durata: '0,5 giorni' },
      { titolo: 'Analysis Studio', durata: '0,5 giorni' },
      { titolo: 'Workspace Advanced', durata: '1 giorno' },
    ],
  },
];
