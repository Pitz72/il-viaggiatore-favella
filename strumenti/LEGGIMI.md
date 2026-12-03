# Strumenti

| File | Cosa fa |
|---|---|
| `versione.mjs` | le versioni del gioco (regole in `sviluppo/VERSIONI.md`): `mostra`, `verifica`, `prepara`, `note` |
| `diario.mjs` | il diario di sviluppo: `nuovo "Titolo"`, `indice`, `verifica`; e `registro [file]`, che controlla `sviluppo/REGISTRO.md` (la CI lo esegue) |
| `mappa-narrativa.py` | la memoria della storia ricavata dai `.fav` → `sviluppo/mappa-narrativa.md` |
| `doppiaggio.py` | i testi da doppiare, ricavati dai `.fav`: `stato` (parti, parole e minuti per voce), `blocchi [--voce servizio]` (scrive `doppiaggio/blocchi/` e `doppiaggio/manifest.json`: un blocco per voce su tutto il gioco), `da-fare` (ciò che manca, pronto da generare); vedi `doppiaggio/LEGGIMI.md` |
| `doppiaggio-inglese.py` | **il narratore inglese**: dai cataloghi inglesi ai blocchi di Enzo (`doppiaggio/en/`): ogni testo si spezza come l'italiano e la classe di ogni parte (narratore, servizio, personaggio) si eredita dall'italiano; `stato` verifica senza scrivere, `blocchi` scrive blocchi, manifest e controllo (anche Kira e, per Imma, Rosaria, Tore e Vito, i blocchi per Eleven v4 con `[accento][tono]` davanti a ogni battuta; `--accento "…"` cambia il tag d'accento, `nessuno` lo toglie), `prove` riscrive solo le prove di accento (`doppiaggio/en/prove/accento-*.txt`); `personaggio --voce Concetta --accento "…"` scrive il blocco inglese di un personaggio non ancora fra i quattro, per un esperimento (`doppiaggio/en/prove/<nome>.txt`, fuori dal manifest; l'età e lo stato che mette nei tag stanno in `doppiaggio/en/stati.json`); vedi `doppiaggio/en/LEGGIMI.md` e `eleven-v4.md` |
| `doppiaggio-riconosci.py` | dice a quale blocco corrisponde ogni WAV scaricato da AI Studio o da ElevenLabs; `--lingua en` per i blocchi inglesi (il trailer, un WAV per tono, tono per tono; anche Kira e i quattro personaggi di ElevenLabs) |
| `doppiaggio-taglia.py` | taglia il WAV di un blocco nelle sue parti (faster-whisper, allineamento, silenzi) e le controlla una per una: `python strumenti/doppiaggio-taglia.py narratore-a 104.wav --controlla`; `en-narratore-a`, `en-scelte`, `en-trailer`, `en-kira-suggerimenti`, `en-kira-numeri-a`, `en-imma`, `en-rosaria`, `en-tore`, `en-vito`, `en-concetta`, `en-iole`, `en-onofrio`, `en-ciro`, `en-peppe`, `en-cosimo`, `en-nunzio`, `en-saverio`, `en-rocco`, `en-pasquale` sono i blocchi inglesi (riconoscimento in inglese; se il modello ha letto «long pause» ad alta voce, il taglio lo lascia fuori) |
| `doppiaggio-banco.py` | **il banco della voce**: dalle parti tagliate ai file del gioco (`app/public/voce/<id>.opus` e `indice.json`): silenzi ai bordi tolti, ogni blocco a −23 LUFS, Opus mono 32 kbit/s, deterministico; le voci escluse dalla licenza libera (ElevenLabs, piano gratuito) in `voce/elevenlabs/`, con la loro licenza nell'indice; `--misura` per la sola loudness; `--lingua en` per il narratore, Kira e i quattro personaggi inglesi (`app/public/voce/en/`, i personaggi in `app/public/voce/en/elevenlabs/`; resoconto in `doppiaggio/en/banco.json`) |
| `effetti.py` | **gli effetti sonori**: dalle prese ElevenLabs scelte in `effetti/master/` (fuori da git) ai file del gioco (`app/public/effetti/<effetto>-<n>.opus` e `indice.json`): silenzi ai bordi tolti, colpi singoli ritagliati dalle sequenze (passi, tasti, ticchettii) e portati alla stessa energia, picco a −1,5 dBFS, Opus mono 64 kbit/s; conserva i livelli e scrive la licenza nell'indice; `--prova <cartella>` lascia lì i WAV d'ascolto (vedi `effetti/LEGGIMI.md`) |
| `ambienti.py` | **gli ambienti della partita**: dalle prese ElevenLabs in `effetti/master/` ai giri di `app/public/ambienti/` (stereo, interi, picco a −1,5 dBFS, Opus 96 kbit/s) e all'indice, col `livello` che porta ciascuno a −23 LUFS come voce e musica (mai oltre +6 dB); quali prese, nella tabella `PRESE` (vedi `pre-produzione/13-ambienti.md`); sopra la misura, i `RITOCCHI` decisi con l'analisi |
| `ambienti-analisi.py` | **l'analisi dei giri come suonano nel gioco**: LUFS, dBA, acuti, picchi, distanza dalla voce fra 1 e 4 kHz, quanto sporgono dalla musica della zona; propone il ritocco che tiene ognuno sotto −42 dBA, 12 dB sotto la voce e coi picchi sotto −28 dBA (mai oltre −6 dB). Rifatto l'indice deve proporre 0 per tutti. Servono numpy e scipy |
| `rumori.py` | **i rumori di oggetti e azioni**: dalle prese scelte in `effetti/master/` (tabella `PRESE`) ai file di `app/public/rumori/` (mono, rifilati, picco a −1,5 dBFS, Opus 64 kbit/s) e all'indice, col `livello` che mette il picco momentaneo di ogni rumore dove deve stare rispetto alla voce (oggetti −30, azioni −28, colpi −25, sparo −21 LUFS; la voce sta intorno a −20). Vedi `pre-produzione/14-oggetti-e-azioni.md` |
| `rumori-analisi.py` | **la scelta delle prese dei rumori**: per ogni codice misura le tre prese (pulizia, durata della parte che si sente, attacco, colpi, tosatura) e propone la migliore; con `--spettri` ne disegna gli spettrogrammi |
| `doppiaggio-trailer.py` | **la voce del trailer**: mette le frasi di Enzo nelle loro finestre (pause interne accorciate, al massimo +10% di velocità, «tuo FRATELLO.» a 64,0 s e il titolo a 82,3) e scrive una traccia sola, `app/public/voce/trailer.opus` con `trailer.json`; `--prova` per la sola scaletta; `--lingua en` per il trailer inglese (`app/public/voce/en/trailer.opus`) |
| `colonna-sonora.py` | **la colonna sonora**: `album <cartella>` rinomina ed etichetta i sette brani di Lyria (titolo, numero, album «Il Viaggiatore Official Soundtrack», The Runtimers, la copertina `grafica/copertina-album.jpg`) in `app/public/colonna-sonora/`, con `album.json` e `LEGGIMI.txt`; `anelli [--prova]` sceglie in ogni brano il tratto da ripetere (somiglianza di timbro e volume prima dei due punti, attacchi allineati, onde allineate), incide la sfumatura di 4 s prima della fine del giro, porta il volume a −23 LUFS e scrive `app/public/musica/z1…z7.opus` con `indice.json` |
| `esporta-trailer.cjs` | esporta il trailer in `video/*.mp4` (1080p e 720p) dal trailer vero, con Electron e ffmpeg, col suono vero (musica, rumori e voce, da `trailer-mix.cjs`; `--senza-voce` per toglierla): `desktop/node_modules/.bin/electron strumenti/esporta-trailer.cjs` (server di sviluppo su 5200) |
| `trailer-mix.cjs` | il suono del trailer reso offline come nell'app (intro.mp3, i rumori, la voce con la musica che le scende sotto): lo usano `esporta-trailer.cjs` e `trailer-rumori.cjs` |
| `esporta-loghi.cjs` | esporta i due loghi d'apertura in video 4K a 60 fps col loro suono (la stessa partitura del gioco, resa offline): `desktop/node_modules/.bin/electron strumenti/esporta-loghi.cjs [cartella]` (server di sviluppo su 5200; `--prova` per mezzo secondo) |
| `trailer-cattura.cjs` | **il banco del trailer, 1/3**: cattura PNG del trailer a istanti scelti (l'insieme canonico di 40 a 1080p, i 7 ★ a 4K) in un Electron fuori schermo e **deterministico** (due catture dello stesso istante sono uguali al bit): `desktop/node_modules/.bin/electron strumenti/trailer-cattura.cjs --uscita collaudo/esiti/prima` (server di sviluppo su 5200; `--densita 2` per 4K, `--tetto 3840` per la tela del 4K pieno, `--tempi 16.5,64.5`, `--libero` per giudicare la grana) |
| `trailer-preload-determinista.js` | il preload del banco: `Math.random` con seme fisso, grana nascosta, animazioni CSS ferme (non fa parte dell'app) |
| `trailer-confronta.mjs` | **il banco del trailer, 2/3**: confronta due cartelle di catture con il PSNR (`inf` = identico) e, con `--tavola`, scrive tavole «prima \| dopo \| differenza»: `node strumenti/trailer-confronta.mjs collaudo/esiti/prima collaudo/esiti/dopo` |
| `trailer-misura.cjs` | **il banco del trailer, 3/3**: il costo di un fotogramma (mediana e p95, in ms) a 17 istanti, via `__trailer.prova` e sincronia WebGL: `desktop/node_modules/.bin/electron strumenti/trailer-misura.cjs --densita 1` |
| `trailer-clip.cjs` | un breve video del trailer con la sua musica, per i confronti prima/dopo in movimento: `desktop/node_modules/.bin/electron strumenti/trailer-clip.cjs --da 26 --a 36 --uscita video/clip.mp4` (server di sviluppo su 5200) |
| `trailer-rumori.cjs` | i rumori del trailer (passi, carta, tasti, soffi, timbro) con la musica sotto e la voce di Enzo, resi offline in un WAV per ascoltare un «prima» e un «dopo»: `desktop/node_modules/.bin/electron strumenti/trailer-rumori.cjs --da 17.6 --a 25.2 --uscita video/rumori.wav` (`--senza-voce` per toglierla; `--senza-effetti` per i rumori sintetici di prima al posto di quelli registrati) |
| `effetti-livelli.cjs` | **i livelli degli effetti registrati**: col server di sviluppo acceso, rende offline ogni rumore sintetico (loghi, trailer, mappa) e l'effetto che lo sostituisce, e scrive in `app/public/effetti/indice.json` il moltiplicatore che dà a ciascuno la stessa energia del sintetico (`--prova` misura senza scrivere): `desktop/node_modules/.bin/electron strumenti/effetti-livelli.cjs` |
| `percorso-ascolto.py`, `registra-partita.cjs` | **frammenti di partita registrati**, per ascoltare il mix senza giocare: il primo ricava col motore vero il percorso del finale A comando per comando (`python strumenti/percorso-ascolto.py percorso.json`), il secondo, col server di sviluppo acceso, lo rigioca nel gioco e registra immagine e suono della scheda in un video per zona, `video/ascolto-<zona>-<nome>.mp4` (`desktop/node_modules/.bin/electron strumenti/registra-partita.cjs percorso.json [z1 …]`; i tratti registrati stanno in `FRAMMENTI`). Con `--rumori <scena>` le scene dei rumori di oggetti e azioni; con `--finale <percorso> [secondi]` la partita di uno dei sei finali, registrata dagli ultimi passi al guado fino alla sequenza finale (per i secondi dati, o fino al menu d'avvio): `video/sequenza-finale-<percorso>.mp4` |
| `trailer-preparazione.cjs` | quanto ci mette a prepararsi ogni scena del trailer (le tele dipinte una volta sola, «a freddo», con i loghi sopra): `desktop/node_modules/.bin/electron strumenti/trailer-preparazione.cjs --giri 3` (server di sviluppo su 5200; stampa le mediane per scena) |
| `trailer-calibra.cjs` | prova la scelta della larghezza della tela come la farebbe il giocatore (su uno schermo 4K il trailer prova 3840 e 3200 px sulle inquadrature più pesanti e tiene la prima che costa meno di 14 ms): `desktop/node_modules/.bin/electron strumenti/trailer-calibra.cjs --densita 2 --giri 3` (server di sviluppo su 5200) |
| `carta-trailer.py` | **la carta del gioco per il trailer**: il trailer mostra la mappa di partita e gira prima che il motore sia avviato, quindi ne legge una copia (`app/src/trailer/carta.json`: i luoghi col loro posto, le strade). Lo strumento la riscrive dal motore vero (`fav_mappa`); con `controlla` esce con 1 se non coincide. Dopo una modifica ai `.fav` che cambia luoghi o strade: `python strumenti/carta-trailer.py` (lo pretende `collaudo/mappa.py`) |
| `immagini.py` | **i volti e gli oggetti**: dagli originali generati in Google Flow (fuori da git) alle immagini del gioco, `app/public/immagini/`: i ritratti ritagliati sul volto alla stessa scala (384×384), gli oggetti ritagliati attorno al loro ingombro (512×512), lo sfondo riportato al nero-inchiostro del gioco, WebP: `python strumenti/immagini.py <ritratti> <oggetti>` |
| `locandine.cjs` | **le immagini promozionali**: dipinge la key art pittorica (`app/src/locandine/`, tavole in `grafica/branding/tavole/`) in tutti i formati senza bisogno di server esterni e la scrive in `grafica/branding/` (JPEG 4:4:4), `grafica/banner.jpg` e `grafica/itch/`: `desktop/node_modules/.bin/electron strumenti/locandine.cjs [--formati 16x9,locandina] [--png]`; vedi `grafica/branding/LEGGIMI.md` |
| `gioca.py` | **il banco di gioco**: giocare a mano, e misurare l'equilibrio (qui sotto) |
| `traduzione.py` | **la traduzione inglese**: ricava dai `.fav` i testi che il giocatore legge e li scrive nei cataloghi `app/src/lingue/en/` (`<zona>.json`, `nomi.json`), tenendo le traduzioni dei testi che non sono cambiati; `stato` (il conto), `controlla [zona…]` (le regole su ogni traduzione: segnaposto, condizioni, a capo, niente caporali); vedi `app/src/lingue/en/LEGGIMI.md` |
| `skill/verifica-traduzione/` | **la skill di Claude per verificare una traduzione** (calchi dall'italiano, falsi amici, schemi da LLM), valida per qualsiasi coppia italiano→inglese e per altri progetti: `SKILL.md`, il catalogo dei calchi, il modello di rapporto e `scripts/scansione.py` (`python strumenti/skill/verifica-traduzione/scripts/scansione.py app/src/lingue/en/z1.json --campo en --varieta br --ignora '\[[^]]*\]'`). La copia che Claude usa sta in `~\.claude\skills\verifica-traduzione\`: le due cartelle restano uguali (vedi `sviluppo/REGISTRO.md`, M13) |
| `data-locale.mjs`, `prova-data.mjs` | la data di oggi nel fuso di chi lavora (non in UTC), che `versione.mjs` usa per datare il CHANGELOG; e la sua prova |

## Il banco di gioco (`gioca.py`)

I collaudi dicono se qualcosa si rompe; non dicono se il gioco *funziona* per chi lo
gioca. Il banco serve a leggere le risposte come un giocatore e a misurare quanto
costa la strada. Pilota il **ponte vero dell'app** (`app/src/lib/ponte.py`): gli
stessi «mangia» e «bere» soli, le stesse azioni offerte ai pulsanti. Non scrive
niente nel gioco; il diario va in `collaudo/esiti/` (non versionata).

### Giocare a mano

Un file di comandi, uno per riga, rigiocato ogni volta da capo (è veloce: meno di un
secondo). Si aggiungono righe in fondo man mano che si capisce dove si è.

```text
# partita.txt — le righe vuote e quelle con # si saltano
@B_cavallo          # i comandi di un percorso di collaudo/percorsi.py
:scena              # a questo punto: uscite, presenze, bisaccia, azioni offerte
esamina il cane
attacca il cane
```

```bash
python strumenti/gioca.py partita.txt            # ultimi 6 turni, poi la scena
python strumenti/gioca.py partita.txt -n 15      # gli ultimi 15
python strumenti/gioca.py partita.txt --tutto    # tutta la partita
python strumenti/gioca.py partita.txt --seme 3   # un altro caso, riproducibile
python strumenti/gioca.py partita.txt --diario d.md
```

Sotto ogni risposta c'è la riga
`[turno · luogo · vita sete fame · acqua cibo · sangue generosità]`. In fondo:
`Uscite`, `Presenze`, `Bisaccia` (con la capienza), `Azioni` (ciò che `fav_azioni`
farebbe comparire come pulsante: i gesti d'autore e i bersagli; le combinazioni «usa X
su Y» non si offrono, si compongono), e il riepilogo (comandi, turno, esito, vita minima, il finale se c'è).
Le risposte di un dialogo si scrivono per intero, per un pezzo del testo, o col numero.
Il banco non beve né mangia da solo: se non lo scrivi, la partita lo sconta, com'è giusto.

Il diario (`collaudo/esiti/gioca-diario.md`, o dove dice `--diario`) ha tutta la
partita, non solo gli ultimi turni.

### Misurare l'equilibrio

Un pilota rigioca un percorso su più semi, **bevendo e mangiando solo alle soglie
date** (mai nel mezzo di un dialogo), e riassume come arrivano i giocatori che
ascoltano il corpo in modi diversi.

```bash
python strumenti/gioca.py --pilota                       # B_cavallo, i 4 modi del 1° ottobre, 12 semi
python strumenti/gioca.py --pilota -p H_veglia -s 6,7 -s 9,11 --semi 20
python strumenti/gioca.py --pilota -p partita.txt        # anche un file di comandi
python strumenti/gioca.py --pilota -s 6,7 --dettaglio    # scorte luogo per luogo
```

`-s SETE,FAME` è un modo di giocare (ripetibile): beve quando la sete è almeno quella,
mangia quando la fame è almeno quella. Per ogni modo: quante partite arrivano a un
finale di storia, la vita minima (media, e la peggiore), la vita alla fine, il cibo
minimo, i turni a cibo 0 e i turni da feriti, la generosità e il sangue alla fine.
`--dettaglio` aggiunge, per ogni luogo nell'ordine in cui lo si incontra, le scorte più
basse e i bisogni più alti: **dove si ha paura** (cibo basso con fame alta), e dove no.

Lo stesso percorso, con gli stessi semi, dà gli stessi numeri del pilota di
`collaudo/finali.py` (lo verifica `collaudo/giocate.py`).
