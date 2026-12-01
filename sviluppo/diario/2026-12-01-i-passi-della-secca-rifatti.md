---
data: 2026-12-01
ora: "15:43"
titolo: "I passi della Secca rifatti"
tipo: sessione
versione: 1.43.1
---

# I passi della Secca rifatti

## In breve
Simone ha ascoltato nel gioco desktop il lavoro non rilasciato del 25 novembre e lo ha approvato tutto, tranne i passi della
scena «La Secca» nel trailer, che gli sembravano «zoccoli di cavallo su sampietrino»: sono rifatti con tre prese nuove di
ElevenLabs, scelte da lui.

## Contesto
Su `main` c'erano, non rilasciate, le cinque rifiniture del trailer e i 27 rumori ElevenLabs (diari del 25 novembre). Simone ha
chiesto di aprire il gioco desktop e di dirgli che cosa ascoltare. Il suo giudizio: loghi di Runtime Multimedia e di FAVELLA 1 a
posto; nel trailer niente più lampo all'attacco; busta, biglietto, lettera, mappa e firma («un gioco in FAVELLA1 di Simone Pizzi»,
«a FAVELLA1 game by Simone Pizzi») a posto; la carta della mappa in partita a posto; i passi a posto **tranne quelli della Secca**.
Poi ha chiesto di vedere i titoli di coda: ci sono già, in Extra → Titoli di coda.

## Lavoro fatto
- Il tratto della Secca (da 17,6 a 25,2 s, `trailer/scaletta.ts`) usa i passi «crosta», tagliati dalle tre prese T05b
  («dry cracked mud crust, crunchy snaps»), ed è il tratto in cui i passi suonano più forte (volume 1,0).
- A questionario Simone ha scelto le prese nuove. Generate con il connettore ElevenLabs, nello stesso flusso, tre prese T05e
  (Sound Effects v3, 6 s, influenza 0,5; 60 crediti): «soft worn rubber-soled shoes walking on dry dusty earth, dull muffled
  thuds, crumbling dry soil and fine grit». Scaricate in `effetti/master/T05e_{1,2,3}.mp3` e messe a confronto con le vecchie in
  `effetti/master/ascolta-secca.html`, aperta nel browser di Simone (il browser integrato mostra i file locali come istantanee
  senza audio). Simone: «Tutte e tre».
- `strumenti/effetti.py`: `passo-crosta` ora viene da T05e_1–3; rifatti gli otto `passo-crosta-*.opus`.
- Il livello nel gioco rimisurato con `strumenti/effetti-livelli.cjs`: 0,486 (prima 0,806).
- Il gioco desktop ricostruito (`node prepara.mjs`) e riaperto per Simone.

## Decisioni
- **Solo la crosta cambia nei file** — perché: `effetti.py` rifà tutti gli Opus, e la codifica non viene bit per bit uguale;
  gli altri 73 file, già approvati da Simone, sono stati riportati com'erano (`git checkout`).
- **Solo il livello della crosta cambia nell'indice** — perché: la misura dei livelli usa rumore sintetico casuale e, rifatta,
  sposta di qualche per cento anche gli altri effetti; Simone li aveva appena giudicati, quindi restano i valori di prima.

## Verifiche
- Le tre prese: MP3, 44,1 kHz stereo, 6,03 s ciascuna (ffprobe).
- I nuovi colpi: 8 file da 0,08 a 0,38 s; attacco medio a metà picco 3,3 ms contro 2,1 delle vecchie (più morbido).
- `collaudo/effetti.py`: TUTTO OK (301 KB, picchi fra −6 e −0,5 dBFS). `collaudo/doppiaggio.py`: TUTTO OK.

## Questioni aperte
- (chiuso: Simone ha sentito il trailer con i passi nuovi nel gioco desktop: «Bene, porta su main»; commit `e83ab30` su `main`.)
- Il rilascio lo decide Simone.
