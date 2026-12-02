---
data: 2026-12-02
ora: "19:47"
titolo: "I rumori di oggetti e azioni"
tipo: sessione
versione: 1.44.0
---

# I rumori di oggetti e azioni

## In breve
Generati con ElevenLabs i 56 rumori del censimento, tre prese ciascuno, scelte con l'analisi, e messi in partita: 59 rumori di
oggetti presi, posati e dati, di acqua e cibo, del cane della serra, di Vito e di Cosimo, agganciati ai cambi di stato; registrati
i frammenti di partita per l'ascolto di Simone.

## Contesto
Approvati gli ambienti, Simone ha chiesto «i rumori dei singoli oggetti, quando vengono presi o maneggiati. Suoni anche delle azioni,
ad esempio se ci sono spari, cazzotti, bastonate, il cane della location delle provviste». Il censimento
([`pre-produzione/14-oggetti-e-azioni.md`](../../pre-produzione/14-oggetti-e-azioni.md)) e le sue risposte al questionario (tutte le
proposte: prima il rumore e poi la voce; oggetti presi, posati e dati; scontri veri ma asciutti; tre prese, sceglie Claude e poi
frammenti da ascoltare) stanno nella voce [Il censimento degli ambienti](2026-12-02-il-censimento-degli-ambienti.md).

## Lavoro fatto
- **Le generazioni**: 56 nodi nel flusso «Il Viaggiatore — effetti sonori» (`sOtfNDpviUp3irKuSxHr`), modello
  `eleven_text_to_sound_v3`, `prompt_influence` 0,5, senza giro; tre prese ciascuno, 168 MP3 in `effetti/master/` (9,4 MB, fuori da
  git), **1.320 crediti** (la stima era circa 1.100 con durate più lunghe di quelle chieste poi). Le ha lanciate e scaricate un
  sottoagente; due prese (AZ18, AZ23) avevano preso un errore 429 e sono state rilanciate una per una, senza pagarle due volte. Tre
  rumori non si sono generati: il registro, la lettera e il biglietto ci sono già fra gli effetti del trailer (`libro-1`, `busta-1`,
  `biglietto-1`).
- **La scelta delle prese**: `strumenti/rumori-analisi.py` (nuovo) misura pulizia, durata della parte che si sente, attacco, numero di
  colpi e tosatura, e disegna gli spettrogrammi. Prese le proposte dell'analisi tranne due, a mano: la chiave inglese su Vito
  (AZ21_2, senza la lunga risonanza di un ferro battuto: è un colpo su una spalla) e il clic della pistola scarica (AZ28_1, uno solo).
- **I file**: `strumenti/rumori.py` (nuovo) toglie il silenzio, porta il picco a −1,5 dBFS, scrive Opus mono a 64 kbit/s e dà a ogni
  rumore il suo `livello` dal picco di loudness momentanea (EBU R128, 400 ms), perché cada sotto quello della voce (le battute del
  doppiaggio hanno il picco momentaneo intorno a −20 LUFS): oggetti −30, azioni −28, colpi −25, sparo −21. `app/public/rumori/`: 59
  Opus e `indice.json`, 0,83 MB.
- **In partita**: `app/src/gioco/rumori.ts` (nuovo) confronta lo stato del mondo prima e dopo ogni turno (inventario, contatori di
  acqua, cibo e vita, stati del cane, di Vito, di Cosimo, il luogo, il dialogo) e sceglie al più due rumori: mai dal testo, quindi
  uguali in italiano e in inglese, e il motore e i `.fav` non si toccano. Un oggetto dato a un banco suona prima dell'acqua che se ne
  riceve. `ViaggiatorePlayer.tsx` fa partire la voce dopo il rumore (al più un secondo; 2,2 per lo sparo e i due crolli), e annulla
  l'attesa se il giocatore scrive o preme Esc. Canale «effetti» del bus sonoro.
- **Dopo lo sparo**, al guado, l'ambiente segue il testo («Il colpo parte e copre il rumore del greto. Poi solo il vento»): il greto
  tace in 0,6 secondi e resta il letto del vento delle colline (`ambiente.ts`, `vai(…, dopoLoSparo)`).
- **Le prove**: `collaudo/rumori-scene.py` (nuovo) gioca dal ponte dell'app sette scene (il finale A, il cane ucciso e la veglia, lo
  sparo, Vito con la chiave inglese, a mani nude, il bluff, il cane a pugni); `app/scripts/rumori-node.mjs` (nuovo) passa ogni turno a
  `rumoriDelTurno` e controlla i rumori attesi, e che camminare, guardare e parlare non suonino. `collaudo/rumori.py` (nuovo) controlla
  indice, licenza, file, livelli, che ogni rumore del codice sia nell'indice e ogni oggetto prendibile dei `.fav` abbia il suo. Tutti e
  due nella CI.
