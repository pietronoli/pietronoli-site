// Elenco delle interviste video, ospitate nel sito (cartella public/video/).
// Per aggiungerne una: copia un blocco { ... }, metti il file .mp4 (meglio sotto i 50 MB) e
// un'immagine di anteprima in public/video/ e scrivi titolo e sottotitolo nelle due lingue.
// Con l'elenco vuoto la sezione video non compare nel sito.
export const videos = [
  {
    file: '/video/intervista-radio-news.mp4',
    poster: '/video/intervista-radio-news.jpg',
    title: { it: 'Intervista a Radio News', en: 'Interview on Radio News (in Italian)' },
    caption: {
      it: 'Programma Live Social, 24 aprile 2021: il percorso professionale e la consulenza sui software IBM Cognos.',
      en: 'Live Social show, 24 April 2021: my professional background and consulting on IBM Cognos software.'
    }
  }
];
