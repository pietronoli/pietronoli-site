// Il sito è in italiano (indirizzi normali) e in inglese (stessi indirizzi con /en davanti).
// In ogni pagina: L('testo italiano', 'english text') sceglie la lingua; u('/contatti') sceglie l'indirizzo.
export type Lang = 'it' | 'en';

export const i18n = (lang: Lang) => ({
  L: (it: string, en: string) => (lang === 'en' ? en : it),
  u: (path: string) => (lang !== 'en' ? path : path === '/' ? '/en' : '/en' + path)
});