- **I frammenti d'ascolto**: `strumenti/percorso-ascolto.py --rumori <scena>` (oggetti, veglia, sparo, vito, bluff) gioca la scena dal
  ponte, con lo stesso caso del gioco, e ne sceglie i tratti; `strumenti/registra-partita.cjs` ora legge i frammenti dal file della
  scena. Video in `video/rumori-*.mp4`, mandati a Simone.
- Documenti: `effetti/LEGGIMI.md` (prompt e prese), `LICENSE-CONTENUTI.md`, `collaudo/LEGGIMI.md`, `strumenti/LEGGIMI.md`,
  `CHANGELOG.md`, il censimento, `sviluppo/PROSSIMI-PASSI.md`, il registro.

## Decisioni
- **I livelli dal picco momentaneo, per famiglia** — perché: un rumore breve non ha una loudness integrata che dica qualcosa, e la
  regola di Simone vuole la voce sopra tutto; gli oggetti stanno 10 dB sotto la voce, lo sparo quasi alla voce.
- **Il rumore aspetta al più un secondo la voce** — perché: «prima il rumore, poi la voce» senza far aspettare il giocatore; lo sparo
  e i crolli, che sono il centro della scena, hanno più tempo.
- **Posare un oggetto suona più piano (0,6)** — perché: è lo stesso gesto, meno importante del prendere.
- **Le due prese scelte a mano** — scelte fuori dall'analisi, dichiarate qui e nello strumento.
- **Il vento al posto del greto dopo lo sparo** — scelta fuori dal censimento, dichiarata a Simone: lo dice il testo detto, che non
  cambia.

## Verifiche
- `app/scripts/rumori-node.mjs`: 6 prove superate (oggetti presi, posati e dati; acqua e cibo; il cane; Vito; Cosimo; il silenzio).
- `collaudo/rumori.py` TUTTO OK (59 rumori, picchi fra −3 e −0,5 dBFS, 0,83 MB).
- **I quindici frammenti** (`video/rumori-vito-casello`, `-bluff-casello`, `-sparo-guado`, `-veglia-{serra,relitto,vicolo,guado}`,
  `-oggetti-{casa,pozzo,serra,pompa,mercato,pianoro,sorgente,guado}.mp4`): 9 minuti e 50 secondi in tutto, da 14 a 102 secondi,
  1280×720 H.264 e AAC; il gioco sempre nel luogo che la scena dice. **I rumori ci sono davvero**: cercati nel suono dei video per
  correlazione con i file Opus, quelli attesi stanno fra 0,18 e 0,95 (la mappa 0,87, il coltello sul cane 0,95, lo sparo 0,47),
  quelli che non devono esserci fra 0,07 e 0,13; per i pochi rimasti bassi (il cane che scappa, il fucile aperto) conta la coppia: il
  secondo rumore cade esattamente dopo la durata del primo più 80 ms (il fucile aperto a 54,95 s, il sorso a 58,99), come vuole
  `rumori.ts`.
- L'autoverifica del pacchetto ora controlla anche i rumori (`app/src/autoverifica.ts`): «ok rumori: 59 su 59 decodificati»,
  AUTOVERIFICA SUPERATA.
- `tsc` ed ESLint puliti; `conferme.py` (95 scelte), `testo.py`, `pulsanti.py`, `mappa.py`, `trofei.py`, `musica.py`,
  `doppiaggio.py`, `effetti.py`, `ambienti.py`, `rumori.py`, `traduzione.py` TUTTO OK; `desktop/prove.cjs`, `prova-data.mjs`,
  `opzioni-node.mjs`, `posti-node.mjs`, `trofei-prove.mjs`, `finale-node.mjs`, `rumori-node.mjs` superate; versioni, diario e
  registro in ordine. I collaudi della storia non si sono rilanciati: nessun `.fav` è cambiato.

## Questioni aperte
- Simone ha ascoltato i frammenti e approvato: «Per il livello produttivo di questo gioco io credo che abbiamo fatto un capolavoro.
  Poi magari faremo aggiustamenti sentendo pareri esterni ma per ora è tutto ok». Ha chiesto il rilascio: la 1.45.0 (voce
  [Il rilascio 1.45.0](2026-12-02-il-rilascio-1-45-0.md)). Eventuali ritocchi dopo pareri esterni: `RITOCCHI` e `PRESE` in
  `strumenti/rumori.py`.
