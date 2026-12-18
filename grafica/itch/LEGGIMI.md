# Il Viaggiatore — la pagina su itch.io

La scheda della pagina del gioco su itch.io: che cosa va in ogni campo e da dove viene. La pagina la crea e la pubblica
Simone dal suo account; questa cartella tiene i materiali e le scelte, perché la prossima volta non si riparta da zero.

**Decisioni di Simone (1° novembre 2026):** su itch.io i **pacchetti da scaricare** e, nella descrizione, il **collegamento
al gioco nel browser su GitHub Pages**; **nessun pagamento**; pagina in **italiano e inglese**; lasciata in **bozza**, la
pubblica lui.

**Perché il gioco nel browser non sta su itch.io:** itch.io accetta giochi HTML5 con al massimo **1.000 file** nello zip
(500 MB estratti, 200 MB per file; <https://itch.io/docs/creators/html5>), e il nostro ne ha circa **1.840** (1.731 sono le
parti doppiate di `app/public/voce/`). Lo zip `Il-Viaggiatore-web.zip` del workflow «Pagine» quindi non passa. Le strade,
se un giorno lo si vuole anche lì: chiedere a itch.io di alzare il limite (dal loro supporto), o riunire le voci in pochi
archivi (lavoro sul gioco, nuova versione).

**Nessun pagamento:** il gioco è e resta gratuito (Simone, 3 dicembre 2026: «il gioco non sarà mai a pagamento»).

## I file di questa cartella

| File | Misura | Dove va su itch.io |
|---|---|---|
| `copertina-630x500.jpg` | 630 × 500 | *Cover image* (la misura consigliata da itch.io), dal 4:3 della key art |
| `banner-960x411.jpg` | 960 × 411 | *Edit theme* → *Banner*, dal 21:9 della key art |
| `descrizione.html` | — | si apre nel browser, Ctrl+A, Ctrl+C, e si incolla in *Description* |

Le immagini vengono da `grafica/branding/` (CC BY-SA 4.0, con i marchi dei rispettivi titolari), ritagliate al centro e
ridotte con Pillow. Le schermate sono quelle di `pagine/schermate/` (1600 × 900, italiano `-it` e inglese `-en`).

## I campi

| Campo | Valore |
|---|---|
| *Title* | Il Viaggiatore (il titolo non si traduce) |
| *Project URL* | `il-viaggiatore` (l'indirizzo diventa `<account>.itch.io/il-viaggiatore`) |
| *Short description or tagline* | Un uomo torna a casa. A piedi. · A man returns home. On foot. |
| *Classification* | Games |
| *Kind of project* | Downloadable |
| *Release status* | Released |
| *Pricing* | No payments |
| *Uploads* | i quattro pacchetti dell'ultima release (sotto) |
| *Description* | `descrizione.html` |
| *Genre* | Interactive Fiction |
| *Tags* | interactive-fiction, text-adventure, text-based, parser, survival, narrative, story-rich, multiple-endings, voice-acting, italian |
| *AI generation disclosure* | sì: il gioco dichiara nei crediti che testi, codice, immagini, musiche e voci sono fatti con modelli generativi |
| *Community* | Comments |
| *Visibility & access* | Draft (la pubblica Simone) |
| *Cover image* | `copertina-630x500.jpg` |
| *Gameplay video or trailer* | https://www.youtube.com/watch?v=gP0bcxNUTSs (il trailer italiano; quello inglese è https://www.youtube.com/watch?v=tb6fwlK9e4g, da mettere nella parte inglese della descrizione) |
| *Screenshots* | da `pagine/schermate/` |

**I pacchetti** (release `v1.46.0`, 3 dicembre 2026), ognuno col suo sistema:

| File | Sistema | Nome da mostrare |
|---|---|---|
| `Il-Viaggiatore-1.46.0-win-x64.exe` | Windows | Windows (installer) |
| `Il-Viaggiatore-1.46.0-portable.exe` | Windows | Windows (portatile · portable) |
| `Il-Viaggiatore-1.46.0-linux-x86_64.AppImage` | Linux | Linux (AppImage) |
| `Il-Viaggiatore-1.46.0-linux-amd64.deb` | Linux | Linux (.deb) |

Non vanno caricati il `.blockmap` né i `latest*.yml`, che servono solo all'aggiornamento automatico da GitHub. L'installer
e l'AppImage scaricati da itch.io si aggiornano comunque da GitHub, come quelli della release. A ogni nuova versione vanno
sostituiti a mano almeno il portatile e il `.deb`, che non si aggiornano da soli (fatto con la 1.46.1, il 18 dicembre 2026).

**Tema** (*Edit theme*), coi colori della pagina su GitHub Pages (`pagine/stile.css`): fondo `#0c0a0e`, fondo dei
riquadri `#15111a`, testo `#ece5d8`, collegamenti e pulsanti `#f2b46d`.

## La pagina com'è stata fatta (3 dicembre 2026)

Simone l'ha creata dal suo account, guidato passo per passo, e l'ha **pubblicata** lo stesso giorno: <https://pitz72.itch.io/il-viaggiatore>. Rispetto alla scheda qui sopra, le cose andate diversamente o decise lì:

- **Le schermate** sono quattro, a lingue alternate: `1-diario-it`, `2-dialogo-en`, `3-mappa-it`, `4-scelta-en` (da
  `pagine/schermate/`).
- **I pacchetti** si chiamano sulla pagina «Windows (installer)», «Windows (portatile · portable)», «Linux (AppImage)» e
  «Linux (.deb)», ognuno col suo sistema spuntato; restano in ordine AppImage, portatile, installer, `.deb` (spostarli non è
  importante). Le piattaforme della pagina vengono da qui.
- **Tema**: anche il banner (`banner-960x411.jpg`, al centro), carattere Lato grande; i titoli senza un colore loro.
- **Metadati** (scheda *Metadata*, separata da *Edit game*):
  - *Classification*: ingressi tastiera e mouse; durata di una sessione «About an hour» (stima: in una partita intera c'è circa
    mezz'ora di voce); un giocatore; lingue italiano e inglese; accessibilità sottotitoli e alto contrasto; **nessun** «contenuto
    sensibile» (la violenza è raccontata a parole).
  - *Engines & tools*: vuoto. Electron, React, Python e Pyodide non sono nell'elenco di itch.io. **FAVELLA 1 è stata proposta**
    a itch.io come motore (con favella.eu, il codice su GitHub e una descrizione in inglese), senza immagine: decide un loro
    moderatore.
  - *Release info*: codice **MIT**, contenuti **CC BY-SA 4.0** (rumori e voci ElevenLabs ne sono fuori, e lo dicono descrizione e
    titoli di coda); data d'uscita vuota (non cambia la visibilità fra le novità); editore vuoto.
  - *External links*: *Homepage* la pagina su GitHub Pages, *Source code* il repository, «FAVELLA 1» favella.eu.
  - *Promo images*: nessuna.
