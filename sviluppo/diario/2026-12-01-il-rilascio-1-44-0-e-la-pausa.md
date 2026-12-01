---
data: 2026-12-01
ora: "16:13"
titolo: "Il rilascio 1.44.0 e la pausa"
tipo: sessione
versione: 1.44.0
---

# Il rilascio 1.44.0 e la pausa

## In breve
Rilasciata la **1.44.0**, su ordine di Simone: i rumori veri di ElevenLabs, i passi nuovi della Secca, il menu d'avvio con l'ambiente e
la musica, le cinque rifiniture del trailer. Poi la pausa: «ok ci fermiamo qui».

## Contesto
In questa sessione Simone ha ascoltato e guardato nel gioco desktop tutto ciò che era fermo dal 25 novembre, ha fatto rifare i passi
della Secca e ha voluto un suono sul menu d'avvio (diari «I passi della Secca rifatti» e «Il menu d'avvio non è più muto»). Alla fine:
«No, ok ci fermiamo qui. Committa pusha verifica sync locale e main. Rilascia la nuova versione. Segna quello che è stato fatto e metti
in evidenza le cose che dobbiamo ancora fare da programma per la prossima volta. Procedi in autonomia fino al momento in cui andiamo in
pausa.»

## Lavoro fatto
- **La sincronia**: clone pulito e uguale a `origin/main` (`418e25a`) prima di cominciare.
- **La versione** (`6483fb8`): `node strumenti/versione.mjs prepara minor`, 1.43.1 → 1.44.0 in `versione.json`, nei due `package.json`
  e nei due lockfile; nel CHANGELOG «Non rilasciato» è diventata «[1.44.0] - 2026-12-01». È una **minor**: ci sono cose nuove per chi
  gioca (i rumori registrati, il menu che suona), nessun `.fav` cambiato, nessuna impronta né formato dei salvataggi toccati.
- **Il rilascio**: `gh workflow run rilascio.yml --ref main`, run `46676370397`, circa un quarto d'ora. Sette lavori verdi: verifica
  della versione, collaudo, pacchetti Windows, pacchetti Linux, release, e i due delle pagine.
- **Lo stato vivo**: in testa a `sviluppo/PROSSIMI-PASSI.md` c'è ora **il programma per la prossima volta**, in sei punti (gli
  ambienti in partita, la sequenza finale, video e schermate del trailer vecchio, la licenza ElevenLabs, itch.io, la seconda copia dei
  master); le voci del trailer, dei suoni e del menu sono passate in «Chiuso».
- **La memoria** di Claude: la nota sui suoni ElevenLabs dice ora rilascio, pausa e ripresa.

## Decisioni
- **Minor e non patch** — perché: oltre alle correzioni ci sono suoni nuovi e un menu che prima era muto.

## Verifiche
- Prima del commit della versione: `finali.py` TUTTO OK, `mirate.py` TUTTE OK, `salvataggi.py -n 40` (40 partite, 54 salvataggi
  ricaricati), `doppiaggio.py`, `effetti.py` e `traduzione.py` TUTTO OK, `strumenti/carta-trailer.py controlla` ok, `tsc` ed ESLint
  puliti, `desktop/prove.cjs` 21 prove, `versione.mjs verifica --rilascio` coerente (gioco 1.44.0, motore 1.5.0, formato 1); il tag
  `v1.44.0` non esisteva. Poco prima, nella stessa sessione, l'autoverifica del pacchetto desktop superata.
- `gh release view v1.44.0`: pubblicata (né bozza né pre-release) su `6483fb8`, sette file (installer e portatile Windows, blockmap,
  AppImage e .deb Linux, `latest.yml`, `latest-linux.yml`); il tag `v1.44.0` sul remoto punta a `6483fb8`.
- La pagina: `https://pitz72.github.io/il-viaggiatore-favella/` e `gioca/` rispondono 200; la presentazione cita solo la 1.44.0.

## Questioni aperte
- Non provati: il pacchetto scaricato e l'aggiornamento automatico da una 1.43.1 installata.
- Alla ripresa: il programma in testa a `sviluppo/PROSSIMI-PASSI.md`.
