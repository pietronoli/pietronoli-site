// Demo "Conversational BI": dati INVENTATI di un produttore di fantasia e motore di calcolo.
// Una domanda diventa un'interrogazione (Query); i numeri li calcola sempre questo codice.
// Nella seconda fase l'AI dovrà solo produrre una Query: non calcolerà e non inventerà numeri.

export type Lang = 'it' | 'en';
type Testo = [it: string, en: string];


// Il 2024 è in fondo perché i numeri si generano in quest'ordine.
export const ANNI = [2025, 2026, 2024];
export const TUTTI = 0; // anno: 0 = tutti gli anni insieme

const famiglie: Testo[] = [['Pasta', 'Pasta'], ['Sughi', 'Sauces'], ['Olio', 'Oil'], ['Aceto', 'Vinegar'], ['Snack', 'Snacks']];

// Ogni famiglia: margine, prezzo base per confezione, confezioni medie per cliente al mese, linee, formati e articoli.
// Il catalogo nasce combinandoli: articolo × linea × formato.
const catalogo: { margine: number; prezzo: number; pezzi: number; linee: [Testo, number][]; formati: [string, number][]; articoli: Testo[] }[] = [
  {
    margine: 0.24, prezzo: 1.1, pezzi: 420,
    linee: [[['', ''], 1], [['integrali', 'wholewheat'], 1.15], [['bio', 'organic'], 1.4]],
    formati: [['500 g', 1], ['1 kg', 1.85]],
    articoli: [['Spaghetti', 'Spaghetti'], ['Penne', 'Penne'], ['Fusilli', 'Fusilli'], ['Rigatoni', 'Rigatoni'], ['Linguine', 'Linguine'], ['Farfalle', 'Farfalle'], ['Paccheri', 'Paccheri'], ['Orecchiette', 'Orecchiette'], ['Bucatini', 'Bucatini'], ['Conchiglie', 'Conchiglie'], ['Mezze maniche', 'Mezze maniche'], ['Tagliatelle', 'Tagliatelle'], ['Gnocchetti sardi', 'Gnocchetti sardi'], ['Maccheroni', 'Maccheroni'], ['Trofie', 'Trofie'], ['Ditalini', 'Ditalini']],
  },
  {
    margine: 0.33, prezzo: 2.3, pezzi: 260,
    linee: [[['', ''], 1], [['bio', 'organic'], 1.35]],
    formati: [['190 g', 0.7], ['350 g', 1], ['680 g', 1.7]],
    articoli: [['Sugo al basilico', 'Basil sauce'], ["Sugo all'arrabbiata", 'Arrabbiata sauce'], ['Ragù di carne', 'Meat ragù'], ['Pesto alla genovese', 'Genoese pesto'], ['Pesto rosso', 'Red pesto'], ['Sugo alle olive', 'Olive sauce'], ['Sugo alle melanzane', 'Aubergine sauce'], ['Passata di pomodoro', 'Tomato passata'], ['Pomodorini in salsa', 'Cherry tomato sauce'], ['Sugo ai funghi', 'Mushroom sauce'], ['Amatriciana', 'Amatriciana sauce'], ['Sugo al tonno', 'Tuna sauce']],
  },
  {
    margine: 0.18, prezzo: 7.5, pezzi: 90,
    linee: [[['', ''], 1], [['bio', 'organic'], 1.3], [['selezione', 'reserve'], 1.5]],
    formati: [['250 ml', 0.45], ['500 ml', 0.75], ['750 ml', 1], ['1 l', 1.3], ['3 l', 3.4]],
    articoli: [['Olio extravergine', 'Extra virgin olive oil'], ['Olio fruttato', 'Fruity olive oil']],
  },
  {
    margine: 0.18, prezzo: 7.5, pezzi: 90,
    linee: [[['', ''], 1], [['bio', 'organic'], 1.3], [['selezione', 'reserve'], 1.5]],
    formati: [['250 ml', 0.45], ['500 ml', 0.75], ['750 ml', 1], ['1 l', 1.3], ['3 l', 3.4]],
    articoli: [['Aceto di vino', 'Wine vinegar'], ['Aceto di mele', 'Apple vinegar']],
  },
  {
    margine: 0.38, prezzo: 2.6, pezzi: 190,
    linee: [[['', ''], 1], [['integrali', 'wholewheat'], 1.15], [['bio', 'organic'], 1.35]],
    formati: [['200 g', 0.75], ['400 g', 1.3]],
    articoli: [['Biscotti al burro', 'Butter biscuits'], ['Frollini al cacao', 'Cocoa shortbread'], ['Cantucci', 'Cantucci'], ['Grissini', 'Breadsticks'], ['Crackers', 'Crackers'], ['Taralli', 'Taralli'], ['Fette biscottate', 'Rusks'], ['Schiacciatine', 'Flatbread crisps']],
  },
];
// nome, famiglia, prezzo, margine, confezioni medie per cliente al mese
const prodotti: [Testo, number, number, number, number][] = [];
// regione o Paese, crescita annua usata per generare i dati. Le prime 20 sono le regioni italiane.
const regioni: [Testo, number][] = [
  [["Valle d'Aosta", 'Aosta Valley'], 1.02],
  [['Piemonte', 'Piedmont'], 1.03],
  [['Lombardia', 'Lombardy'], 1.07],
  [['Trentino-Alto Adige', 'Trentino-South Tyrol'], 1.05],
  [['Veneto', 'Veneto'], 1.06],
  [['Friuli-Venezia Giulia', 'Friuli-Venezia Giulia'], 0.99],
  [['Liguria', 'Liguria'], 0.97],
  [['Emilia-Romagna', 'Emilia-Romagna'], 1.09],
  [['Toscana', 'Tuscany'], 1.04],
  [['Umbria', 'Umbria'], 1.01],
  [['Marche', 'Marche'], 1],
  [['Lazio', 'Lazio'], 1.02],
  [['Abruzzo', 'Abruzzo'], 0.98],
  [['Molise', 'Molise'], 0.93],
  [['Campania', 'Campania'], 0.96],
  [['Puglia', 'Apulia'], 1.08],
  [['Basilicata', 'Basilicata'], 0.94],
  [['Calabria', 'Calabria'], 0.92],
  [['Sicilia', 'Sicily'], 0.95],
  [['Sardegna', 'Sardinia'], 1.03],
  [['Germania', 'Germany'], 1.17],
  [['Francia', 'France'], 1.08],
  [['Spagna', 'Spain'], 0.96],
];
const REGIONI_ITALIANE = 20;
export const ITALIA = -1; // filtro che raccoglie tutte le regioni italiane
export const ESTERO = -2; // filtro che raccoglie tutti i Paesi esteri
// cliente (inventato), regione, dimensione
const clienti: [string, number, number][] = [
  ['Alimentari Favre', 0, 0.04],
  ['Magazzini Ferraris', 1, 0.45],
  ['Supermercati Brambilla', 2, 1.1],
  ['Alimentari Pedrotti', 3, 0.16],
  ['Ingrosso Zanella', 4, 0.55],
  ['Depositi Furlan', 5, 0.15],
  ['Drogheria Parodi', 6, 0.2],
  ['Distribuzione Ferrari', 7, 0.55],
  ['Mercati Bianchi', 8, 0.42],
  ['Botteghe Proietti', 9, 0.1],
  ['Provviste Marchetti', 10, 0.17],
  ['Ristorazione Mancini', 11, 0.6],
  ["Forniture D'Angelo", 12, 0.14],
  ['Alimentari Iannone', 13, 0.04],
  ['Fratelli Esposito', 14, 0.5],
  ['Mercato Lorusso', 15, 0.35],
  ['Forniture Lacerenza', 16, 0.07],
  ['Ingrosso Arcuri', 17, 0.17],
  ['Gastronomia Russo', 18, 0.4],
  ['Supermercati Piras', 19, 0.18],
  ['Frischmarkt Linde', 20, 1.7],
  ['Feinkost Tanne', 20, 1],
  ['Marchés Lavande', 21, 1.2],
  ['Épicerie du Moulin', 21, 0.5],
  ['Mercados Azahar', 22, 0.9],
  ['Distribuciones Encina', 22, 0.6],
];
export const numeroClienti = clienti.length;
// «nel Lazio», «nelle Marche», «in Lombardia».
const inLuogo = (r: number) => (r === ITALIA ? 'in Italia' : r === ESTERO ? "all'estero" : (regioni[r][0][0] === 'Lazio' ? 'nel ' : regioni[r][0][0] === 'Marche' ? 'nelle ' : 'in ') + regioni[r][0][0]);
// Picco a Natale, calo in estate.
const stagione = [0.9, 0.92, 1.0, 1.02, 0.98, 0.93, 0.86, 0.78, 1.04, 1.12, 1.25, 1.42];

