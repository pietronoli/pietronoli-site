Sito pietronoli.it

Sito statico fatto con Astro 4 (non aggiornare Astro). Il codice sta su GitHub (repo pietronoli-site) e Vercel pubblica il sito da solo a ogni push sul ramo principale.

Regole di lavoro
Rispondi a Pietro in italiano, dandogli del "tu", con frasi complete di verbo, e spiega ogni termine tecnico o sigla in parole semplici la prima volta che compare.
Prima di ogni modifica importante lavora su un ramo separato, non direttamente sul ramo principale. Commit e push solo dopo la mia approvazione esplicita.
Dopo ogni modifica esegui npm run build e controlla che finisca senza errori.
Cose da non fare
Non cancellare né sovrascrivere src/data/sito.ts: contiene la partita IVA, la sede e l'ID del modulo Formspree reali.
Non pubblicare recensioni inventate o di esempio sulla pagina Celle: si pubblicano solo recensioni reali, con consenso e vera:true.
La pagina /celle è indicizzabile ma non deve essere linkata dal resto del sito. /materiali-corsi, /escludi-me e /celle/recensione sono nascoste.
Stato e cose in sospeso
Titoli in Instrument Serif; attestati in public/img/certificazioni/ (il nome del file deve coincidere con lo slug in certificazioni.astro).
Il sito è online su www.pietronoli.it dal 27 dicembre 2026 (piano Vercel Pro). DNS su Aruba: non toccare MX, TXT, autodiscover e il record di verifica di Google.
I reindirizzamenti dagli indirizzi del vecchio sito Wix sono in vercel.json. La copia del vecchio sito è in C:\Miei progetti\vecchio-sito-wix.
Dopo aver modificato i corsi o src/data/formazione.ts esegui npm run catalogo e includi i due PDF nel commit.
Da fare: codice CITRA e CIN nella pagina Celle; disdetta di Wix e poi eliminazione del record CNAME m su Aruba; controllo di Google Search Console; rinnovo attestato MCT dopo il 31 dicembre 2026; decidere la pagina degli uffici di Viale dei Mille 32; datori di lavoro 1995-2005 nella cronologia; BI Atlas (verifica del nome, prova della richiesta di dimostrazione, collegamento al suo sito).
