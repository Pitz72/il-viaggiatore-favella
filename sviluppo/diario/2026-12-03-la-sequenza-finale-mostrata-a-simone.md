---
data: 2026-12-03
ora: "02:35"
titolo: "La sequenza finale mostrata a Simone"
tipo: sessione
versione: 1.45.0
---

# La sequenza finale mostrata a Simone

## In breve
Registrati nel gioco vero i sei finali della storia, con la sequenza finale (intera per il finale A), per farla vedere a Simone;
misurata sui video la sequenza rielaborata nella 1.43.0, che non era mai stata verificata. Chiusa la questione del mix del menu.

## Contesto
Al punto della situazione dopo la 1.45.0 Simone ha risposto su tre questioni aperte:
1. gli aggiustamenti dopo i pareri esterni: «fa parte del normale processo di un software quando il pubblico comincia a conoscerlo.
   Purtroppo non abbiamo una base di betatester»;
2. il menu d'avvio e la regola del mix: «se i volumi sono quelli che ho chiesto io quando ho detto ok, allora è ok»;
3. la sequenza finale: «è uguale per tutti i finali? Dovresti trovare il modo di mostrarmela così mi rendo conto».

## Lavoro fatto
- **La risposta alla domanda**: la sequenza è **una sola per tutti e sei i finali** (`app/src/components/SequenzaFinale.tsx`,
  tempi in `app/src/finale/scaletta.ts`). Cambia soltanto la frase del finale, quella che il motore scrive dopo «FINALE —». Le
  parti, nell'ordine: il tramonto su Acquamorta dalla riva del guado, senza figure; le bande nere che si richiudono; la frase del
  finale nel cielo (dal 6° al 20° secondo); la notte che scende con le stelle (dal 18° al 30°); il titolo e i titoli di coda;
  «Grazie per aver giocato»; il nero; i loghi di Runtime e di FAVELLA 1 sulla coda della canzone; poi il menu d'avvio. Dura quanto
  la canzone «La mano sa ancora la forma» (156 s), cioè circa 2 minuti e 38 secondi. Anche i tre finali amari, che il motore chiude
  con `termina` e non con `vinci`, la hanno: dopo una morte invece si torna subito al menu. Da Extra → Titoli di coda è la stessa
  sequenza senza la frase.
- **Il modo di mostrarla**: `strumenti/percorso-ascolto.py --finale <percorso> [secondi]` gioca dal ponte la partita di un finale
  (`collaudo/percorsi.py`) e segna un frammento dall'ultimo comando al guado fino alla soglia di casa; `strumenti/registra-partita.cjs`,
  in un frammento con `finale`, dopo l'ultimo comando continua a registrare il riquadro del finale e la sequenza, per i secondi dati
  o fino al menu d'avvio. Sei video in `video/` (fuori da git, M03):
  - `sequenza-finale-A_peppe.mp4`: 4 min 40 s, gli ultimi passi, il finale col ragazzo e la sequenza intera fino al menu;
  - `sequenza-finale-{B_cavallo,C_fede,D_vuoto,E_fucile,F_fucile_pep}.mp4`: 2 min 28 s – 2 min 44 s, gli ultimi passi, il
    finale e i primi 40 secondi della sequenza (la frase, la notte, il titolo).
  Mandati a Simone.
- **Il menu d'avvio**: i suoi volumi sono quelli approvati il 1° dicembre (l'alba a 0,13, il brano a 1,5, come nella 1.44.0). Dal 2
  dicembre l'alba passa dal cursore «ambiente» invece che dagli «effetti», e tutti e due partono al 100%. La questione è chiusa:
  il menu resta così. Scritto in `pre-produzione/13-ambienti.md` e in `sviluppo/PROSSIMI-PASSI.md`.

## Decisioni
- **Partite vere e non la pagina di prova `?sequenza`.** Così si vede quello che vede chi gioca: il riquadro del finale letto dal
  narratore, il passaggio e la sequenza con l'orologio preso dalla musica vera.
- **Una sola sequenza intera e cinque brevi.** Dopo i primi 40 secondi la sequenza è identica per tutti; sei copie intere sarebbero
  state 16 minuti uguali.

## Verifiche
- I sei video misurati fotogramma per fotogramma, dieci volte al secondo (luce media, fermi immagine, suono secondo per secondo).
  Nel finale A i tempi tornano con `scaletta.ts`, partendo da un inizio della sequenza a circa 119 s del video: il tramonto si
  accende in 2–3 s; la notte scende fra 139 e 151 s (luce da 56 a 12,8, cioè 18–30 s dopo l'inizio); il nero a 262 s, Runtime
  263–267, FAVELLA 269–274, il menu a 277. Nella sequenza ci sono due soli fermi, tutti e due voluti: la notte ferma intorno al
  150° secondo (resta solo lo zoom lentissimo) e «Grazie» fermo al centro negli ultimi 4 secondi della colonna. **Nessun fermo
  dell'orologio e nessun nero fuori posto**, cioè non c'è il difetto che il trailer della 1.43.0 aveva.
- Il suono non si interrompe mai durante la sequenza (fra −12 e −40 dBFS). Fra la fine del gioco e la sequenza ci sono 2–4 secondi
  di silenzio su nero, sempre: il respiro dopo la voce del finale, la musica della partita che si spegne, l'attacco della canzone a
  mezzo secondo.
- Guardati in un foglio di fotogrammi tutti e sei i finali: in ognuno c'è la frase giusta, sia nel riquadro del gioco sia nel cielo.

## Questioni aperte
- Simone guarda i video e dice se la sequenza va bene così; il punto «Controllare la sequenza finale» di `PROSSIMI-PASSI.md` si
  chiude con il suo giudizio. Le cose da notare, se vuole: i 2–4 secondi di nero e silenzio prima della sequenza; nelle frasi su
  due righe può restare sola una parola, per esempio «accorta.» nel finale D.
