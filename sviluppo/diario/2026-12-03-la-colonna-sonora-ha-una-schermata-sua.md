---
data: 2026-12-03
ora: "15:13"
titolo: "La colonna sonora ha una schermata sua"
tipo: sessione
versione: 1.45.0
---

# La colonna sonora ha una schermata sua

## In breve
«La colonna sonora ufficiale», in Extra, non scarica più l'album a occhi chiusi: apre una schermata con la copertina del disco, gli
otto brani da ascoltare e il testo della canzone, e da lì si scarica tutto. L'ottavo brano è a 48 kHz come gli altri, col testo
dentro l'MP3; c'è un README in inglese accanto al LEGGIMI; la copertina è nuova, con la grafica pittorica del gioco.

## Contesto
Simone ha chiesto che cosa facesse il pulsante della colonna sonora e se l'album fosse preparato. Lo era: titoli, numeri, album,
autore, genere, anno, commento e copertina in ogni MP3. Gli ho segnalato quattro cose meno curate: l'ottavo brano a 44,1 kHz e
192 kbit/s, gli altri a 48 kHz e 128; il testo della canzone non c'era; mancavano compositore e copyright; il LEGGIMI era solo in
italiano. Ha chiesto:
1. una schermata tutta dedicata alla colonna sonora;
2. da un lato la copertina del «disco», dall'altro l'elenco dei brani;
3. un brano cliccato diventa ascoltabile;
4. l'ultimo brano omologato agli altri senza perdere qualità, e il suo testo da qualche parte: in italiano nel gioco in italiano, in
   inglese in quello inglese, con la scritta «traduzione del testo italiano»;
5. l'opzione per scaricare tutta la colonna sonora;
6. i documenti allegati in italiano e in inglese.
A lavoro avviato: «sarebbe meglio che la copertina del disco usasse le grafiche nuove e non quella vecchia. Magari componine una
nuova con le grafiche aggiornate».

## Lavoro fatto
- **La schermata** `app/src/gioco/PaginaColonnaSonora.tsx` (con `colonna.css`), sullo stile della pagina dei trofei:
  - a sinistra la copertina, sotto il brano che suona (ascolta/pausa, la barra che si tocca per spostarsi, i tempi) e «Scarica
    tutta la colonna sonora»;
  - a destra gli otto brani, col luogo (in inglese nel gioco in inglese) e la durata: un brano toccato suona, toccato di nuovo si
    ferma; finito un brano parte il seguente;
  - con la canzone scelta, il testo in una colonna accanto all'elenco: «Il testo» in italiano, «Translation of the Italian lyrics»
    in inglese;
  - i brani suonano sul canale «musica» del bus, scaricati e decodificati interi come la musica del gioco; mentre la schermata è
    aperta il menu d'avvio tace (`attutisci` in `trailer/audio.ts`); Esc chiude e si torna a Extra; ↑ ↓ fra i brani.
- In `components/Trailer.tsx` la voce di Extra diventa «La colonna sonora ufficiale», «The Runtimers · otto brani · ascoltala e
  scaricala», e apre la schermata.
- **L'album** (`strumenti/colonna-sonora.py album`, rifatto dagli originali di Lyria, M07):
  - l'ottavo brano passa a 48 kHz come gli altri, a 192 kbit/s e non a 128 (scendere avrebbe perso qualità); una codifica sola,
    dall'originale; i sette delle zone restano identici nell'audio (controllato con l'impronta MD5 del flusso);
  - il testo della canzone in `album.json` (per la schermata), nel LEGGIMI, nel README e nell'MP3 (due cornici USLT, `ita` e
    `eng`, scritte con mutagen);
  - `README.txt`, il LEGGIMI in inglese, nell'elenco dell'album: lo copia il desktop e lo mette nello ZIP la versione web;
  - durate e luoghi in inglese in `album.json`.
- **Il testo** non era scritto da nessuna parte: Lyria aveva riscritto quello del prompt. Ritrascritto con whisper large-v3 e messo
  insieme con la trascrizione del 21 ottobre (piano 11) e col testo del prompt. La traduzione inglese è mia, riga per riga, non
  cantabile.
- **La copertina** nuova: un formato «album» (1400×1400) nel generatore delle locandine (`app/src/locandine/`, `strumenti/locandine.cjs
  --formati album --uscita grafica`). È la tavola quadrata della key art, i due fratelli al guado di Acquamorta al tramonto, con
  «IL VIAGGIATORE» e «OFFICIAL SOUNDTRACK» in alto, il verso «La mano sa ancora la forma.» scritto a mano in basso e
  «THE RUNTIMERS». Sostituisce `grafica/copertina-album.jpg`, il vecchio logo, ed è dentro gli otto MP3 e in `copertina.jpg`.
  `grafica/rendi-copertina-album.cjs`, che disegnava il logo, è segnato come superato.
- Aggiornati `collaudo/musica.py` (README, testo, 48 kHz, USLT), l'autoverifica dei pacchetti (11 file nell'album), README,
  LICENSE-CONTENUTI, `pre-produzione/10-musiche.md`, CHANGELOG.

## Decisioni
- **192 kbit/s per l'ottavo brano**, non 128 come gli altri, perché Simone ha chiesto di non perdere qualità: è omologato nella
  frequenza (48 kHz) e nel trattamento, non nella velocità.
- **Il testo accanto all'elenco**, non sotto: sotto restava schiacciato in poche righe.
- **Scelte mie per la copertina** (confermate da Simone, «Vanno bene»): il verso della canzone al posto della frase del biglietto, e «THE
  RUNTIMERS» al posto dei marchi di Runtime e di FAVELLA 1 (un disco porta il nome di chi suona).
- I titoli dei brani restano in italiano anche nel gioco in inglese, come nei file; si traducono i luoghi.

## Verifiche
- `collaudo/musica.py` TUTTO OK (anche i nuovi controlli: README, testo strofa per strofa nei due documenti, otto MP3 a 48 kHz, USLT
  in italiano e in inglese); `npx tsc` e ESLint puliti.
- Nel browser (1280×720): la schermata si apre da Extra, la canzone suona (il tempo avanza), il testo si legge; in inglese la
  traduzione con la sua dicitura e i luoghi in inglese; Esc torna a Extra; nessun errore in console. Copertina e schermata mandate
  a Simone.
- Non provati: lo ZIP scaricato nella versione web e la copia nella cartella del gioco desktop (il codice non è cambiato, l'elenco sì).

## Questioni aperte
- Due versi del testo da riascoltare: «di calce e persiane» e «ti ha custodito» (whisper sente «ti ho»).
- ~~Simone guarda copertina e schermata~~: «Vanno bene» (3 dicembre 2026), comprese le scelte della copertina.
