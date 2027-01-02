// Dati strutturati (formato schema.org): descrivono persona e attività ai motori di ricerca, non si vedono nella pagina.
import { titolare } from './sito';
import { certificazioni } from './certificazioni';
import { i18n, type Lang } from '../i18n';

const SITO = 'https://www.pietronoli.it';
export const PERSONA = SITO + '/#pietro-noli';
const ATTIVITA = SITO + '/#attivita';
// La scheda dell'attività su Google Maps (Profilo dell'attività).
const SCHEDA_GOOGLE = 'https://maps.app.goo.gl/Suf2QeBZM93rEt4Z8';

export function datiStrutturati(lang: Lang) {
  const { L } = i18n(lang);
  const ordine = { '@type': 'Organization', name: "Ordine degli Ingegneri della Provincia di Milano", url: 'https://ordineingegneri.milano.it' };
  // sede: «Via e numero - CAP Città (PR)»
  const [, via, cap, citta, provincia] = titolare.sede.match(/^(.*) - (\d{5}) (.*) \((\w{2})\)$/) ?? [];
  const indirizzo = { '@type': 'PostalAddress', streetAddress: via, postalCode: cap, addressLocality: citta ?? 'Milano', addressRegion: provincia, addressCountry: 'IT' };
  const competenze = ['Business Intelligence', L('Intelligenza artificiale', 'Artificial intelligence'), 'Microsoft Power BI', 'Power Automate', 'Power Apps', 'IBM Cognos Analytics', 'Tableau'];

  const persona = {
    '@type': 'Person',
    '@id': PERSONA,
    name: 'Pietro Noli',
    givenName: 'Pietro',
    familyName: 'Noli',
    honorificPrefix: 'ing.',
    jobTitle: ['BI & AI Advisor', 'Microsoft Certified Trainer'],
    url: SITO,
    image: SITO + '/img/pietro.jpg',
    email: 'mailto:' + titolare.email,
    sameAs: ['https://www.linkedin.com/in/pietronoli', 'https://learn.microsoft.com/it-it/users/pietronoli'],
    address: { '@type': 'PostalAddress', addressLocality: 'Milano', addressCountry: 'IT' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Politecnico di Milano' },
    memberOf: ordine,
    knowsAbout: competenze,
    knowsLanguage: ['it', 'en'],
    worksFor: { '@id': ATTIVITA },
    hasCredential: [
      {
        '@type': 'EducationalOccupationalCredential',
        name: L("Iscrizione all'Albo degli Ingegneri, n. A25231", 'Registration with the Order of Engineers, no. A25231'),
        credentialCategory: 'license',
        identifier: 'A25231',
        dateCreated: '2006',
        recognizedBy: ordine,
      },
      ...certificazioni(L).map((c) => ({
        '@type': 'EducationalOccupationalCredential',
        name: c.name,
        credentialCategory: 'certification',
        dateCreated: c.iso,
        recognizedBy: { '@type': 'Organization', name: c.issuer },
        ...(c.verify ? { url: c.verify } : {}),
      })),
    ],
  };

  const attivita = {
    '@type': 'ProfessionalService',
    '@id': ATTIVITA,
    name: 'ing. Pietro Noli',
    description: L('Consulenza e formazione su Business Intelligence e intelligenza artificiale.', 'Consulting and training in Business Intelligence and artificial intelligence.'),
    url: SITO,
    image: SITO + '/img/anteprima-sito.png',
    telephone: '+393355659346',
    email: titolare.email,
    vatID: titolare.partitaIva,
    address: indirizzo,
    sameAs: [SCHEDA_GOOGLE],
    hasMap: SCHEDA_GOOGLE,
    founder: { '@id': PERSONA },
    employee: { '@id': PERSONA },
    knowsAbout: competenze,
    contactPoint: { '@type': 'ContactPoint', contactType: L('informazioni e preventivi', 'enquiries and quotes'), telephone: '+393355659346', email: titolare.email, availableLanguage: ['it', 'en'] },
  };

  // Il «<» viene protetto perché il testo finisce dentro un tag <script>.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': [persona, attivita] }).replace(/</g, '\\u003c');
}
