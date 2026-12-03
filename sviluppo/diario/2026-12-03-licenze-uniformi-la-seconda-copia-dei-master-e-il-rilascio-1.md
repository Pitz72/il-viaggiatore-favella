---
data: 2026-12-03
ora: "15:55"
titolo: "Licenze uniformi, la seconda copia dei master e il rilascio 1.46.0"
tipo: sessione
versione: 1.46.0
---

# Licenze uniformi, la seconda copia dei master e il rilascio 1.46.0

## In breve
Suoni e voci di ElevenLabs hanno ora una licenza sola, perché il gioco non sarà mai a pagamento. I materiali fuori da git hanno una
seconda copia su `F:`, verificata file per file. La 1.46.0 raccoglie il lavoro del 3 dicembre: finali con la musica sotto, respiri interi,
schermata della colonna sonora, titoli di coda e licenze.

## Contesto
Dopo i titoli di coda, ho fatto a Simone il punto della situazione. Ha risposto:
1. «il gioco non sarà mai a pagamento quindi io direi di normalizzare il discorso delle licenze. Nessuno ci verrà a disturbare in
   merito»;
2. una seconda copia dei master su `F:`, nella cartella dei backup, guardando se ci sono già sottocartelle apposta;
3. i due versi della canzone da riascoltare «mi sembrava fossero ok»;
4. «hai ragione, dobbiamo rifare il trailer»;
5. la pagina su itch.io e la scheda su IFDB «li facciamo prestissimo ma mi dovrai super guidare passo passo»;
6. commit, push, controllo dell'allineamento fra locale e GitHub, poi il rilascio e la memoria.

## Lavoro fatto
- **Licenze uniformi.** Tolta la distinzione fra piano gratuito e abbonamento scritta poco prima (diario «I titoli di coda aggiornati e la
  licenza di ElevenLabs»). Voci, effetti, ambienti e rumori restano fuori dalla licenza libera e si ridistribuiscono solo col gioco, «che
  è gratuito», gli effetti non come file audio a sé. La stessa frase sta in:
  - `LICENSE-CONTENUTI.md`;
  - i cinque indici audio e le costanti di `strumenti/effetti.py`, `ambienti.py`, `rumori.py` e `doppiaggio-banco.py`;
  - `README.md`, `doppiaggio/LEGGIMI.md`, `pre-produzione/08-doppiaggio-tts.md` e `12-suoni.md`, `grafica/itch/LEGGIMI.md` («Nessun
    pagamento: il gioco è e resta gratuito»);
  - CHANGELOG e PROSSIMI-PASSI.
- **La seconda copia dei master** in `F:\Backup\Il Viaggiatore - fuori da GitHub - 2026-12-03\`. In `F:\Backup` c'era già
  `Il Viaggiatore - 2026-10-22` (master e video di allora). Ho fatto una cartella nuova datata, come quelle del Relitto (`Il Relitto - voci
  e musica fuori da GitHub - <data>`), e la vecchia resta. Dentro:
  - `doppiaggio/master/`, 2.554 file, ora anche gli inglesi;
  - `doppiaggio/DA-FARE/`;
  - `effetti/master/`, i 284 MP3 di effetti, ambienti e rumori, che prima avevano una sola copia;
  - `video/`;
  - gli originali di Flow, di Lyria e la memoria vecchia, in `originali/`;
  - i JPG grezzi delle tavole dipinte, dalla cartella di Antigravity;
  - `launch.json` e gli appunti del 20 ottobre;
  - `SHA256.txt` e `LEGGIMI-BACKUP.md`.

  Registro aggiornato: riga del movimento, M18, nota sulle copie.
- **La versione 1.46.0** (`node strumenti/versione.mjs prepara minor`: c'è una schermata nuova, la colonna sonora).

## Decisioni
- **Una licenza sola per tutto ElevenLabs** (Simone). «Fuori dalla licenza libera» resta: i termini di ElevenLabs non lasciano distribuire
  gli effetti come file a sé, e le voci di libreria sono dei loro autori.
- **Una cartella nuova per la copia**, non un aggiornamento di quella del 22 ottobre: così ogni copia ha la sua data e le sue impronte.
- I versi «di calce e persiane» e «ti ha custodito» restano come sono (Simone).
- Il trailer e le schermate dei materiali si rifanno (Simone): li segno in PROSSIMI-PASSI, prima della pagina su itch.io.

## Verifiche
- Copia: SHA-256 di ogni file contro l'originale, 3.186 su 3.186 uguali, 1.848,9 MB.
- Collaudi locali, i passi della CI tranne le partite lunghe:
  - versioni, diario e registro;
  - `desktop/prove.cjs` e la data;
  - `tsc` ed ESLint;
  - conferme, testo, le cinque prove node, la compilazione dei `.fav`;
  - pulsanti, mappa, trofei, musica, doppiaggio, effetti, ambienti, rumori, traduzione.

  Tutti a posto. Il workflow «Rilascio» li rifà con le partite.
- **La CI era rossa** dal commit della colonna sonora (`3121643`): il controllo nuovo dei 48 kHz in `collaudo/musica.py`
  chiamava `ffprobe`, che sulla macchina della CI non c'è. Ora la frequenza si legge dall'intestazione del primo fotogramma MP3, in
  Python (provato su MP3 a 48 e a 44,1 kHz, e lanciando il collaudo senza ffmpeg nel percorso). Me ne sono accorto prima di
  rilasciare, guardando le ultime esecuzioni.

- **Il rilascio**: dopo la CI verde su `13ac9c6`, workflow «Rilascio» lanciato con `gh workflow run rilascio.yml` (run
  `47135626010`, riuscito). Release `v1.46.0` pubblicata, non bozza, con sette file (installatore e portatile Windows, AppImage e
  .deb Linux, blockmap, `latest.yml` e `latest-linux.yml`); la pagina su GitHub Pages dice 1.46.0. Tag, `main` locale e
  `origin/main` sullo stesso commit.

## Questioni aperte
- Rifare il trailer e le schermate dei materiali.
- La pagina su itch.io e la scheda su IFDB, con Simone, passo per passo.
- Una copia fuori dal computer: `F:` è nello stesso PC.
- Non provati: il pacchetto 1.46.0 scaricato e l'aggiornamento automatico da una versione installata.
