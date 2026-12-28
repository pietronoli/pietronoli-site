// ============================================================================
// RECENSIONI DEGLI OSPITI — compaiono sulla pagina Celle Ligure SOLO se "vera" è true.
//
// Le recensioni qui sotto sono reali, pubblicate con il consenso degli ospiti.
// Per aggiungerne una: copia un blocco, inserisci i testi (it = italiano, en = inglese) e metti vera: true.
// Non pubblicare mai testi inventati. Se nessuna recensione è vera, l'intera sezione resta nascosta.
//
// Campi: autore (nome o iniziali), paese (facoltativo), soggiorno (es. 'Luglio 2026'),
//        stelle (1-5, facoltativo), it e en (testo della recensione).
// ============================================================================
export type Recensione = {
  autore: string;
  paese?: string;
  soggiorno?: string;
  soggiornoEn?: string;
  paeseEn?: string;
  stelle?: number;
  it: string;
  en: string;
  vera: boolean;
};

export const recensioni: Recensione[] = [
  {
    autore: 'Gianpaolo Melis',
    paese: 'Italia',
    paeseEn: 'Italy',
    soggiorno: 'aprile 2026',
    soggiornoEn: 'April 2026',
    it: 'L\'appartamento per noi è stato confortevole e silenzioso. L\'unico neo per noi vecchietti sono state le scale ma siamo stati appagati dalla vista mare e dalla vicinanza con la passeggiata romana. Sarà un nostro piacere poter godere al più presto della sua ospitalità.',
    en: 'We found the apartment comfortable and quiet. The only drawback for us old folks was the stairs, but we were rewarded by the sea view and by being close to the Roman promenade. It will be our pleasure to enjoy your hospitality again as soon as possible.',
    vera: true
  },
  {
    autore: 'Ester Di Meo',
    paese: 'Italia',
    paeseEn: 'Italy',
    soggiorno: 'giugno 2026',
    soggiornoEn: 'June 2026',
    stelle: 5,
    it: 'Ho soggiornato presso alloggio a Celle Ligure di proprietà del sig. Noli nel mese di giugno 2026. Alloggio distante a pochi minuti dal mare, situato in posizione molto panoramica con vista mare e colline coperte di uliveti. Alloggio gradevole, arieggiato, con tutti i comfort necessari, alloggio ampio. La sig.ra Rosanna che segue in loco è molto simpatica e disponibile. Il proprietario corretto e altrettanto disponibile e preciso. Ci siamo trovati molto bene assolutamente e lo consiglio.',
    en: 'I stayed at Mr Noli\'s apartment in Celle Ligure in June 2026. It is a few minutes from the sea, in a very scenic position overlooking the sea and hills covered in olive groves. A pleasant, airy and spacious apartment with all the comforts you need. Mrs Rosanna, who looks after it on site, is very friendly and helpful. The owner is fair, equally helpful and precise. We had a really good time and I recommend it.',
    vera: true
  },
  {
    autore: 'Franco Piacentini',
    paese: 'Italia',
    paeseEn: 'Italy',
    soggiorno: 'novembre 2024 – gennaio 2025, novembre 2025 – febbraio 2026, novembre 2026 – febbraio 2027',
    soggiornoEn: 'November 2024 – January 2025, November 2025 – February 2026, November 2026 – February 2027',
    stelle: 5,
    it: 'Nell\'appartamento di Celle Ligure mi trovo molto bene infatti ci sono stato parecchie volte e conto di tornarci altrettante. I punti di forza sono la tranquillità, lo spazio sia interno che esterno con i due balconi che permettono una vista praticamente a 360 gradi e il buon rapporto qualità prezzo.',
    en: 'I am very comfortable in the apartment in Celle Ligure: I have stayed there many times and expect to come back just as often. Its strengths are the peace and quiet, the space both inside and outside, with two balconies giving an almost 360-degree view, and good value for money.',
    vera: true
  },
  {
    autore: 'M. M.',
    paese: 'Italia',
    paeseEn: 'Italy',
    soggiorno: 'agosto 2020 e 2021, luglio e agosto dal 2022 al 2026',
    soggiornoEn: 'August 2020 and 2021, July and August from 2022 to 2026',
    stelle: 4,
    it: 'Appartamento in località tranquilla con vista mare e bel tramonto sulle alture di Celle. I locali, al 3° piano senza ascensore, non sono nuovissimi e arredati in modo formale ma comodi per ospitare più persone. Dispone di ampio box e secondo posto auto coperto, cosa rara a Celle. Mare facilmente raggiungibile a piedi in pochi minuti mentre il ritorno in salita può risultare difficoltoso se si hanno problemi di deambulazione altrimenti può essere un buon metodo per tenersi in forma.',
    en: 'Apartment in a quiet area with a sea view and a lovely sunset over the hills of Celle. The rooms, on the third floor with no lift, are not brand new and are formally furnished, but comfortable for several people. It has a large garage and a second covered parking space, which is rare in Celle. The sea is an easy walk of a few minutes, while the uphill walk back may be hard if you have mobility problems; otherwise it can be a good way to keep fit.',
    vera: true
  },
];
