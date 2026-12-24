// Versione inglese del catalogo (stessa struttura di corsi.ts: se cambi un corso, aggiorna anche qui).
import type { AreaCorsi } from './corsi';

const targetPowerPlatform = 'End users or developers with good IT skills.';
const targetPowerBI = 'End users or report creators with good IT skills who want to build sophisticated reports.';
const targetModelers = 'Metadata modellers with advanced IT skills and a good knowledge of basic database and data warehousing concepts.';
const argomentiBase = [
  'Power BI overview',
  'Connecting to a data source',
  'Data preparation with Power Query Editor',
  'Data modelling',
  'Table and field properties',
  'Creating reports and using visuals',
  'Report formatting and layout',
  'Working with data',
  'Interactivity features',
  'Publishing reports to the Power BI Service cloud',
  'Using the DAX language',
  'Date dimension',
  'Optimising model performance',
  'Advanced features in Power BI Service',
  'Analytics and artificial intelligence features',
];

export const aree: AreaCorsi[] = [
  {
    id: 'microsoft-ai',
    nome: 'Microsoft AI',
    intro: 'From the basic concepts of artificial intelligence to building applications and agents on Microsoft Azure.',
    corsi: [
      {
        titolo: 'AI-901 — Artificial Intelligence Fundamentals with Azure AI',
        durata: '1 day (7 hours)',
        descrizione:
          'Introduction to the fundamental concepts of artificial intelligence and to the main Microsoft Azure AI services. A cross-functional course with no programming: the goal is not to develop complex models, but to understand what AI can do and how to use it through Microsoft services.',
        target:
          'Absolute beginners in AI, non-technical roles (business analysts, marketing, sales, managers), students and professionals who want a grounding in AI, IT generalists who want to understand Azure AI capabilities before moving on to more technical courses.',
        esame: 'AI-901 (Microsoft Azure AI Fundamentals)',
        notaDocente: 'I have passed the AI-900 exam.',
        argomenti: [
          'Fundamental concepts of artificial intelligence',
          'Machine Learning',
          'Generative AI and agents',
          'Natural language processing (NLP)',
          'Computer vision',
          'Information and knowledge extraction',
        ],
      },
      {
        titolo: 'AI-103 — AI apps and agents with Microsoft Foundry',
        durata: '3 days',
        descrizione:
          'Course on designing and developing artificial intelligence applications and agents with Microsoft Foundry, the Microsoft platform for AI applications.',
        target:
          'Developers and IT technicians who want to create AI applications and agents on Microsoft Azure, as well as professionals preparing for the AI-103 certification exam.',
        esame: 'AI-103 (Azure AI Apps and Agents Developer Associate)',
        notaDocente: 'I have passed the AI-103 exam.',
        argomenti: [
          'General concepts of AI models',
          'Setting up the AI lab',
          'Using AI models in Microsoft Foundry',
          'Building an app that uses AI models',
          'Advanced features of AI models',
          'Retrieval-Augmented Generation and Azure AI Search',
          'Creating and using AI agents',
          'Advanced features of AI agents',
          'Advanced agent architectures',
          'Developing text analysis solutions',
          'Developing voice-enabled solutions',
          'Developing solutions with image and video support',
          'Security and governance of AI solutions',
          'Evaluating and monitoring AI solutions',
        ],
      },
    ],
  },
  {
    id: 'microsoft-bi',
    nome: 'Microsoft Power BI and Power Platform',
    intro: 'From data preparation to report publishing, up to process automation and low-code apps. All Power BI courses prepare for the PL-300 exam. I have delivered more than 60 courses on the Power Platform.',
    corsi: [
      {
        titolo: 'Power BI complete (beginner + advanced)',
        durata: '4 days (standard length)',
        descrizione:
          'Data modelling, report creation and sharing with Microsoft Power BI: the whole path, from the first project to advanced features.',
        target: targetPowerBI,
        esame: 'PL-300 (Power BI Data Analyst Associate)',
        argomenti: [
          ...argomentiBase,
          'Security settings',
          'External tools supporting Power BI',
          'Sharing and export',
          'Advanced features of Power Query Editor',
          'Advanced features of Power BI Desktop',
        ],
      },
      {
        titolo: 'Power BI for beginners',
        durata: '3 days',
        descrizione: 'Introductory course on data modelling and on creating and sharing reports with Microsoft Power BI.',
        target: targetPowerBI,
        esame: 'PL-300 (Power BI Data Analyst Associate)',
        argomenti: argomentiBase,
      },
      {
        titolo: 'Advanced Power BI',
        durata: '1.5 days',
        descrizione:
          'Advanced course that completes the beginner course: interactivity, data security, optimisation and external tools.',
        target: targetPowerBI,
        esame: 'PL-300 (Power BI Data Analyst Associate)',
        argomenti: [
          'Interactivity features',
          'Security settings (RLS, OLS, MLS, VLS, PLS)',
          'External tools supporting Power BI',
          'Optimising model performance',
          'Advanced features of Power Query Editor',
          'Advanced features of Power BI Desktop',
          'Advanced features in Power BI Service',
        ],
      },
      {
        titolo: 'Power Automate',
        durata: '1 day',
        descrizione: 'Course on creating and configuring automated workflows in Microsoft Power Automate.',
        target: targetPowerPlatform + ' For those who want to create workflows.',
        argomenti: [
          'Power Automate overview',
          'Creating a workflow',
          'Running a workflow',
          'Using dynamic content and controls in a flow',
          'Using variables and parameters',
          'Managing approvals',
        ],
      },
      {
        titolo: 'Power Apps',
        durata: '1 day',
        descrizione: 'Course on creating and configuring low-code applications (with little or no code) in Microsoft Power Apps.',
        target: targetPowerPlatform + ' For those who want to build applications quickly.',
        argomenti: [
          'Power Apps overview',
          'Introduction to apps',
          'Designing an app',
          'Using external data in an app',
          'Variables and collections',
          'Optimising apps',
        ],
      },
    ],
  },
  {
    id: 'ibm-cognos',
    nome: 'IBM Cognos Analytics',
    intro: 'I have delivered more than 360 courses on IBM Cognos, as an official instructor for Cognos Italy and IBM Italy. If you cannot find the syllabus of a course, just ask me.',
    corsi: [
      {
        titolo: 'Reporting fundamentals',
        durata: '3 days',
        descrizione:
          'Course for end users on building sophisticated reports (multi-page, multi-query, multilingual and multi-source) with the professional “Reporting” tool (formerly Report Studio).',
        target: 'End users or report creators with solid IT skills who want to build sophisticated, professional reports.',
        argomenti: [
          'Cognos Analytics portal – Introduction',
          'Cognos Analytics portal – Using portal content',
          'Cognos Report Studio – Introduction',
          'Cognos Report Studio – Creating a report',
          'Cognos Report Studio – Creating a list report',
          'Cognos Report Studio – Using filters',
          'Cognos Report Studio – Using crosstabs',
          'Cognos Report Studio – Using charts (visualizations)',
          'Cognos Report Studio – Using prompts',
          'Cognos Report Studio – Using calculated fields',
          'Cognos Report Studio – Improving report layout',
          'Cognos Report Studio – Conditional formatting',
          'Cognos Report Studio – Advanced techniques',
          'Cognos Report Studio – Reusing objects and templates',
          'Cognos Report Studio – Report distribution through bursting',
        ],
      },
      { titolo: 'Advanced reporting', durata: '1 day', argomenti: [] },
      {
        titolo: 'Framework Manager',
        durata: '4 days',
        descrizione:
          'Course for metadata modellers on creating data packages (relational or dimensional) that end users can use to build reports with IBM Cognos tools.',
        target: targetModelers,
        argomenti: [
          'Introduction to Framework Manager',
          'Project creation and metadata import',
          'General features',
          'Preparing metadata',
          'Setting up joins',
          'Customising metadata',
          'Parameterisation techniques',
          'Creating a business view',
          'Advanced modelling techniques',
          'Creating a presentation view',
          'Creating and publishing a package',
          'Dimensional modelling',
          'Security',
          'Working with projects',
          'Reporting pitfalls',
          'Managing a multi-modeller environment',
          'Managing external OLAP data sources',
          'Project optimisation',
          'Project maintenance',
        ],
      },
      {
        titolo: 'Data Module',
        durata: '0.5 days',
        descrizione:
          'Course for metadata modellers on creating data modules that end users can use to build reports with IBM Cognos Analytics Reporting.',
        target: targetModelers,
        argomenti: ['Introduction to Cognos Data Module and data preparation', 'Creating joins and building a data module'],
      },
      {
        titolo: 'Dashboard',
        durata: '0.5 days',
        descrizione: 'Course for dashboard creators on building simple business dashboards.',
        target: 'Dashboard creators with limited IT skills.',
        argomenti: ['Introduction to Cognos Dashboard', 'Creating a dashboard'],
      },
      {
        titolo: 'Query Studio',
        durata: '0.5 days',
        descrizione: 'Course for end users on Query Studio, to create simple reports and ad-hoc queries.',
        target: 'End users with limited IT skills.',
        argomenti: ['Introduction', 'Creating reports', 'Data presentation features', 'Advanced features'],
      },
      {
        titolo: 'Analysis Studio',
        durata: '1 day',
        descrizione:
          'Course for end users on IBM Cognos Analysis Studio, to create simple crosstab reports or basic charts for analysing and exploring multidimensional data.',
        target:
          'End users with little or average IT knowledge who want to use reports from the Cognos portal or carry out new analyses and data exploration.',
        argomenti: ['Introduction', 'Core analysis tools', 'Layout features', 'Creating complex crosstabs', 'Filters and sorting', 'Calculations and advanced features'],
      },
    ],
  },
];
