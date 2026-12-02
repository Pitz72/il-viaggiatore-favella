---
data: 2026-12-02
ora: "13:51"
titolo: "Il censimento degli ambienti"
tipo: sessione
versione: 1.44.0
---

# Il censimento degli ambienti

## In breve
Censiti i 39 luoghi per i suoni d'ambiente, generati e messi in partita tutti gli ambienti (sette letti di zona e nove accenti), fissato
il mix che Simone ha dato («voce 100, musica 50, ambiente 30») e registrati sette frammenti di partita vera, uno per zona, perché li
potesse sentire senza giocare. Simone ha approvato le generazioni e chiesto un'analisi di volume e di spettro: i giri più chiari
sono scesi a metà, gli altri molto meno, e i frammenti sono stati registrati di nuovo. Sul secondo ascolto, luogo per luogo: volumi
più bassi in nove luoghi, due porte tolte dal letto del paese, un cane lontano alla porta.

## Contesto
Dopo il rilascio della 1.44.0 il primo punto del programma era «i suoni d'ambiente in partita». Simone: «Ora cosa resta? i rumori
ambientali?», poi «Sì, il censimento». A metà giornata, dopo il primo letto, il percorso è cambiato: Simone non poteva stare al
computer («oggi è una giornata complicata») e ha chiesto tre cose:
1. «mettere un cursore di regolazione nelle opzioni è ok. Ma questo non significa che noi non si debba impostare un mix master nostro
   secondo la nostra visione»;
2. «realizza tutti i suoni ambientali che sai fare, solo una presa per ognuno, e poi trova il modo di farmeli sentire mixato con il
   resto dei suoni registrando dei frammenti di gioco senza farmi andare a esplorare a me il gioco»;
3. «se la voce è 100 […] la musica deve essere 50 e i suoni ambientali 30».

## Lavoro fatto
- **Il censimento** in [`pre-produzione/13-ambienti.md`](../../pre-produzione/13-ambienti.md): zona per zona, luogo per luogo, che cosa
  dice il testo e che cosa si propone; i prompt dei letti; livelli, cambi, peso, costo. Le decisioni di Simone, a questionario: sette
  letti e nove accenti; negli interni la zona da fuori, filtrata come la musica; un cursore «ambiente» col suo canale; si comincia da
  Acquaviva.
- **Acquaviva**: tre prese del letto (Z1, 300 crediti) e la pagina `effetti/master/ascolta-acquaviva.html`; Simone ha scelto **Z1_1**.
- **Il canale «ambiente»**: quarto canale del bus (`lib/suono.ts`), `volumeAmbiente` nelle opzioni (`lib/opzioni.ts`, base 100%), il
  cursore «Ambiente / Ambience» nella scheda Audio (`gioco/Opzioni.tsx`), l'autoverifica. L'ambiente del menu ora passa da lì.
- **Gli altri quindici giri**, una presa ciascuno (1.500 crediti, nodi Z2–Z7 e AC1–AC9 del flusso «Il Viaggiatore — effetti
  sonori»): i letti della piana, dell'invaso, della statale, del paese, delle colline, del guado; gli accenti del pozzo, della diga, del
  fondale, del sottopasso, della discesa, dell'osteria, della sorgente, del guado, della strada di Acquamorta. Prompt in
  [`effetti/LEGGIMI.md`](../../effetti/LEGGIMI.md). Nel letto del paese niente uccelli né cani (il censimento lo lasciava aperto: un cane
  avrebbe fatto pensare a quello della serra).