interface Riga { anno: number; mese: number; prodotto: number; cliente: number; quantita: number; fatturato: number; margine: number }

// Numeri pseudo-casuali sempre uguali: la demo mostra gli stessi valori a ogni visita.
let seme = 20260101;
const caso = () => ((seme = (seme * 48271) % 2147483647) / 2147483647);

catalogo.forEach((c, famiglia) =>
  c.articoli.forEach(([it, en]) => {
    const successo = 0.25 + 1.5 * caso() ** 2; // pochi articoli vendono molto, tanti vendono poco
    c.linee.forEach(([[lineaIt, lineaEn], caro], l) =>
      c.formati.forEach(([formato, prezzo]) =>
        prodotti.push([[[it, lineaIt, formato].filter(Boolean).join(" "), [en, lineaEn, formato].filter(Boolean).join(" ")], famiglia, c.prezzo * caro * prezzo, c.margine + 0.03 * l + (((prodotti.length * 37) % 41) - 20) / 500, // piccolo scarto fra un prodotto e l'altro
          (c.pezzi * successo * (0.7 + 0.6 * caso())) / (c.formati.length * (1 + l))])));
  }));
export const numeroProdotti = prodotti.length;

const righe: Riga[] = [];
for (const anno of ANNI)
  for (let mese = 0; mese < 12; mese++)
    prodotti.forEach(([, , prezzo, margine, pezzi], p) =>
      clienti.forEach(([, r, peso], c) => {
        const crescita = anno === 2026 ? regioni[r][1] : anno === 2024 ? 1 / (1 + (regioni[r][1] - 1) * 0.6 + 0.02) : 1;
        const quantita = Math.round(pezzi * peso * crescita * stagione[mese] * (0.7 + 0.6 * caso()));
        const fatturato = quantita * prezzo;
        righe.push({ anno, mese, prodotto: p, cliente: c, quantita, fatturato, margine: fatturato * (margine + 0.06 * (caso() - 0.5)) });
      }));

