Sito pietronoli.it

Sito statico fatto con Astro 4 (non aggiornare Astro). Il codice sta su GitHub (repo pietronoli-site) e Vercel pubblica il sito da solo a ogni push sul ramo principale.

Regole di lavoro
Rispondi a Pietro in italiano, dandogli del "tu", con frasi complete di verbo, e spiega ogni termine tecnico o sigla in parole semplici la prima volta che compare.
Prima di ogni modifica importante lavora su un ramo separato, non direttamente sul ramo principale. Commit e push solo dopo la mia approvazione esplicita.
Dopo ogni modifica esegui npm run build e controlla che finisca senza errori.
Cose da non fare
Non cancellare né sovrascrivere src/data/sito.ts: contiene la partita IVA, la sede e l'ID del modulo Formspree reali.
Non pubblicare le tre recensioni di esempio della pagina Celle (hanno vera:false): si pubblicano solo recensioni reali, con consenso e vera:true.
La pagina /celle è indicizzabile ma non deve essere linkata dal resto del sito. /materiali-corsi e /escludi-me sono nascoste.
Stato e cose in sospeso
Titoli in Instrument Serif; attestati in public/img/certificazioni/ (il nome del file deve coincidere con lo slug in certificazioni.astro).
Da fare: video delle interviste (src/data/videos.ts), catalogo corsi, conferma prezzi 2028 febbraio-maggio, anno in cui è diventato docente ufficiale Cognos (2000 o 2001), spostamento del dominio www.pietronoli.it (non toccare MX, TXT e autodiscover su Aruba), rinnovo attestato MCT dopo il 31 dicembre 2026
