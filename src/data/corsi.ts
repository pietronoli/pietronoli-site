// Catalogo dei corsi. Per aggiungere o modificare un corso basta cambiare questo file.
// 'argomenti' è l'elenco dei capitoli (si apre con "Vedi il programma"). Se è vuoto, il pulsante non compare.
// 'esame' è l'esame di certificazione a cui il corso prepara (lascialo vuoto se non ce n'è nessuno).

export interface Corso {
  titolo: string;
  durata: string;
  descrizione?: string;
  target?: string;
  prerequisiti?: string;
  esame?: string;
  notaDocente?: string;
  argomenti: string[];
}

export interface AreaCorsi {
  id: string;
  nome: string;
  intro: string;
  corsi: Corso[];
}

const targetPowerPlatform =
  'Utenti finali o sviluppatori, con nozioni di base di informatica.';
const targetPowerBI =
  'Utenti finali o creatori di report, con nozioni di base di informatica, che desiderano creare report sofisticati.';

export const aree: AreaCorsi[] = [
  {
    id: 'microsoft-ai',
    nome: 'Microsoft AI',
    intro: 'Dall\'uso di Microsoft Copilot nel lavoro quotidiano e dai concetti di base dell\'intelligenza artificiale fino allo sviluppo di applicazioni e agenti su Microsoft Azure.',
    corsi: [
      {
        titolo: 'MS-4018 — Redigere, analizzare e presentare con Copilot',
        prerequisiti: 'Conoscenza di base di Microsoft 365.',
        durata: '1 giorno',
        descrizione:
          'Come usare Microsoft Copilot e gli agenti per completare attività di lavoro reali nelle app di Microsoft 365: stesura di contenuti, analisi dei dati, preparazione delle riunioni e gestione delle comunicazioni.',
        target:
          'Utenti aziendali che vogliono usare Copilot per lavorare in modo più efficiente con Word, Excel, PowerPoint, Outlook e Teams.',
        argomenti: [
          'Introduzione a Microsoft 365 Copilot',
          'Sbloccare la produttività e liberare la creatività con Microsoft Copilot Chat',
          'Creare presentazioni efficaci con l\'IA (PowerPoint)',
          'Redigere documenti di grande impatto con l\'IA (Word)',
          'Rendere le riunioni più produttive con l\'IA (Teams)',
          'Scoprire nuove informazioni dettagliate sui dati con l\'IA (Excel)',
          'Dalla posta in arrivo all\'impatto (Outlook)',
        ],
      },
      {
        titolo: 'AI-901 — Fondamenti di Intelligenza Artificiale con Azure AI',
        prerequisiti: 'Nozioni di base di informatica. Sono utili i primi elementi di programmazione in Python e i concetti di base del cloud.',
        durata: '1 giorno',
        descrizione:
          'Introduzione ai concetti fondamentali dell\'intelligenza artificiale e ai principali servizi di AI di Microsoft Azure. È il punto di partenza per chi vuole sviluppare soluzioni di AI: spiega che cosa può fare l\'AI e come usarla tramite i servizi Microsoft, senza arrivare alla creazione di modelli complessi.',
        target:
          'Chi è all\'inizio di un percorso tecnico nell\'AI (studenti, IT generalisti, sviluppatori) e vuole una base sui servizi AI di Azure prima di approfondire corsi più avanzati.',
        esame: 'AI-901 (Microsoft Azure AI Fundamentals)',
        notaDocente: 'Ho superato l\'esame AI-900 (la versione precedente dell\'attuale AI-901).',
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
        titolo: 'AI-103 — App e agenti AI con Microsoft Foundry',
        prerequisiti: 'Esperienza di programmazione in Python e nell\'uso di API e SDK.',
        durata: '3 giorni',
        descrizione:
          'Corso per progettare e sviluppare applicazioni e agenti di intelligenza artificiale con Microsoft Foundry, la piattaforma Microsoft per le applicazioni AI.',
        target:
          'Sviluppatori e tecnici IT che vogliono creare applicazioni e agenti di intelligenza artificiale su Microsoft Azure, nonché professionisti che si preparano all\'esame di certificazione AI-103.',
        esame: 'AI-103 (Azure AI Apps and Agents Developer Associate)',
        notaDocente: 'Ho superato l\'esame AI-103.',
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
    intro: 'Dalla preparazione dei dati alla pubblicazione dei report, fino all\'automazione dei processi e alle app senza codice. Tutti i corsi Power BI preparano all\'esame PL-300. Ho tenuto più di 60 corsi sulla Power Platform.',
    corsi: [
      {
        titolo: 'Power BI completo (base + avanzato)',
        prerequisiti: 'Nozioni di base di informatica. È utile conoscere data warehouse, data mart e star schema.',
        durata: '4 giorni',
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
        prerequisiti: 'Nozioni di base di informatica. È utile conoscere data warehouse, data mart e star schema.',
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
        prerequisiti: 'Corso Power BI base o esperienza equivalente. È utile conoscere data warehouse, data mart e star schema.',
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
        prerequisiti: 'Nozioni di base di informatica.',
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
        prerequisiti: 'Nozioni di base di informatica.',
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
    intro: 'Ho tenuto più di 360 corsi su IBM Cognos, come docente ufficiale per Cognos Italia e per IBM Italia. Se di un corso non trovi il programma, chiedimelo.',
    corsi: [
      {
        titolo: 'Reporting base',
        prerequisiti: 'Nozioni di base di informatica.',
        durata: '3 giorni',
        descrizione:
          'Corso per utenti finali per la creazione di report sofisticati (multi-pagina, multi-query, multi-lingua e multi-fonte dati) con lo strumento professionale “Reporting” (ex Report Studio).',
        target:
          'Utenti finali o creatori di report, con nozioni di base di informatica, che desiderano creare report sofisticati e professionali.',
        argomenti: [
          'Portale Cognos Analytics – Introduzione',
          'Portale Cognos Analytics – Utilizzo dei contenuti del portale',
          'Cognos Report Studio – Introduzione',
          'Cognos Report Studio – Creazione di un report',
          'Cognos Report Studio – Creazione di un report a lista',
          'Cognos Report Studio – Uso di filtri',
          'Cognos Report Studio – Uso di tabelle incrociate (crosstab)',
          'Cognos Report Studio – Uso di grafici (visualizations)',
          'Cognos Report Studio – Uso di prompt',
          'Cognos Report Studio – Uso di campi calcolati',
          'Cognos Report Studio – Miglioramenti al layout di un report',
          'Cognos Report Studio – Formattazione condizionale',
          'Cognos Report Studio – Tecniche avanzate',
          'Cognos Report Studio – Riutilizzo di oggetti e template',
          'Cognos Report Studio – Distribuzione di report tramite bursting',
        ],
      },
      {
        titolo: 'Reporting avanzato',
        prerequisiti: 'Conoscenza approfondita di IBM Cognos Reporting e capacità di realizzare autonomamente report di media complessità.',
        durata: '1 giorno',
        descrizione:
          'Progettazione di report complessi e personalizzati con “Reporting” (ex Report Studio): query, prompt, variabili, layout dinamici, formattazione condizionale e controlli interattivi.',
        target:
          'Creatori di report e sviluppatori IBM Cognos Analytics che vogliono approfondire Reporting per realizzare report complessi, ottimizzati, personalizzati e interattivi.',
        argomenti: [
          'Creazione manuale di query',
          'Creazione di relazioni tra query',
          'Creazione di report dimensionali',
          'Tecniche avanzate con i prompt',
          'Tecniche di parametrizzazione avanzata',
        ],
      },
      {
        titolo: 'Framework Manager',
        prerequisiti: 'Conoscenza di database, SQL e star schema. È consigliato il corso Reporting base.',
        durata: '4 giorni',
        descrizione:
          'Corso per modellatori di metadati per la creazione di pacchetti di dati (package, di tipo relazionale o dimensionale) utili agli utenti finali per la creazione di report con gli strumenti IBM Cognos.',
        target:
          'Modellatori di metadati con nozioni di base di informatica e buone conoscenze dei concetti base di database e data-warehousing.',
        argomenti: [
          'Introduzione a Framework Manager',
          'Creazione progetto e import metadati',
          'Funzionalità generali',
          'Preparazione dei metadati',
          'Impostazione dei join',
          'Personalizzazione dei metadati',
          'Tecniche di parametrizzazione',
          'Creazione di una business view',
          'Tecniche avanzate di modellazione',
          'Creazione di una presentation view',
          'Creazione e pubblicazione di un package',
          'Modellazione dimensionale',
          'Security',
          'Lavorare con i progetti',
          'Criticità per la reportistica',
          'Gestione di un ambiente multi-modellatore',
          'Gestione di fonti dati OLAP esterne',
          'Ottimizzazione dei progetti',
          'Manutenzione dei progetti',
        ],
      },
      {
        titolo: 'Data Module',
        prerequisiti: 'Nozioni di base di informatica.',
        durata: '0,5 giorni',
        descrizione:
          'Corso per modellatori di metadati per la creazione di moduli di dati utili agli utenti finali per la creazione di report con IBM Cognos Analytics Reporting.',
        target:
          'Modellatori di metadati e creatori di report con nozioni di base di informatica, che desiderano preparare e combinare i dati in autonomia per costruire report e dashboard.',
        argomenti: [
          'Introduzione a Cognos Data Module e preparazione dei dati',
          'Creazione di join e creazione di un data module',
        ],
      },
      {
        titolo: 'Dashboard',
        prerequisiti: 'Nozioni di base di informatica.',
        durata: '0,5 giorni',
        descrizione:
          'Corso per creatori di dashboard per la creazione di semplici cruscotti aziendali tramite lo strumento IBM Cognos Dashboard.',
        target:
          'Creatori di dashboard con poche competenze in informatica, che desiderano presentare in autonomia i dati aziendali con cruscotti chiari, interattivi e facili da consultare.',
        argomenti: [
          'Introduzione a Cognos Dashboard',
          'Creazione di un dashboard',
        ],
      },
      {
        titolo: 'Query Studio',
        prerequisiti: 'Nozioni di base di informatica.',
        durata: '0,5 giorni',
        descrizione:
          'Corso per utenti finali sull\'uso dello strumento Query Studio per la creazione di report semplici e interrogazioni ad-hoc.',
        target:
          'Utenti finali con poche competenze in informatica, che desiderano interrogare i dati aziendali in autonomia e ottenere rapidamente report semplici, senza chiedere supporto.',
        argomenti: [
          'Introduzione',
          'Creazione report',
          'Funzionalità di presentazione dati',
          'Funzionalità avanzate',
        ],
      },
      {
        titolo: 'Analysis Studio',
        prerequisiti: 'Nozioni di base di informatica.',
        durata: '1 giorno',
        descrizione:
          'Corso per utenti finali sull’uso dello strumento IBM Cognos Analysis Studio, per la creazione di semplici report a campi incrociati o con grafici essenziali, per l’analisi e l’esplorazione dei dati multidimensionali.',
        target:
          'Utenti finali, con poche o medie conoscenze di informatica, che desiderano utilizzare report del portale Cognos o effettuare nuove analisi e nuove esplorazioni di dati.',
        argomenti: [
          'Introduzione',
          'Strumenti fondamentali di analisi',
          'Funzionalità di layout',
          'Creazione di crosstab complesse',
          'Filtri e ordinamenti',
          'Calcoli e funzionalità avanzate',
        ],
      },
    ],
  },
];
