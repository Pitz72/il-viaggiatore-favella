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

## Questioni aperte
- Simone guarda trailer e schermate.
- **Nella mappa inglese il mare è scritto «MARE»** (`app/src/gioco/stampa.ts`, il nome stampato sulla carta). Serra Alta e Torrente
  Morto restano di proposito, come nomi propri, ma «mare» è un nome comune e in inglese è «SEA». La stampa non conosce la lingua,
  quindi correggerlo vuol dire cambiare il gioco: una 1.46.1. Lo chiedo a Simone.
- La copia su F: del 3 dicembre (`Il Viaggiatore - fuori da GitHub - 2026-12-03`) ha i video del trailer di prima: quelli nuovi stanno
  solo in `video/`.
- Le schermate nuove arrivano su GitHub Pages solo col workflow «Pagine» o col prossimo rilascio.
