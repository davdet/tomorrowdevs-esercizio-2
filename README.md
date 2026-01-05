# ESERCIZIO 2: Database & Queries
- Aprire il progetto con VS Code o un editor equivalente
- Installare i pacchetti npm aprendo un terminale e digitando `npm i`
- Aprire il file `index.js` e digitare nel terminale `node .` (crea il database e ne stabilisce una connessione)
- Aprire il file `tables.js` e digitare nel terminale `node ./tables.js` (crea le tabelle del database)
- Aprire il file `seed.js` e digitare nel terminale `node ./seed.js` (popola il database con dei dati mockati)
- Aprire il file `test-queries.js` e digitare nel terminale `node ./test-queries.js` (interroga il database sulla base delle query contenute nel file `queries.js`)

## Cosa fa l'esercizio
L'esercizio crea un database, lo popola di dati e lo interroga.

## Scelte tecniche
Il progetto è stato trasformato in tipo `module` in maniera tale da poter utilizzare gli import.
Per gestire il database è stato utilizzato `sqlite`, e in particolare il pacchetto npm `better-sqlite3`. Per avere una panoramica sul database in fase di sviluppo è stato usato il software `DB Browser (SQLite)`.