export type Misura = 'fatturato' | 'margine' | 'marginePerc' | 'quantita';
export type Dimensione = 'regione' | 'cliente' | 'famiglia' | 'prodotto' | 'mese' | 'trimestre' | 'anno' | 'paese';
export type Grafico = 'barre' | 'colonne' | 'linee' | 'area' | 'torta' | 'ciambella' | 'dispersione' | 'cascata';
export interface Query {
  misura: Misura;
  anno: number;
  per?: Dimensione;
  regione?: number;
  famiglia?: number;
  cliente?: number;
  mese?: number; // 0 = gennaio
  trimestre?: number; // 0 = gennaio-marzo
  prodotto?: string; // parole da cercare nel nome del prodotto
  ordine?: 'alto' | 'basso';
  top?: number;
  confronto?: 'andamento' | 'crescita' | 'contributo'; // rispetto all'anno precedente (contributo: differenza in valore)
  misura2?: Misura; // seconda misura: grafico a dispersione
  grafico?: Grafico; // grafico da proporre, se ha senso per la risposta
}

// Un esempio per ogni tipo di risposta grafica. L'ordine serve a occupare meno righe possibile nella pagina.
export const esempi: { domanda: Testo; query: Query }[] = [
  { domanda: ['Quanto abbiamo fatturato nel 2026?', 'What was our revenue in 2026?'], query: { misura: 'fatturato', anno: 2026 } },
  { domanda: ['Come si divide il fatturato 2026 fra le regioni italiane', '2026 revenue split across Italian regions'], query: { misura: 'fatturato', anno: 2026, per: 'regione', regione: ITALIA, grafico: 'ciambella' } },
  { domanda: ['Andamento mensile del fatturato 2026 rispetto al 2025', 'Monthly revenue trend, 2026 vs 2025'], query: { misura: 'fatturato', anno: 2026, per: 'mese', confronto: 'andamento' } },
  { domanda: ['Il peso di ogni linea di prodotto sul fatturato 2026', 'Share of each product line in 2026 revenue'], query: { misura: 'fatturato', anno: 2026, per: 'famiglia', grafico: 'torta' } },
  { domanda: ['Quali regioni italiane sono cresciute e quali calate rispetto al 2025?', 'Which Italian regions grew and which fell compared with 2025?'], query: { misura: 'fatturato', anno: 2026, per: 'regione', regione: ITALIA, confronto: 'crescita' } },
  { domanda: ['Fatturato e margine % di ogni prodotto nel 2026', 'Revenue and margin % of each product in 2026'], query: { misura: 'fatturato', misura2: 'marginePerc', anno: 2026, per: 'prodotto' } },
  { domanda: ['Fatturato per trimestri', 'Revenue by quarter'], query: { misura: 'fatturato', anno: TUTTI, per: 'trimestre', grafico: 'colonne' } },
  { domanda: ['I 10 prodotti più venduti in Germania nel 2026', 'Top 10 products sold in Germany in 2026'], query: { misura: 'quantita', anno: 2026, per: 'prodotto', regione: 20, top: 10 } },
  { domanda: ['Chi ha spinto la crescita del 2026?', 'What drove growth in 2026?'], query: { misura: 'fatturato', anno: 2026, per: 'paese', confronto: 'contributo' } },
];

