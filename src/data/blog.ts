// Gli articoli in italiano stanno in src/content/blog/, quelli in inglese in src/content/blog/en/
// con lo STESSO nome di file (serve al pulsante che passa da una lingua all'altra).
export const linguaArticolo = (p: { id: string }) => (p.id.startsWith('en/') ? 'en' : 'it');
export const slugArticolo = (p: { slug: string }) => p.slug.replace(/^en\//, '');
