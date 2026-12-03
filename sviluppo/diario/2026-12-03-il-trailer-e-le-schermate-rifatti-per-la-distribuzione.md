---
data: 2026-12-03
ora: "16:40"
titolo: "Il trailer e le schermate rifatti per la distribuzione"
tipo: sessione
versione: 1.46.0
---

# Il trailer e le schermate rifatti per la distribuzione

## In breve
I video del trailer erano del 20 ottobre e le schermate della pagina del 1° novembre, tutti di prima della veste pittorica. Ora ci
sono:
- il trailer della 1.46.0 in italiano e, per la prima volta, in inglese (1080p e 720p);
- otto schermate nuove, quattro per lingua, con le testate dipinte.

## Contesto
Simone, dopo il rilascio della 1.46.0: «hai ragione, dobbiamo rifare il trailer». Alla domanda se cominciare: «Adesso». Servono alla
distribuzione: la pagina su itch.io (che vuole il trailer e le schermate) e la scheda su IFDB.

## Lavoro fatto
- `strumenti/esporta-trailer.cjs`:
  - con `--lingua en` imposta lingua e voce inglese prima che l'app le legga, e scrive `video/il-viaggiatore-intro-en.mp4` e
    `-en-720p.mp4`;
  - usa un profilo temporaneo, come le schermate;
  - la durata passa da 88,4 a 88,5 s, come `DURATA` di `trailer/scaletta.ts`.
- `strumenti/trailer-mix.cjs`: con `lingua: "en"` mette sotto il trailer la voce di Enzo inglese (`voce/en/trailer.opus`).
- Esportati i quattro video (M03, fuori da git), 88,5 s a 30 fps, AAC 192k:
  - `il-viaggiatore-intro.mp4`, 88 MB, e `-720p.mp4`, 14 MB, che sostituiscono quelli del 20 ottobre;
  - `il-viaggiatore-intro-en.mp4`, 91 MB, e `-en-720p.mp4`, 14 MB, nuovi.
- `strumenti/schermate.cjs`: chiusa la finestra della prima lingua, Electron usciva da solo e il giro inglese non partiva, senza
  errore. Ora resta aperto (`window-all-closed`). Rifatte le otto schermate di `pagine/schermate/` (1600×900): il diario a casa, il
  dialogo con Nunzio, la mappa al pozzo, la conferma del cibo a Saverio.
- Mandati a Simone i due video a 720p e i provini delle schermate.

## Decisioni
- **Il trailer inglese** è una scelta mia, fuori dalla richiesta: la pagina su itch.io è in due lingue, e il trailer aveva già testi e
  voce inglesi nel gioco.
- Non ho toccato le schermate della pagina su GitHub Pages: si aggiornano col workflow «Pagine» o col prossimo rilascio. Lo decide
  Simone.

## Verifiche
- Prima una prova di 10 secondi in inglese: testi a schermo inglesi, suono presente.
- I due trailer interi, con i filtri di ffmpeg:
  - un solo tratto nero, 0,37 s a 49 s: il passaggio voluto dalla mappa ai «cinque modi» (`scaletta.ts`, mappa fino a 49,0, cinque
    da 48,8). Nessun nero a 69,65 s, dove la 1.43.0 si fermava;
  - nessun silenzio sotto −50 dB per più di un secondo;
  - −14,8 LUFS l'italiano, −14,7 l'inglese;
  - 101 rumori e 28 frasi di voce in tutti e due.
- Un provino ogni 6 secondi del trailer inglese: lettere, strada, secca, invaso, mappa, cinque modi, guado, sete, violenza, numeri,
  titolo, tutti in inglese.
- Le schermate guardate una per una nelle due lingue.

## Seguito: i testi e le copertine per YouTube
Simone: «si vanno bene. Devi scrivermi i titoli, i testi e le copertine per youtube cosi li carico».
- **`grafica/youtube/LEGGIMI.md`**, per ognuno dei due trailer:
  - titolo, descrizione con i collegamenti (gioco nel browser, release, FAVELLA 1, codice), capitoli, crediti del trailer e tag;
  - le impostazioni di YouTube Studio da scegliere.
  Dati e frasi vengono dalla descrizione per itch.io e dai titoli di coda.
- **Le copertine** 1280×720 (`grafica/youtube/il-viaggiatore-youtube-it.jpg` ed `-en.jpg`): due formati nuovi nel generatore delle
  locandine, `youtube` e `youtube-en` (`app/src/locandine/formati.ts`). La tavola panoramica, «IL VIAGGIATORE» grande, «TRAILER»
  in ambra, la frase del biglietto a mano (in inglese quella del trailer inglese) e i marchi. In `main.ts` due campi nuovi del formato:
  `sotto`, la scritta al posto della firma, e `lingua`, per la frase.
- **I capitoli** riuniscono le scene della scaletta a due a due: YouTube vuole capitoli di almeno 10 secondi, e diverse scene ne
  durano 8. La licenza consigliata è quella standard di YouTube, non Creative Commons, per via dei rumori ElevenLabs. Sulla domanda
  dei «contenuti alterati o sintetici» ho dato il mio parere, «No» (il trailer è illustrato e la voce non imita nessuno), e la
  scelta resta a Simone.
- **Una discordanza trovata**: il biglietto, nel gioco inglese e sulle pagine, dice «There's no need to come back.»; nel trailer
  inglese, «THERE'S NO POINT COMING BACK.». Le descrizioni per YouTube seguono il gioco, la copertina inglese segue il trailer.

## Questioni aperte
- ~~Simone guarda trailer e schermate~~: «si vanno bene» (3 dicembre 2026).
- ~~Simone carica i due trailer su YouTube~~: fatto lo stesso giorno, sul canale Runtime Radio: italiano <https://www.youtube.com/watch?v=gP0bcxNUTSs>, inglese
  <https://www.youtube.com/watch?v=tb6fwlK9e4g> (titoli controllati con l'oEmbed di YouTube). Vanno nella pagina su itch.io.
- La frase del biglietto in inglese: una sola fra «no need to come back» e «no point coming back».
- **Nella mappa inglese il mare è scritto «MARE»** (`app/src/gioco/stampa.ts`, il nome stampato sulla carta). Serra Alta e Torrente
  Morto restano di proposito, come nomi propri, ma «mare» è un nome comune e in inglese è «SEA». La stampa non conosce la lingua,
  quindi correggerlo vuol dire cambiare il gioco: una 1.46.1. Lo chiedo a Simone.
- La copia su F: del 3 dicembre (`Il Viaggiatore - fuori da GitHub - 2026-12-03`) ha i video del trailer di prima: quelli nuovi stanno
  solo in `video/`.
- Le schermate nuove arrivano su GitHub Pages solo col workflow «Pagine» o col prossimo rilascio.
