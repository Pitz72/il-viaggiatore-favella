---
data: 2026-12-18
ora: "08:57"
titolo: "I bug della diretta con Pixel Debh e la 1.46.1"
tipo: sessione
versione: 1.46.1
---

# I bug della diretta con Pixel Debh e la 1.46.1

## In breve
Nella diretta di Pixel Debh del 16 dicembre il gioco è stato giocato in pubblico fino a un finale e ha mostrato alcuni difetti: quattro
sono corretti nella 1.46.1, uno non era un difetto.

## Contesto
Simone è stato ospite di Pixel Debh (https://www.youtube.com/watch?v=uNaIXZ7qAwU, circa tre ore). I punti sono stati raccolti dalla
trascrizione automatica del video, poi riprodotti nel motore. Simone ha chiesto di correggere e rilasciare, cambiando solo il numero di
patch. Il lavoro è stato fatto in un clone temporaneo, da una sessione aperta sul repository del suo sito: la cartella di progetto sul
computer non c'è più (cancellata da Simone, come previsto il 5 dicembre).

## Lavoro fatto
- **Tore** (`z6-colline.fav`): nuovo `stato del formaggio` (offerto → scambiato); l'opzione del baratto c'è solo finché è offerto. Prima,
  con la sorgente a due passi, cinque baratti portavano il cibo da 1 a 16, e si poteva ricominciare (2:35:05 del video).
- **Il filtro sulla pompa** (`z3-invaso.fav`): tre regole per `usa il filtro su la pompa`. Con le pastiglie, le stesse risposte e gli
  stessi effetti di `usa le pastiglie su la pompa`; senza, la descrizione del filtro, che dice già che ci vuole anche il trattamento.
  Testi già doppiati e tradotti: nessuna voce nuova (1:51:12).
- **Il sole sul pulsante dei sorsi**: l'anteprima (`ponte.py`, `_logorio_del_turno`) conta quanto il luogo si riprende nello stesso
  turno; `azioni.ts` e `PannelloScorta.tsx` lo scrivono sotto i numeri («qui la sete risale di 2»), in inglese «here thirst climbs
  back by 2». In diretta era sembrato che l'acqua di Nunzio non dissetasse (1:28:14): le regole erano giuste, il pulsante no.
- **Il muro di Acquamorta** (`z7-guado.fav`): via «con la data di tre giorni fa» (2:45:30). La voce è un taglio della registrazione di
  Enzo, non una generazione nuova: dalla clip italiana `d27749b6` tolto il tratto 12,05–14,25 s (nuova `484629e2`), dalla clip inglese
  `4265c05b` il tratto 9,55–10,70 s (nuova `58512b29`), con una dissolvenza di 20 ms nel silenzio.
- **`doppiaggio/attribuzioni.json`**: le voci dei messaggi si attribuiscono per numero di riga, e le righe aggiunte in `z6-colline.fav`
  avevano spostato le tre di Peppe al valico (142–144 → 146–148). Se ne accorge il manifest: quattro battute sparivano.
- Prove nuove in `collaudo/interfaccia.py` (filtro, sole, ombra) e `collaudo/giocate.py` (Tore una volta sola).

**Non era un difetto**: Onofrio che «non dà più l'oggetto» (2:40:29). La lettera o il fucile li indica nella grotta, e restano lì finché
non si fa posto nella bisaccia.

## Decisioni
- **Tore una volta sola** (scelta di Simone) — perché: la proposta era di offrirlo solo con poco cibo, come Nunzio; lui ha preferito
  il limite netto.
- **Togliere la data dal muro** (scelta di Simone) — perché: era voluta (`06-ramificazione.md`, §3.4) e legata al «Lo so da tre giorni,
  che arrivavi» di Cosimo, ma letta da sola confonde; in diretta se n'è accorto lui stesso.
- **1.46.1 e non 1.47.0** (scelta di Simone) — perché: sono correzioni. `VERSIONI.md` e `CLAUDE.md` avrebbero chiesto una minor, dato
  che i `.fav` cambiano: qui vale la sua parola.
- **Solo le due parti nuove della voce** (scelta mia) — perché: rifacendo il banco, 79 file Opus di altre battute uscivano diversi di
  pochissimo senza che il testo fosse cambiato; sono rimasti quelli approvati. I resoconti `banco.json` sono quelli del giro completo.

## Verifiche
- I 23 gruppi di collaudi della CI in locale, tutti verdi, compreso l'esploratore; `python collaudo/doppiaggio.py` e
  `python collaudo/traduzione.py` fra questi.
- `python collaudo/verosimili.py --regola` superato, con Tore limitato a un baratto.
- Le due clip nuove riascoltate dal riconoscimento vocale: il testo è quello nuovo, parola per parola. Volume entro 0,5 LU dalle vecchie.
- Nel browser, partita vera fino al tratto: il pulsante dice «sete 7 → 3 · acqua 6 → 5» e sotto «qui la sete risale di 2». La prima
  stesura stava su una riga sola e usciva dal riquadro: corretta.

## Questioni aperte
- Le due voci tagliate: ascoltate da Simone lo stesso giorno, «mi sembrano ok».
- I pacchetti su itch.io: Simone ha sostituito il portatile e il `.deb`; nome e peso letti dalla pagina pubblica sono quelli della
  release `v1.46.1`. Installer e AppImage restano alla 1.46.0, perché si aggiornano da soli da GitHub.
- **L'aggiornamento automatico** non è mai stato provato su un gioco installato: con la 1.46.0 su itch.io e la 1.46.1 su GitHub è
  l'occasione per farlo.
