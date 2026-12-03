---
data: 2026-12-03
ora: "15:33"
titolo: "I titoli di coda aggiornati e la licenza di ElevenLabs"
tipo: sessione
versione: 1.45.0
---

# I titoli di coda aggiornati e la licenza di ElevenLabs

## In breve
I titoli di coda hanno una riga per rumori e ambienti, dicono che cos'è FAVELLA 1 col suo indirizzo, e non dicono più «(Pitz72)» né
«solo uso non commerciale». La licenza dei suoni e delle voci ElevenLabs tiene conto dell'abbonamento di Simone.

## Contesto
Simone ha chiesto l'elenco delle righe dei titoli di coda. Gli ho segnalato tre cose mancanti: i suoni ElevenLabs della 1.44–1.45, le
tavole dipinte, l'album. Ha chiesto:
1. «togli Pitz72»;
2. «perché dici uso non commerciale per 11labs? io ho l'abbonamento»;
3. al punto del motore, che FAVELLA 1 è «un linguaggio di programmazione in italiano naturale sviluppato da Simone Pizzi», col link
   di GitHub perché è open source;
4. «Aggiorna anche le info sui suoni».
Poi, a lavoro fatto, un punto finale della situazione: secondo lui abbiamo fatto anche troppo, si può chiudere il progetto e pensare
alla distribuzione.

## Lavoro fatto
- `app/src/finale/crediti.ts`, in italiano e in inglese:
  - «un gioco di Simone Pizzi, 2026», senza «(Pitz72)»;
  - «I personaggi»: via «solo uso non commerciale», resta «fuori dalla licenza libera»;
  - riga nuova **«Rumori e ambienti»** / «Sounds and ambience», dopo le voci dei personaggi: effetti sonori, l'aria dei luoghi e i
    rumori di oggetti e azioni, generati con ElevenLabs Sound Effects, elevenlabs.io, fuori dalla licenza libera;
  - «Motore»: «FAVELLA 1 · linguaggio di programmazione in italiano naturale, sviluppato da Simone Pizzi · open source (MIT) ·
    github.com/Pitz72/FAVELLA1» (il repository è pubblico, controllato con `gh`).
- `app/scripts/finale-node.mjs`: la riga nuova nell'elenco atteso.
- La licenza, dove diceva «solo uso non commerciale, finché i diritti dell'abbonamento non sono verificati»:
  - `LICENSE-CONTENUTI.md`: le due sezioni ElevenLabs riscritte (voci; effetti, ambienti e rumori insieme);
  - le licenze negli indici audio (`app/public/{effetti,ambienti,rumori}/indice.json`, `app/public/voce/elevenlabs/` e
    `voce/en/elevenlabs/indice.json`) e nelle costanti degli strumenti che li scrivono (`strumenti/effetti.py`, `ambienti.py`,
    `rumori.py`, `doppiaggio-banco.py`), uguali parola per parola: rifare gli indici dà lo stesso testo;
  - `README.md` (anche una voce nuova per effetti, ambienti e rumori), `doppiaggio/LEGGIMI.md`, `pre-produzione/12-suoni.md` (la
    questione chiusa), `grafica/itch/LEGGIMI.md` e i crediti di `grafica/itch/descrizione.html` (le stesse correzioni dei titoli).
- CHANGELOG, PROSSIMI-PASSI (il punto 4 deciso).

## Decisioni
- **Che cosa dicono i termini di ElevenLabs** (letti il 3 dicembre 2026 da un sottoagente: `elevenlabs.io/terms-of-use`,
  `/pricing`, `/creative-terms`, `/vla`; la pagina d'aiuto sull'uso commerciale ha risposto 403). Chi paga «may use the Services for
  commercial purposes»; chi non paga solo per uso non commerciale. Gli effetti si possono usare a fini commerciali se il piano lo
  permette, ma non distribuire come file audio a sé. I termini non dicono se ciò che si è generato sul piano gratuito diventa
  commerciale passando a pagamento, né che cosa resta se l'abbonamento si chiude. Letta la versione fuori dall'UE: per chi vive in
  Italia vale quella UE (`/terms-of-use-eu`), non letta. Non è una consulenza legale.
- **Scelta mia, fuori dalla richiesta, da dichiarare**: «solo uso non commerciale» resta nella licenza per le battute fatte sul piano
  gratuito, cioè le italiane di Imma, Rosaria, Tore e Vito (ottobre 2026, piano 08, decisione 6), e forse qualche inglese del
  31 ottobre e della mattina del 1° novembre, quando non si sa se l'abbonamento c'era già (`doppiaggio/voci-scelte.md`). Nei titoli
  di coda non compare più, come ha chiesto Simone.
- **«Fuori dalla licenza libera» resta** per suoni e voci: i termini vietano di distribuire gli effetti come file a sé, cosa che la
  CC BY-SA permetterebbe, e le voci di libreria sono dei loro titolari.
- Le tavole dipinte e l'album non hanno una riga nuova: Simone ha chiesto solo dei suoni.

## Verifiche
- `node app/scripts/finale-node.mjs`: TUTTO OK (15 prove).
- `collaudo/effetti.py`, `ambienti.py`, `rumori.py`, `doppiaggio.py`, `musica.py`: TUTTO OK. `npx tsc` ed ESLint puliti;
  `node strumenti/diario.mjs registro` in ordine.
- Nel browser (`?titoli`, saltando con `__finale.vai`): la riga dei suoni e quella di FAVELLA 1 vanno su due righe e si leggono; la
  corsa dei titoli si misura da sola fino a «Grazie per aver giocato».

## Questioni aperte
- Se un giorno il gioco chiede soldi (prezzo o donazioni su itch.io): rifare con l'abbonamento le battute del piano gratuito.
- Il rilascio di tutto ciò che è su main dal 3 dicembre, quando lo dice Simone.