- **Una cartella loro**, `app/public/ambienti/` (16 Opus stereo, 4,9 MB, e l'indice), scritta da **`strumenti/ambienti.py`**: gli
  effetti si decodificano tutti all'avvio, e sedici giri da 30 secondi avrebbero tenuto in memoria circa 200 MB. Lo strumento misura la
  loudness di ogni giro e scrive il `livello` che lo porta a −23 LUFS come voce e musica, senza alzare oltre +6 dB le prese quasi
  silenziose (pozzo, sottopasso, osteria).
- **`gioco/ambiente.ts`**: un letto per zona e un accento per luogo (tabelle `LETTI` e `ACCENTI`), caricati quando servono e tolti
  dalla memoria quando non suonano più; nella stessa zona il letto continua, fra due zone dissolvenza di 3,5 s, gli accenti in 2,5 s;
  ogni giro riparte da un punto a caso; negli interni lo stesso filtro della musica (`DENTRO`, ora esportato da `musica.ts`); sotto la
  voce scende a 0,6; alla soglia, alla fine e uscendo si spegne. Agganciato in `components/ViaggiatorePlayer.tsx` accanto alla musica.
- **Il mix**: voce 100, musica 50, ambiente 30, letti come tre cursori sulla stessa misura (−23 LUFS). La voce esce dal bus a 0,9:
  la musica passa da 0,4 a **0,45** (`gioco/musica.ts`), l'ambiente sta a **0,27** (`gioco/ambiente.ts`), gli accenti a 0,7 del letto.
  Quando il narratore parla, musica e ambiente scendono ancora come prima. Il menu d'avvio resta com'era approvato.
- **`collaudo/ambienti.py`**, nella CI: indice, licenza, file, livelli, tabelle del codice contro l'indice, un letto per zona, peso
  sotto gli 8 MB, picchi. `LICENSE-CONTENUTI.md` nomina la cartella nuova, fuori dalla licenza libera come gli effetti.
- **I frammenti registrati**: **`strumenti/percorso-ascolto.py`** gioca col motore vero il percorso del finale A (con le deviazioni per
  fondale, torre di presa e sottopasso) e ne scrive i comandi; **`strumenti/registra-partita.cjs`** apre il gioco vero in Electron, lo
  rigioca con `window.__gioco.manda` e registra la sola scheda del gioco (immagine e suono, `chromeMediaSource` «tab») nei tratti scelti,
  aspettando dopo ogni comando che il narratore finisca (`__gioco.parla()`, nuovo, solo in sviluppo). Sette video in `video/`.

- **L'analisi e i ritocchi**, dopo il giudizio di Simone sui video: «le generazioni vanno molto molto bene. E questo è un punto
  approvato. Ma dovresti fare una analisi di volume o spettroscopica. Ci sono alcuni suoni ambientali che andrebbero abbassati del 50%
  e altri di molto meno». **`strumenti/ambienti-analisi.py`** prende ogni giro col guadagno del gioco e lo mette accanto a 60 battute
  del doppiaggio e alla musica della sua zona: LUFS, dBA (la curva A, che a volumi bassi segue l'orecchio meglio della K), quota di
  acuti, picchi sui 100 ms, distanza dalla voce fra 1 e 4 kHz, quanto sporge sulla musica. Il colpevole erano gli acuti: a parità di
  LUFS il vento delle colline e il greto del guado stavano a −36 dBA e a meno di 6 dB dalla voce. Proposti e scritti in
  `strumenti/ambienti.py` (`RITOCCHI`): −6 dB colline e guado, −5,5 sorgente e acqua del guado, −3,5 piana, −3 statale, fondale e
  sottopasso, −2 paese e osteria (per i picchi), fra −1,5 e −0,5 Acquaviva, invaso, discesa, strada; pozzo e diga com'erano. Rifatto
  l'indice, l'analisi propone 0 per tutti. Tabella intera nel censimento. Poi i sette frammenti registrati di nuovo, sopra i primi.
- **Il secondo ascolto**, luogo per luogo: «La Piazza, abbassa del 30%», casa, bar e margine −25%, il tratto −20%, la conca −15%, il
  sentiero «forse» −15%, il valico −30%, il guado −20%; il resto «ok». Fatto con una tabella nuova, `LUOGHI` in `gioco/ambiente.ts`,
  che moltiplica l'ambiente del luogo (0,7 per «il 30% in meno», come il 50% era stato la metà); `collaudo/ambienti.py` controlla che
  nomini luoghi veri. «La piazzetta ok ma si sentono rumori di porte come se si fosse in interni»: nello spettrogramma del letto del
  paese due colpi a tutta banda, 33–35 dB sopra il resto, a 15,3 e 22,6 s; tolti in `strumenti/ambienti.py` (`TAGLI`, −40 dB con
  rampe di 30 ms). Senza le porte la loudness del giro scendeva tanto che la normalizzazione avrebbe alzato il resto di 15 dB: ritocco
  −17 dB, e il resto del letto misura −40,5 LUFS contro i −40,7 di prima. «Ci andrebbe un abbaio di cane in lontananza» alla porta del
  paese: AC10, una presa (100 crediti), un accento nuovo per il luogo `porta`; l'analisi lo tiene così (picchi a −29 dBA, 18 dB sotto
  la voce). L'analisi ora non propone mai di alzare (correzione: prima, per un giro già sotto la metà, proponeva +11 dB). Registrati
  di nuovo i frammenti delle sei zone toccate.

## Decisioni
- **«100, 50, 30» come cursori sulla stessa misura** — perché: è la lettura letterale; si corregge dopo l'ascolto. Il rischio
  dichiarato a Simone: il 1° dicembre l'ambiente del menu, da solo, gli era sembrato forte a −30 LUFS; qui l'ambiente sta intorno a −34.
- **Gli ambienti fuori dagli effetti** — perché: memoria (un giro decodificato pesa circa 11 MB).
- **Una presa sola e nessuna scelta** — perché: lo ha chiesto Simone; i prompt seguono il censimento.
- **I limiti dell'analisi** (−42 dBA, 12 dB sotto la voce fra 1 e 4 kHz, picchi sotto −28 dBA, mai oltre la metà) — perché: Simone ha
  dato la forbice («del 50%» e «molto meno») ma non i numeri; scelti perché i giri che si sentivano troppo fossero quelli a metà. Si
  spostano se il suo orecchio dice altro.
- **I nuovi video sopra i primi** — perché: i primi avevano i livelli superati; tenerli avrebbe solo confuso.
- **«Abbassa del 30%» come 0,7 del volume** — perché: è la lettura con cui «del 50%» era diventato la metà, e Simone l'ha approvata.
- **Il resto del letto del paese al volume di prima** — perché: Simone l'aveva detto «ok» com'era; la normalizzazione l'avrebbe
  alzato di 15 dB solo per l'assenza delle porte.

## Verifiche
- Nel browser integrato, col primo letto: alla stazione `z1` suona; nel bar il filtro scende a 1100 Hz e 0,65, in piazza torna aperto;
  sotto la voce 0,6; il cursore c'è; nessun errore in console.
- La prova di registrazione di Acquaviva: 154 s, H.264 1280×720 e AAC stereo; nella coda senza voce, dentro il bar, musica e ambiente
  insieme a −31,5 LUFS (attesi circa −32,6).
- I sette frammenti (`video/ascolto-z1-acquaviva.mp4` … `ascolto-z7-guado.mp4`): 153, 86, 210, 139, 110, 158 e 129 secondi (16 minuti),
  1280×720 H.264 e AAC stereo, fra −23,1 e −21,7 LUFS integrati; il gioco è sempre nel luogo che il percorso dice (lo strumento lo
  controlla dopo ogni comando e conferma le azioni che chiedono un sì). Provini guardati per la zona 3 e la zona 7. Per arrivarci tre
  intoppi, corretti nello strumento: il menu che dopo una partita dice «Continua il viaggio» (ora ogni registrazione ha un profilo
  vuoto), il pulsante «continua ↲» della lingua, il permesso di registrare la scheda che scade in pochi secondi.
- `tsc` ed ESLint puliti; `collaudo/ambienti.py`, `effetti.py`, `doppiaggio.py`, `musica.py`, `pulsanti.py`, `testo.py`, `conferme.py`
  (95 scelte) TUTTO OK, `traduzione.py` a posto; `desktop/prove.cjs` 21 prove, `opzioni-node.mjs` 10, `posti-node.mjs` 6,
  `finale-node.mjs` 15; versioni coerenti; diario e registro in ordine; autoverifica del pacchetto superata («bus sonoro: musica, voce,
  effetti e ambiente ai volumi delle opzioni»).

## Questioni aperte
- Simone ha approvato i frammenti rifatti («per ora è tutto approvato. Quindi va integrato»): portato su `main`, non rilasciato.
- Il censimento dei rumori di oggetti e azioni, chiesto da Simone subito dopo: scritto in `pre-produzione/14-oggetti-e-azioni.md`
  (27 oggetti, 30 azioni fra vita di tutti i giorni e i tre scontri). Al questionario Simone ha preso tutte le proposte: prima il
  rumore e poi la voce; oggetti presi, posati e dati; scontri veri ma asciutti; tre prese, scelgo io.
- Il menu d'avvio non segue la regola «100, 50, 30»: va deciso se allinearlo.