const nomiMisure: Record<Misura, Testo> = {
  fatturato: ['Fatturato', 'Revenue'], margine: ['Margine', 'Margin'], marginePerc: ['Margine percentuale', 'Margin percentage'], quantita: ['Quantità vendute', 'Quantities sold'],
};
const nomiDimensioni: Record<Dimensione, Testo> = {
  regione: ['regione', 'region'], cliente: ['cliente', 'customer'], famiglia: ['famiglia di prodotto', 'product family'], prodotto: ['prodotto', 'product'], mese: ['mese', 'month'], trimestre: ['trimestre', 'quarter'], anno: ['anno', 'year'], paese: ['Paese', 'country'],
};
export const mesi: Record<Lang, string[]> = {
  it: ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

function valore(sel: Riga[], misura: Misura) {
  const somma = (k: 'fatturato' | 'margine' | 'quantita') => sel.reduce((t, r) => t + r[k], 0);
  return misura === 'marginePerc' ? (somma('margine') / somma('fatturato')) * 100 : somma(misura);
}
// Con tutti gli anni insieme ogni trimestre resta distinto per anno (chiave = anno × 4 + trimestre).
const chiave = (r: Riga, d: Dimensione, tutti: boolean) =>
  d === 'trimestre' ? (tutti ? r.anno * 4 : 0) + Math.floor(r.mese / 3) : d === 'anno' ? r.anno : d === 'paese' ? Math.max(0, clienti[r.cliente][1] - REGIONI_ITALIANE + 1) : d === 'mese' ? r.mese : d === 'cliente' ? r.cliente : d === 'prodotto' ? r.prodotto : d === 'famiglia' ? prodotti[r.prodotto][1] : clienti[r.cliente][1];

const parole = (x: string) => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/\s+/).filter(Boolean);
const cercaProdotti = (testo: string) => {
  const cercate = parole(testo);
  return new Set(prodotti.map((p, i) => [parole(p[0].join(' ')).join(' '), i] as const).filter(([nome]) => cercate.every((c) => nome.includes(c))).map(([, i]) => i));
};

const ordinali: Record<Lang, string[]> = { it: ['primo', 'secondo', 'terzo', 'quarto'], en: ['first', 'second', 'third', 'fourth'] };

