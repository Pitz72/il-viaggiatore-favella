# Prossimi passi

> **Lo stato vivo del progetto.** *Il Viaggiatore* è concluso come storia (definitiva dalla 1.12.0) e il lavoro riprende solo
> su richiesta di Simone. Ultima versione rilasciata: **1.46.1**, 18 dicembre 2026 (quattro correzioni dopo la diretta di Pixel Debh); prima la 1.46.0, 3 dicembre 2026 (i finali con la musica sotto, i respiri interi, la
> schermata della colonna sonora, i titoli di coda e le licenze aggiornati). Questo file tiene il conto di che cosa è aperto, di
> che cosa si è chiuso e di che cosa, di proposito, non si fa; **si aggiorna a ogni sessione** (vedi [`CLAUDE.md`](../CLAUDE.md)).
> (Com'era prima, fermo alla 1.7.0: nella storia di git.)

## Aperto

- **Dopo la 1.46.1** (18 dicembre 2026): **chiuso**. Simone ha ascoltato la voce tagliata del muro, in italiano e in inglese («mi sembrano
  ok»), e ha sostituito su itch.io il portatile e il `.deb`. L'installer e l'AppImage lì sono ancora quelli della 1.46.0, per scelta:
  si aggiornano da soli da GitHub (cosa scritta nel codice, mai provata su un gioco installato). Diario «I bug della diretta con Pixel
  Debh e la 1.46.1».

Ciò che resta aspetta Simone: sono tutte sue decisioni. I caricamenti sui siti non sono più da fare (vedi «Non si fa»).

> **Progetto chiuso e archiviato il 5 dicembre 2026** (Simone: concluso definitivamente, salvo bug). Resta attivo solo il repository
> su GitHub; tutto ciò che GitHub non contiene sta in `F:\Backup\Il Viaggiatore - archivio finale - 2026-12-05\` (3.688 file,
> SHA-256 uguali, più il bundle del repository e `LEGGIMI-ARCHIVIO.md`; registro, M19 e movimento del 5 dicembre). **Per riprendere**:
> clonare `Pitz72/il-viaggiatore-favella`, `pip install lark==1.3.1`, `npm ci --prefix app`, `npm ci --prefix desktop`, e ricopiare
> dall'archivio nel clone le cartelle fuori da git che servono (`doppiaggio/master/`, `effetti/master/`, `video/`). **Ancora da fare,
> lo fa Simone a mano, dopo aver chiuso Claude**: cancellare la cartella di progetto `C:\Users\Utente\Documents\GitHub\IlViaggiatore` e, dopo, correggere il
> registro da un clone temporaneo. Una copia fuori dal computer non c'è (`F:` è nello stesso PC).

> **Rilasciata la 1.46.0 il 3 dicembre 2026**, su richiesta di Simone (commit `13ac9c6`, workflow «Rilascio» run `47135626010`, tag
> `v1.46.0` con sette file, la pagina su GitHub Pages alla 1.46.0). Per Simone il progetto è da chiudere: restano il trailer da rifare
> e la distribuzione (punti 3 e 5). La 1.45.0 era del 2 dicembre.
>
> **Il programma per la prossima volta**, nell'ordine in cui se n'è parlato (i dettagli sono più sotto):
>
> 1. **I suoni d'ambiente in partita: fatti e approvati da Simone il 2 dicembre 2026** («per ora è tutto approvato»), rilasciati
>    nella 1.45.0. Diciassette giri (sette letti, dieci accenti) in `app/public/ambienti/`, il canale e il cursore «ambiente», il mix
>    «voce 100, musica 50, ambiente 30», i livelli ritoccati con l'analisi (`strumenti/ambienti-analisi.py`) e luogo per luogo
>    sull'ascolto di Simone. Il menu d'avvio resta com'era approvato (deciso il 3 dicembre 2026). Dettagli in
>    [`pre-produzione/13-ambienti.md`](../pre-produzione/13-ambienti.md).
> 1b. **I rumori degli oggetti e delle azioni: il censimento, chiesto da Simone il 2 dicembre 2026.** Gli oggetti quando si prendono o
>    si maneggiano, le azioni (spari, cazzotti, bastonate, il cane della serra…). **Censimento scritto** in
>    [`pre-produzione/14-oggetti-e-azioni.md`](../pre-produzione/14-oggetti-e-azioni.md): 27 oggetti, 30 azioni, circa 56 generazioni,
>    agganciati ai cambi di stato e non al testo. Decisioni di Simone (tutte le proposte): prima il rumore e poi la voce; oggetti presi,
>    posati e dati; scontri veri ma asciutti; tre prese, sceglie Claude. **Fatto il 2 dicembre 2026**: 56 rumori generati (168 prese, 1.320 crediti), 59 nel gioco
   (`app/public/rumori/`, `app/src/gioco/rumori.ts`), provati con partite vere e registrati in frammenti (`video/rumori-*.mp4`) per
   Simone. **Approvati** la stessa sera («per ora è tutto ok») e rilasciati nella 1.45.0. Eventuali ritocchi, dopo pareri esterni:
   `RITOCCHI` e `PRESE` in `strumenti/rumori.py`.
> 2. **La sequenza finale: approvata da Simone il 3 dicembre 2026** («i finali sono tutti ok»), con tre difetti. Corretti lo stesso
>    giorno e rilasciati nella 1.46.0: musica e ambiente restano sotto la lettura del finale (anche di una morte) e si spengono al
>    passaggio; i respiri del narratore non sono più tagliati a metà (nuovo taglio del banco, tutte le voci rifatte). La frase nel
>    cielo resta senza voce: Simone, «possiamo tranquillamente lasciar stare». Simone ha ascoltato il nuovo finale D
>    (`video/sequenza-finale-D_vuoto.mp4`): **«Sì ora è perfetto»** (3 dicembre 2026). Punto chiuso, rilasciato nella 1.46.0
>    (diario «I finali con la musica sotto e i respiri interi»).
> 2b. **La schermata della colonna sonora** (Simone, 3 dicembre 2026): fatta lo stesso giorno, rilasciata nella 1.46.0. Copertina
>    nuova con la grafica pittorica, gli otto brani da ascoltare, il testo della canzone (in inglese la traduzione), l'ottavo brano a
>    48 kHz, il README in inglese. **Approvate da Simone** copertina e schermata, con le scelte
>    della copertina (il verso della canzone, «THE RUNTIMERS» al posto dei marchi): «Vanno bene» (3 dicembre 2026). I due versi del testo
>    trascritto («di calce e persiane», «ti ha custodito») vanno bene (Simone, 3 dicembre 2026). Diario «La colonna sonora ha una schermata sua».
> 3. **Rifare il trailer nei materiali** (deciso da Simone il 3 dicembre 2026: «hai ragione, dobbiamo rifare il trailer»): i video in
>    `video/` (M03) e le otto schermate di `pagine/schermate/` sono di prima della 1.43 (`strumenti/esporta-trailer.cjs`,
>    `strumenti/schermate.cjs`). Servono alla distribuzione, prima della pagina su itch.io.
>    **Rifatti il 3 dicembre 2026**: il trailer in italiano e in inglese (`video/il-viaggiatore-intro[-en][-720p].mp4`) e le otto
>    schermate; **approvati da Simone** («si vanno bene»). Testi e copertine per YouTube in `grafica/youtube/`; **pubblicati da Simone** il
>    3 dicembre 2026: italiano https://www.youtube.com/watch?v=gP0bcxNUTSs, inglese https://www.youtube.com/watch?v=tb6fwlK9e4g. Vanno nella pagina su itch.io. Da decidere: «MARE» nella mappa inglese (una 1.46.1) e l'aggiornamento
>    delle schermate su GitHub Pages (diario «Il trailer e le schermate rifatti per la distribuzione»).
> 4. **La licenza degli effetti e delle voci ElevenLabs**: **chiusa il 3 dicembre 2026**. Simone: «io ho l'abbonamento» e «il gioco
>    non sarà mai a pagamento», quindi una licenza sola per tutti: fuori dalla licenza libera, si ridistribuiscono solo col gioco
>    (diari «I titoli di coda aggiornati e la licenza di ElevenLabs» e «Licenze uniformi, la seconda copia dei master e il rilascio 1.46.0»).
> 5. **La distribuzione: la pagina su itch.io e la scheda su IFDB** (il catalogo delle avventure testuali). Simone, 3 dicembre 2026:
>    «li facciamo prestissimo ma mi dovrai super guidare passo passo». **La pagina su itch.io è fatta e pubblicata** (3 dicembre 2026, https://pitz72.itch.io/il-viaggiatore):
>    descrizione, trailer, quattro schermate, tema, metadati e i quattro pacchetti della 1.46.0 (come è fatta: `grafica/itch/LEGGIMI.md`;
>    diario «La pagina su itch.io fatta, in bozza»). Pubblicata da Simone. A ogni nuova versione i pacchetti su itch.io vanno
>    sostituiti a mano. **Anche la scheda su IFDB è pubblicata** (3 dicembre 2026, https://ifdb.org/viewgame?id=j9rxw3th4wbsca8v; `grafica/ifdb/LEGGIMI.md`, diario «La scheda su IFDB pubblicata»): la distribuzione è fatta. README, pagina di presentazione e sito favella.eu (con una notizia in evidenza) puntano a itch.io e a IFDB (diario «Distribuzione chiusa: README, Pagine, favella.eu e il computer pulito»). Il progetto, per Simone, è da chiudere: «abbiamo fatto anche troppo».
> 6. **La seconda copia dei master: fatta il 3 dicembre 2026** su `F:\Backup\Il Viaggiatore - fuori da GitHub - 2026-12-03\`
>    (3.186 file, SHA-256 uguali; registro). `F:` è nello stesso computer: una copia fuori dal computer non c'è ancora.
>
> Non provati: il pacchetto 1.46.0 scaricato e l'aggiornamento automatico da una versione installata. Il 3 dicembre 2026 il gioco è
> stato tolto del tutto dal computer di Simone, che lo reinstalla da zero per farlo giocare a sua moglie: sarà la prima prova vera.

- **I suoni d'ambiente** — **fatti e rilasciati nella 1.45.0** (2 dicembre 2026, `pre-produzione/13-ambienti.md`); restano qui
  le note di partenza del 25 novembre, superate. (Il primo, quello del menu, è fatto il 1° dicembre 2026; Simone, 25 novembre 2026, sera: «in linea di principio ci siamo ma in una
  prossima sessione io farei anche i suoni ambientali, atmosferici. Che non devono sostituire le musiche, anzi, devono stargli
  sotto»). In partita oggi non c'è nessun suono d'ambiente (censimento, §5). Punti di partenza, tutti da decidere con lui:
  - un letto d'ambiente per zona, sotto la musica della zona (`gioco/musica.ts` sa già fare i giri senza cuciture, le dissolvenze fra
    le zone e gli interni filtrati): il vento sulla piana, il silenzio salato dell'invaso, il paese vuoto, le colline, l'acqua del guado;
    forse varianti per gli interni e per la notte;
  - sempre **sotto** la musica e sotto la voce: un livello molto più basso, e magari un canale suo nel bus sonoro (`lib/suono.ts`)
    con un cursore nelle opzioni, accanto a musica, voce ed effetti;
  - si generano con ElevenLabs Sound Effects in giro continuo (`loop`, fino a 30 s), come il ronzio del tubo; si mettono accanto agli
    effetti (`app/public/effetti/`, fuori dalla licenza libera) e si controllano con `collaudo/effetti.py`;
  - prima un piccolo censimento dei luoghi (le 7 zone, i 39 luoghi, gli interni), poi le prove su una zona, poi le altre.
- **Controllare la sequenza finale** (misurata il 3 dicembre 2026 sui video, vedi il punto 2 in testa; resta il giudizio di Simone)
  dopo il lavoro della 1.43.0 (Simone, 25 novembre 2026: Gemini Carbon l'ha rielaborata). La
  notte e la sincronia sono state toccate e mai verificate; il suo orologio prende il tempo dalla musica come il trailer prima della
  correzione del lampo. Si guarda nella versione di produzione (`vite preview`, voce `viaggiatore-produzione` di
  `.claude/launch.json`), misurando la luce dei fotogrammi.
- **Far rigiocare Michela la 1.42.0**, se capita: dove si perde, quando beve, che cosa capisce tardi. Il suo racconto vale più delle
  partite simulate; se smentisce il modello, si ritoccano i caratteri in `collaudo/verosimili.py` e si rimisura. Ogni ritocco
  futuro della difficoltà si misura con il metodo di [`bilanciamento.md`](bilanciamento.md) e deve tenere la regola
  (`python collaudo/verosimili.py --regola`).

- **La pagina del gioco su itch.io: fatta e pubblicata il 3 dicembre 2026** (punto 5 in testa); qui restano le note della pausa del
  1° novembre, superate. (Simone, 1° novembre 2026, sera: «mettimi in pausa questa sessione. Ci
  ritorniamo presto da questa domanda. La linea va troppo male»). **Deciso** (a questionario): su itch.io i quattro pacchetti da
  scaricare e, nella descrizione, il collegamento al gioco nel browser su GitHub Pages (lo zip HTML5 ha 1.839 file, itch.io ne
  accetta 1.000); nessun pagamento (il gioco è e resta gratuito, Simone, 3 dicembre 2026); pagina in italiano e inglese; resta in
  bozza e la pubblica Simone. **Pronti** in [`grafica/itch/`](../grafica/itch/LEGGIMI.md): copertina, banner, descrizione da
  incollare e la scheda con tutti i campi. **Si riprende dalla domanda rimasta senza risposta**: i pacchetti li scarica Claude in
  `C:\Users\Utente\Downloads\Il-Viaggiatore-itch` (circa 760 MB) o Simone; quali schermate (inglesi, italiane, tutte e otto); la
  frase breve (due lingue, solo inglese, solo italiano). Poi la guida passo per passo: Simone lavora nel suo browser (il browser
  integrato si ferma alla verifica contro i bot di itch.io, e il suo Chrome non ha l'estensione Claude) e manda le schermate.
  Diario: «La pagina su itch.io: decisioni e materiali (in pausa)».

- **Il doppiaggio è concluso** (Simone, 1° novembre 2026: «per questo lavoro del doppiaggio abbiamo finito»); i titoli di coda dicono ora tutte le voci, in italiano e in inglese (diario «Il controllo generale e i titoli di coda con tutte le voci»). **La voce recitata in inglese**: **il narratore, la voce di servizio (Kira) e tutti i quattordici personaggi sono fatti** (31 ottobre – 1° novembre 2026, diari «Il doppiaggio
  inglese: il narratore in sei blocchi», «La voce inglese del narratore: taglio, banco e integrazione nel gioco» e «Kira in inglese: taglio, banco
  e gioco», «I quattro personaggi di ElevenLabs in inglese: taglio, banco e gioco» e «Concetta, Iole e Onofrio in inglese»): 532 parti di Enzo
  (narrazione e scelte), il trailer, 120 parti di Kira (31 suggerimenti e 89 pezzi coi numeri delle scorte) e 193 dei quattordici personaggi,
  tagliati, controllati, nel banco (`app/public/voce/en/`, 845 parti, 28,7 MB con l'italiano) e nel gioco (modo di voce «inglese»: parla tutto). Restano:
  - (chiuso il 1° novembre 2026: Simone ha ascoltato le scelte inglesi, che il modello ha letto in fretta ma delle quali «si capisce tutto», il
    trailer, «The plain.» e «Il Viaggiatore»: vanno bene, **le scelte non si rigenerano**; e ha ascoltato Kira mentre generava: «perfetti»);
  - **ascoltare** il narratore e Kira inglesi sul gioco desktop (io non posso) e dire che cosa rifare;
  - **i quattordici personaggi in inglese**: **fatti tutti** (1° novembre 2026; diari «I quattro personaggi di ElevenLabs…», «Concetta, Iole e Onofrio…» e «Ciro, Peppe e Cosimo in inglese con
    il connettore ElevenLabs»). Quattro con le loro voci italiane di ElevenLabs, tre come esperimenti di Simone, tre generati da Claude con voci di libreria (Pierpaolo, Vittorio, Corrado Noventa,
    scelte da me, mai ascoltate da Simone) e quattro con voci disegnate da Simone (Voice Design). 193 parti, nel banco e nel gioco. Il resto va **ascoltato** nel gioco desktop (io non posso). **Decisione
    di Simone**, dopo l'abbonamento a ElevenLabs: se avanzano crediti, rifare con ElevenLabs anche le voci **italiane** di Gemini, con la stessa voce di ogni personaggio nelle due lingue (eseguita il 1° novembre 2026, sotto). **Stima del 1° novembre 2026** (un credito per carattere, con qualunque modello del connettore, Flash compreso): le **dieci voci italiane di Gemini** (personaggi) costano 9.883 crediti con i tag; il resto, se si rifacesse tutto con ElevenLabs, 91.655 (narratore italiano 38.836 + scelte 1.954 + trailer 709 + Kira 2.935 = 44.434; Enzo inglese 41.154 + scelte 2.251 + trailer 708 + Kira inglese 3.108 = 47.221): in tutto circa **101.500 crediti**, circa 117.000 con le riprese. **Fatto il 1° novembre 2026 per tutti i personaggi**: nove rifatti con la voce dell'inglese (9.112 crediti; Simone aveva 17.877 crediti a metà giornata) e Concetta, prima con Tosca e poi con una voce disegnata apposta, «America Marchetti», la stessa in italiano e in inglese (1.889 crediti). La voce del narratore e quella di Kira restano di Gemini, già la stessa in italiano e in inglese;
  - (chiuso il 3 dicembre 2026) **la licenza delle voci ElevenLabs**: una sola per tutte, fuori dalla licenza libera e solo col gioco, che resta gratuito
    (punto 4 in testa);
  - **gli altri 39 «Generated Audio» in `Downloads`** (maggio – 30 ottobre, non nei master): che cosa sono, se vanno nel backup su F:;
  - confermare le scelte mie (Kira britannica neutra; le voci di Ciro (Pierpaolo), Peppe (Vittorio) e Cosimo (Corrado Noventa), scelte da me e mai ascoltate da Simone; il tag `Italian accent` (`strong` per Concetta e Onofrio), che non è stato confrontato con altri; la voce che segue il testo nella
    prima finestra; il tetto del peso a 40 MB) (il rilascio è fatto: **1.41.0**, 1° novembre 2026, su ordine di Simone).
- **Le skill e la filigrana di Claude: da analizzare in futuro** (Simone, 31 ottobre 2026). La ricerca di skill su GitHub e
  la questione della filigrana nel testo si riprendono più avanti; i fatti verificati e la decisione sono nel diario del
  31 ottobre («La verifica dell'inglese…») e nella memoria. Nessuna skill trovata è stata installata.
- **favella.eu ed Ecosystem dicono ancora «solo da scaricare»** (dalla 1.40.0), mentre dal 1° novembre 2026 il gioco si gioca di
  nuovo nel browser dalla pagina su GitHub Pages: potrebbero rimandare lì. Sono altri repository: si toccano solo se Simone lo chiede.
- **Rami remoti vecchi**: `claude/amazing-mccarthy-8bigiy`, `claude/blissful-wright-qjgutj`, `claude/vigilant-feynman-d7d9kq`
  di questo repository sono già tutti contenuti in `main` (0 commit in avanti, verificato il 31 ottobre): si possono cancellare,
  ma solo su ordine di Simone.
- **Una routine di backup per ciò che sta fuori da git**, proposta e non attuata. Oggi hanno **una sola copia**: i master del
  doppiaggio e i video (su `F:`, nello stesso computer), gli originali di Flow, la memoria vecchia e il suo transcript (sul
  disco `C:`). Una seconda copia fuori dal computer (OneDrive e Proton Drive sono già sul PC) la decide Simone.

## Chiuso

- **Il rilascio 1.44.0** (1° dicembre 2026, diari «I passi della Secca rifatti», «Il menu d'avvio non è più muto» e «Il rilascio 1.44.0 e
  la pausa»). Simone ha ascoltato e guardato nel gioco desktop tutto ciò che era fermo dal 25 novembre e lo ha approvato: le **cinque
  rifiniture del trailer** (niente lampo all'attacco, la lettera scritta, la mappa ferma, il menu che arriva in silenzio, la firma
  «un gioco in FAVELLA1 di Simone Pizzi» e «a FAVELLA1 game by Simone Pizzi»), i **27 rumori ElevenLabs** di loghi, trailer e mappa (le
  prese le aveva scelte Claude), i **passi della Secca** rifatti (le prese T05b sembravano «zoccoli di cavallo su sampietrino»; tre
  prese nuove T05e, 60 crediti) e il **menu d'avvio con l'ambiente e la musica** (l'alba sulla provinciale, A01_3, 10 dB sotto la prima
  prova su sua richiesta, e dopo 20 s «Dove finiscono i binari»; 300 crediti). Rilasciati su suo ordine («Rilascia la nuova versione»):
  commit `6483fb8`, workflow «Rilascio» run `46676370397`, tag `v1.44.0`.
- **Il trailer rimesso in piedi e le immagini promozionali — rilasciati come 1.43.1** (25 novembre 2026, diari «Il trailer rimesso in
  piedi: il buio a 69 secondi, l'omino che pattinava, la carta vera del gioco» e «Il rilascio 1.43.1»; commit `6581bb2`, `8bcf75e`,
  `1917ace`; run `45651615117`; tag `v1.43.1` con sette file; la pagina su GitHub Pages alla 1.43.1). Nella 1.43.0 il trailer si
  fermava sul nero a 69,65 secondi, con musica e voce (un cerchio di raggio negativo); il Viandante saliva in diagonale e pattinava;
  la mappa era una pergamena inventata col viaggio verso est. Ora: il disegno non fallisce e l'orologio regge un fotogramma guasto;
  l'uomo è dipinto come le tavole, avanza della lunghezza dei suoi passi e sta dove dice la macchina da presa di ogni tavola
  (`trailer/figura.ts`, `trailer/prospettiva.ts`); la mappa è la «Carta fisica della provincia» di partita (`trailer/carta.json`,
  `strumenti/carta-trailer.py`, `collaudo/mappa.py`); l'autoverifica del pacchetto disegna il trailer a 1/120 di secondo. Le immagini
  promozionali nella veste pittorica sono su `main` (`grafica/branding/`, `grafica/banner.jpg`, `grafica/itch/`).
- **Revisione totale, rimedi alle 21 criticità e nuova veste pittorica — rilasciata come 1.43.0** (25 novembre 2026, diari «Revisione totale, rimedi del codice e nuova veste pittorica» e «Il rilascio 1.43.0 e le nuove immagini promozionali», commit `ab65891`, run `45579422485`, tag `v1.43.0` con sette file e sito su GitHub Pages aggiornato alla 1.43.0): risolti i 21 bug di codice e accessibilità (finali `terminata` distinti dalle morti, salvataggio automatico alla chiusura finestra, domande del motore mostrate al ricaricamento, attesa scrittura trofei, sincronia audio-video di trailer e titoli di coda, trappola del fuoco nei riquadri modali e nel taccuino, sosta reale del disegno panoramico in pausa o a movimento ridotto) più quattro casi limite nei `.fav` a zero doppiaggio (veglia al guado, sblocco del valico, avvisi su oggetti assenti); rinnovati con 26 tavole WebP a gouache e china (`app/public/immagini/scene/`) il trailer, la Carta Fisica, i cinque medaglioni, le dieci tessere d'osso, i panorami delle zone e degli interni, il cammeo del Viandante e l'interfaccia editoriale di partita; rifatta anche l'intera serie delle immagini promozionali (`grafica/branding/`, `banner.jpg`, `grafica/itch/`), su `main` dal 25 novembre 2026 su ordine di Simone; volendo, restano da rifotografare le otto schermate di `pagine/schermate/` con `strumenti/schermate.cjs`.
- **Il bilanciamento con il metodo del Relitto** (7 novembre 2026, diario «Il metodo del Relitto per il bilanciamento»,
  [`bilanciamento.md`](bilanciamento.md)): le partite da principiante verosimili (`collaudo/cammino.py`, `collaudo/verosimili.py`, tre
  percorsi scritti a mano, sei caratteri, due livelli di smarrimento, le varianti su una copia dei `.fav`, il controllo rapido in CI);
  il rapporto sul gioco di oggi (Michela non arrivava mai al lago: il margine, il lavoro da Nunzio, la morte sul colpo); le decisioni
  di Simone a questionario e la regola («Michela al lago 2 su 5»), applicate nella 1.42.0 e verificate: la regola regge.
  **Rilasciati con la 1.42.0** (7 novembre 2026, diario «Il rilascio 1.42.0»: run 42418778595, release con sette file, la
  pagina su GitHub Pages rifatta alla 1.42.0).
- **La pagina del gioco su GitHub Pages** (1° novembre 2026, diario «La pagina del gioco su GitHub Pages»): la presentazione alla
  radice, in italiano e in inglese, con i download dell'ultima release, il gioco nel browser in `gioca/` all'ultima versione, le
  schermate, i numeri, i crediti; si rifà da sola a ogni rilascio. Simone: «Il gioco doveva essere finito, per questo quella
  decisione» (il gioco solo da scaricare della 1.40.0): ora la versione nel browser torna, e sempre aggiornata.
- **La revisione totale del codice e i suoi rimedi** (1° novembre 2026, diari «La revisione totale del codice» e «I rimedi della
  revisione del codice»): la domanda del motore che risorgeva dopo salva e carica (e con un «s» faceva ricominciare la partita),
  RICOMINCIA che ora è un viaggio nuovo anche per la sequenza salvata, il trofeo che si poteva perdere, Electron, Vite e gli
  strumenti di costruzione aggiornati, un solo collaudo per CI e rilascio con i permessi stretti, ESLint per i hook React, le
  rifiniture del taccuino e del desktop. **Rilasciati con la 1.41.1** (1° novembre 2026, diario «Il rilascio 1.41.1»: run
  41318350704, release con sette file, il primo col nuovo `rilascio.yml`).
- **La verifica dell'inglese** (31 ottobre 2026, [`verifica-inglese.md`](verifica-inglese.md)): letti tutti i 494 testi inglesi
  contro calchi dall'italiano e schemi da LLM; corrette 52 voci nei cataloghi (rilasciate nella 1.40.1, workflow
  «Rilascio» riuscito). Il titolo «Il Viaggiatore» non si traduce, e la regola ora sta in `CLAUDE.md` e nel `LEGGIMI` della
  traduzione.
- **La ricerca su GitHub delle skill** per narrativa, linguaggio e schemi da LLM (31 ottobre 2026, richiesta di Simone).
  Trovate, lette solo le schede e non i `SKILL.md`: `blader/humanizer` e `hardikpandya/stop-slop` (le due che Simone ha già
  installate), `haowjy/creative-writing-skills` (Apache-2.0, molto completa, ma con un setup pesante e un agente che può
  usare un altro fornitore di modelli), `Calliope-Editor/writing-skills` (MIT, 13 skill di sola diagnosi), e due altre
  skill di schemi da LLM non aperte (`jalaalrd/anti-ai-slop-writing`, `skyzer/deslop-the-copy`). Per la qualità di una
  traduzione e per la prosa italiana non c'è niente di meglio di `verifica-traduzione` e `prosa-italiana`. **Non cercati né
  installati strumenti per togliere la filigrana di Claude**: vedi il diario del 31 ottobre. **Nessuna skill è stata
  installata**: Simone ha detto di no (31 ottobre 2026); di `Calliope-Editor/writing-skills` sono stati letti soltanto i
  metadati del repository.
- **La skill `verifica-traduzione`** (31 ottobre 2026, M13 del registro): verifica le traduzioni cercando calchi dall'italiano,
  falsi amici e schemi da LLM, valida per qualsiasi coppia italiano→inglese. Sta in `~\.claude\skills\` (la usa Claude, quindi
  anche in *Il Relitto Silente*) e in `strumenti/skill/verifica-traduzione/` (la copia su GitHub): le due cartelle restano uguali.
- **Il progetto di ramificazione** (`pre-produzione/06-ramificazione.md`, §8): la mappa delle
  ramificazioni, le conseguenze a distanza (da 2 a 13), le varianti di testo per stato, le
  chiusure che raccolgono il viaggio e «chi hai incontrato» (1.12.0).
- **L'interfaccia:** i messaggi del motore e i pulsanti «inventario» e «stato» (1.8.0); «usa X su
  Y» che si compone invece di offrire la coppia giusta (1.9.0).
- **Il motore:** `motore/` è la 1.5.0 di FAVELLA 1 (dalla 1.14.0; prima la 1.4.4): il motore è fermo.
  Se mai servisse cambiarlo, si cambia nel repository di FAVELLA 1 (con i suoi test) e si ricopia.
- **La storia:** Imma sulla discesa (1.7.0); le dichiarazioni doppie di `z2-piana.fav` ridotte a
  una con i sinonimi (1.10.0).
- **I due MP4 in `video/`** (non versionati) rigirati con la grafica nuova, fotogramma per
  fotogramma dal trailer vero (`strumenti/esporta-trailer.cjs`, 7 ottobre 2026).
- **Il tasto «esci»** nella barra di gioco e nella schermata finale, oltre che nel menu (1.13.0).
- **I loghi d'apertura** animati e sonori, di Runtime Multimedia e di FAVELLA 1, e il nome dell'autore
  nel menu d'avvio (1.14.0).
- **Le rifiniture dell'analisi del 20 ottobre 2026** (1.15.0): il diario è una regione viva per i lettori di schermo; Esc chiude «Come si gioca» e i dialoghi
  portano il fuoco dentro e lo restituiscono; un confine d'errore al posto dello schermo nero; contrasto
  e dimensioni del testo piccolo; il caricamento dei salvataggi diffida del diario guasto; il desktop
  controlla l'origine e il percorso nel modo giusto, mette in fila le scritture dei salvataggi e rilegge
  la copia di riserva; nella storia «bere due sorsi» e «mangiare una porzione» (e simili) valgono come
  le forme all'imperativo, e Saverio, a fiducia alta, non chiede più «un motivo per fidarmi».
- **I dodici residui e l'analisi di chiusura del 20 ottobre 2026** (1.16.0 – 1.16.1): il panorama d'interni,
  i contrasti a 4,5:1, il taccuino, i canali IPC, le fuse di Electron, Pyodide 0.27.8, il finale scritto una volta sola.
- **L'estetica della cinematica d'apertura** (piano `pre-produzione/07-intro-estetica-e-dettagli.md`, eseguito
  dalla 1.16.2 alla 1.18.2 e rilasciato come **v1.18.2**, 20 ottobre 2026): le rifiniture, la luce e la pellicola,
  il suono, la materia (sale, crepe, scrittura, biglietto a mano con Covered By Your Grace), la nitidezza a 4K, le
  ultime rifiniture ai tempi e alla schermata d'avvio. Il comportamento non è cambiato (solo Esc).
- **Il doppiaggio totale con sintesi vocale** (piano `pre-produzione/08-doppiaggio-tts.md`, 1.19.0 – 1.23.0): ogni testo del
  gioco, il trailer compreso, ha la sua voce (circa un'ora di parlato), a scelta fra voce recitata e lettore di schermo. Le voci
  di Imma, Rosaria, Tore e Vito (ElevenLabs, piano gratuito) sono escluse dalla licenza libera, per decisione di Simone.
  Rilasciato come v1.23.0.
- **Il gioco confezionato come un prodotto** (piano `pre-produzione/09-opzioni-menu-pausa.md`, 1.24.0 – 1.30.1): opzioni e
  volumi veri, menu d'avvio in colonna e pausa, taccuino dei salvataggi, schermo, finestra e qualità della grafica, alta
  accessibilità, i modi dei comandi, trenta trofei, le verifiche finali.
- **La musica e la chiusura** (1.31.0 – 1.34.0): un brano per zona e l'album da scaricare (menu Extra), la sequenza finale
  coi titoli di coda e la canzone, le immagini promozionali.
- **La plancia e la mappa** (1.35.0 – 1.38.0): la plancia dei pulsanti, i due soli modi dei comandi (pulsanti e avventura
  testuale), la mappa come carta fisica che si riempie camminando.
- **I volti e le tavole** (1.38.0 – 1.39.0): i ritratti dei personaggi, le tavole degli otto oggetti della memoria, il
  viandante accanto alle risposte.
- **L'inglese** (1.40.0): il gioco intero in inglese (494 testi e 85 nomi in `app/src/lingue/en/`, controllati da
  `collaudo/traduzione.py`), la prima finestra della lingua, il trofeo «Parola per parola»; e il gioco solo da scaricare.
- **Il ripristino in locale** (31 ottobre 2026, diario «Il ripristino in locale»): il progetto è di nuovo in
  `C:\Users\Utente\Documents\GitHub\IlViaggiatore`, uguale a `main`, collaudi e autoverifica del desktop verdi. Dal backup del 22
  ottobre sono tornati `doppiaggio/master/`, `video/`, `.claude/launch.json` e i due appunti di passaggio (SHA-256 verificati);
  gli originali di Flow e Lyria stanno in `Documents\SVILUPPO\VIDEOGIOCHI\IlViaggiatore-originali\` (dove sta ogni cosa e che
  copie ha: `sviluppo/REGISTRO.md`, nuovo, regola assoluta in `CLAUDE.md`). Il ramo
  `main` «di troppo» di Ecosystem-Runtime non c'è più: il 31 ottobre il remoto aveva solo `master` e un ramo `claude/…`.
- **favella.eu ed Ecosystem sono già aggiornati** (guardati online dal browser il 31 ottobre 2026; la voce «Aperto» che li dava
  da caricare era superata). favella.eu: la Galleria mostra «Windows e Linux · 1.40.0 · italiano e inglese», senza «Gioca nel
  browser», e le novità hanno «Il Viaggiatore 1.40: anche in inglese, e solo da scaricare». Ecosystem: la scheda è alla 1.40.0 col
  capitolo «In inglese · in lavorazione», «Il gioco da scaricare», i quattro download alla v1.40.0 e la notizia del 31 ottobre; i
  tre file tolti (`v123-crediti`, `v123-titolo`, `v123-voce`) rispondono 404 e quello che resta risponde 200. Non si è trovato in
  pagina il numero di versione dei due siti (2.14.0 e 0.32.0).

## Non si fa

- **La rilettura della traduzione inglese da parte di un madrelingua**: non è una priorità (Simone, 31 ottobre 2026); la
  farà lui, se potrà. Non va riproposta fra i passi aperti.
- **I caricamenti sui siti** (favella.eu, Ecosystem, l'articolo su simonepizzi.runtimeradio.it): non sono più da fare. favella.eu
  ed Ecosystem erano già aggiornati (guardati online il 31 ottobre 2026); l'articolo su simonepizzi.runtimeradio.it lo cura
  Simone, che sa dove sta e come si aggiorna. Decisione di Simone, 31 ottobre 2026.
- **Un'eco di Imma alla soglia.** Vive in paese: un'eco ad Acquamorta sarebbe forzata
  (decisione 11 di `06-ramificazione.md`).
- **Il suolo della terra e la mappa a 2× (4K).** Il suolo «cotto» ha una riga di tessera per ogni riga dello schermo
  (a 2× il costo per fotogramma salirebbe proprio dove la scena è già più pesante) e la carta della mappa a 2× sarebbe
  una tela da 66 MB: restano a 1× (diario «Il trailer, fase 5»). La scelta della tela più grande su uno schermo 4K è provata
  solo fuori schermo: non c'è uno schermo 4K vero su questo computer.
- **Il trailer su un computer davvero modesto.** Senza scheda grafica un fotogramma a 2560×1440
  costa 30–115 ms; la risoluzione adattiva lo compensa, ma non è stato provato su una macchina
  lenta. Preparare le tele in un Worker con `OffscreenCanvas` libererebbe il thread principale
  durante i loghi: idea non fatta.
- **Il tratto statale–mercato** resta silenzioso per chi non incontra Imma.
- **Nuove zone, nuovi personaggi, nuovi finali:** fuori dal perimetro di un gioco concluso.

## Se qualcuno riprende il lavoro

Si parte da `CLAUDE.md`, da `README.md`, da `sviluppo/VERSIONI.md` (le regole dei numeri), da
`collaudo/LEGGIMI.md` (i diciassette collaudi: ogni modifica ai `.fav` li deve lasciare verdi) e da
`pre-produzione/06-ramificazione.md` (il perché di ogni filo). Ogni modifica ai `.fav` cambia
l'impronta dei salvataggi: è una versione minor, o major se si ristruttura una zona.