// Il soggetto della risposta, con tutti i filtri: «Fatturato della pasta in Francia nel gennaio 2026».
function soggetto(q: Query, lang: Lang) {
  const en = lang === 'en';
  const parti = [nomiMisure[q.misura][en ? 1 : 0]];
  if (q.misura2) parti.push((en ? 'and ' : 'e ') + nomiMisure[q.misura2][en ? 1 : 0].toLowerCase());
  if (q.famiglia !== undefined) parti.push(en ? 'of ' + famiglie[q.famiglia][1].toLowerCase() : ['della pasta', 'dei sughi', "dell'olio", "dell'aceto", 'degli snack'][q.famiglia]);
  if (q.prodotto) parti.push(en ? `for “${q.prodotto}” products` : `dei prodotti «${q.prodotto}»`);
  if (q.cliente !== undefined) parti.push((en ? 'for customer ' : 'per il cliente ') + clienti[q.cliente][0]);
  if (q.regione !== undefined) parti.push(en ? (q.regione === ESTERO ? 'outside Italy' : 'in ' + (q.regione === ITALIA ? 'Italy' : regioni[q.regione][0][1])) : inLuogo(q.regione));
  const primo = Math.min(...ANNI), ultimo = Math.max(...ANNI);
  if (q.trimestre !== undefined) {
    const quale = en ? `in the ${ordinali.en[q.trimestre]} quarter` : `nel ${ordinali.it[q.trimestre]} trimestre`;
    parti.push(q.anno === TUTTI ? `${quale} ${en ? `across all years (${primo}–${ultimo})` : `in tutti gli anni (${primo}-${ultimo})`}` : `${quale} ${en ? 'of' : 'del'} ${q.anno}`);
  } else if (q.anno === TUTTI) {
    if (q.mese !== undefined) parti.push(en ? `in ${mesiInteri.en[q.mese]}` : `${/^[aeiou]/.test(mesiInteri.it[q.mese]) ? 'ad' : 'a'} ${mesiInteri.it[q.mese]}`);
    parti.push(en ? `across all years (${primo}–${ultimo})` : `in tutti gli anni (${primo}-${ultimo})`);
  } else if (q.mese !== undefined) parti.push(en ? `in ${mesiInteri.en[q.mese]} ${q.anno}` : `${/^[aeiou]/.test(mesiInteri.it[q.mese]) ? "nell'" : 'nel '}${mesiInteri.it[q.mese]} ${q.anno}`);
  else parti.push((en ? 'in ' : 'nel ') + q.anno);
  return parti.join(' ');
}
const mesiInteri: Record<Lang, string[]> = {
  it: ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};

export function esegui(q: Query, lang: Lang) {
  const t = (x: Testo) => x[lang === 'en' ? 1 : 0];
  const trovati = q.prodotto ? cercaProdotti(q.prodotto) : undefined;
  const filtra = (anno: number) => righe.filter((r) => (anno === TUTTI || r.anno === anno)
    && (q.regione === undefined || (q.regione === ITALIA ? clienti[r.cliente][1] < REGIONI_ITALIANE
      : q.regione === ESTERO ? clienti[r.cliente][1] >= REGIONI_ITALIANE : clienti[r.cliente][1] === q.regione))
    && (q.cliente === undefined || r.cliente === q.cliente)
    && (q.famiglia === undefined || prodotti[r.prodotto][1] === q.famiglia)
    && (q.mese === undefined || r.mese === q.mese)
    && (q.trimestre === undefined || Math.floor(r.mese / 3) === q.trimestre)
    && (!trovati || trovati.has(r.prodotto)));
  const attuale = filtra(q.anno);
  const precedente = q.confronto ? filtra(q.anno - 1) : [];
  const nome = (d: Dimensione, k: number) =>
    d === 'trimestre' ? (lang === 'en' ? 'Q' : 'T') + (k % 4 + 1) + (k >= 4 ? ' ' + Math.floor(k / 4) : '') : d === 'anno' ? String(k) : d === 'paese' ? (k ? t(regioni[REGIONI_ITALIANE + k - 1][0]) : t(['Italia', 'Italy'])) : d === 'mese' ? mesi[lang][k] : d === 'cliente' ? clienti[k][0] : d === 'prodotto' ? t(prodotti[k][0]) : d === 'famiglia' ? t(famiglie[k]) : t(regioni[k][0]);

  let punti: { nome: string; valore: number; prima?: number; secondo?: number }[] = [];
  if (q.per && attuale.length) {
    const d = q.per;
    const gruppi = (sel: Riga[]) => {
      const m = new Map<number, Riga[]>();
      for (const r of sel) { const k = chiave(r, d, q.anno === TUTTI); m.get(k)?.push(r) ?? m.set(k, [r]); }
      return m;
    };
    const prima_ = gruppi(precedente);
    const raccolti = [...gruppi(attuale)];
    if (d === 'trimestre') raccolti.sort(([x], [y]) => x - y); // in ordine di calendario
    punti = raccolti.map(([k, sel]) => {
      const v = valore(sel, q.misura);
      if (!q.confronto) return { nome: nome(d, k), valore: v, secondo: q.misura2 ? valore(sel, q.misura2) : undefined };
      const prima = valore(prima_.get(k) ?? [], q.misura);
      return { nome: nome(d, k), valore: q.confronto === 'crescita' ? (v / prima - 1) * 100 : q.confronto === 'contributo' ? v - prima : v, prima };
    }).filter((p) => Number.isFinite(p.valore));
    if (d === 'anno' && !q.top) punti.sort((x, y) => Number(x.nome) - Number(y.nome));
    else if ((d !== 'mese' && d !== 'trimestre') || q.top) punti.sort((x, y) => (q.ordine === 'basso' ? x.valore - y.valore : y.valore - x.valore));
    if (q.top) punti = punti.slice(0, q.top);
  }

  // La domanda come l'ha capita il sistema: il visitatore può controllarla.
  const parti = [t(nomiMisure[q.misura]) + (q.misura2 ? (lang === 'en' ? ' and ' : ' e ') + t(nomiMisure[q.misura2]).toLowerCase() : '')];
  if (q.per) parti.push((lang === 'en' ? 'by ' : 'per ') + t(nomiDimensioni[q.per]));
  parti.push(q.anno === TUTTI ? (lang === 'en' ? 'all years' : 'tutti gli anni') : (lang === 'en' ? 'year ' : 'anno ') + q.anno);
  if (q.mese !== undefined) parti.push((lang === 'en' ? 'month ' : 'mese ') + mesi[lang][q.mese]);
  if (q.trimestre !== undefined) parti.push((lang === 'en' ? 'quarter Q' : 'trimestre T') + (q.trimestre + 1));
  if (q.regione !== undefined) parti.push(q.regione === ITALIA ? t(['Italia', 'Italy']) : q.regione === ESTERO ? t(['Estero', 'Outside Italy']) : t(regioni[q.regione][0]));
  if (q.cliente !== undefined) parti.push(clienti[q.cliente][0]);
  if (q.famiglia !== undefined) parti.push(t(famiglie[q.famiglia]));
  if (q.prodotto) parti.push((lang === 'en' ? 'product: ' : 'prodotto: ') + q.prodotto + ' (' + trovati!.size + ')');
  if (q.confronto) parti.push((lang === 'en' ? 'compared with ' : 'rispetto al ') + (q.anno - 1));
  if (q.top) parti.push((q.ordine === 'basso' ? (lang === 'en' ? 'bottom ' : 'ultimi ') : lang === 'en' ? 'top ' : 'primi ') + q.top);

  const totale = valore(attuale, q.misura);
  // Per un numero da solo si mostra anche la variazione sull'anno prima, se c'è.
  const annoPrima = !q.per && q.anno > Math.min(...ANNI) ? valore(filtra(q.anno - 1), q.misura) : 0;

  return { variazione: annoPrima ? (totale / annoPrima - 1) * 100 : undefined, misura2: q.misura2 ? t(nomiMisure[q.misura2]) : '', soggetto: soggetto(q, lang), vuoto: !attuale.length, punti, totale, totalePrima: q.confronto ? valore(precedente, q.misura) : undefined, interpretazione: parti.join(' · '), misura: t(nomiMisure[q.misura]) };
}
