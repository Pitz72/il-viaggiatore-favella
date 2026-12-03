---
data: 2026-12-03
ora: "14:42"
titolo: "I finali con la musica sotto e i respiri interi"
tipo: sessione
versione: 1.45.0
---

# I finali con la musica sotto e i respiri interi

## In breve
Corretti due dei tre difetti che Simone ha sentito nei video dei finali: musica e ambiente non tacciono più durante la lettura
del finale, e i respiri del narratore non sono più tagliati a metà. Il banco ha rifatto tutte le voci del gioco, italiane e inglesi.

## Contesto
Guardati i sei video della sequenza finale, Simone ha scritto che «i finali sono tutti ok», con tre difetti:
1. quando si legge il finale, musica, ambiente e tutto il resto si interrompono: «Non deve essere così»;
2. la frase scritta prima dei titoli di coda non ha la voce dell'attore;
3. «i tagli dei respiri dello speaker sono fatti male», un difetto che salta all'orecchio: «nel resto del gioco ci sono pochi
   difetti come questi. Qui è molto evidente».

Ha poi chiesto un'opinione: secondo lui mancano cutscene come l'intro, ma per un gioco sperimentale e gratuito la produzione è già
«ben oltre lo standard logico», e sul piano narrativo e multimediale «abbiamo dato tutto». L'opinione data: è vero; la sequenza finale
fa già da cutscene di chiusura; ora conta rifinire le giunture e mettere il gioco davanti ai giocatori (itch.io), non aggiungere.
Il lavoro è ripreso dopo le 13, per i limiti d'uso.

## Lavoro fatto
- **Musica e ambiente sotto il finale.** Il silenzio era voluto: `ViaggiatorePlayer.tsx` spegneva musica e ambiente appena la
  partita finiva («mai sopra il finale», piano 10). Ora restano sotto la lettura e si spengono in dissolvenza (2,5 s) quando si va
  avanti (`continua`). In `gioco/musica.ts` e `gioco/ambiente.ts` la chiusura della partita aspetta che quella dissolvenza finisca
  prima di sospendere il contesto audio (prima lo sospendeva dopo 0,75 s e la troncava). Vale anche per le morti.
- **I respiri.** Nei master (`doppiaggio/master/clip/`) ogni respiro sale pulito dal fondo (−80 dB). Lo troncava il banco
  (`strumenti/doppiaggio-banco.py`, `rifila`): tagliava 0,04 s prima del primo punto sopra −45 dB, e un respiro sta fra −60 e −40.
  Così ne restava mezzo, che partiva di colpo con una dissolvenza di 5 ms (nella parte del finale D la voce cominciava a −57 dB);
  succedeva in testa a 65 parti su 531 del narratore italiano e in coda a 45. Le letture lunghe, come quelle dei finali, sono fatte
  di più parti, una per frase, e il difetto tornava a ogni frase. Ora il taglio parte dove il suono si stacca davvero dal fondo
  (10 dB sopra), tiene il respiro intero anche se una pausa breve lo separa dalla prima parola, in coda segue la voce finché si
  spegne ma lascia fuori un respiro staccato dopo; le dissolvenze sono a coseno, 20 ms in entrata e 40 in uscita. Rifatte col banco
  tutte le voci: 878 parti italiane e 845 inglesi (1.723 file Opus, personaggi compresi): da 63,9 a 64,4 minuti in italiano.
  `PICCO_DOPO` passa da −0,5 a −0,8 dBFS: coi respiri interi una scelta del narratore arrivava a −0,1 dBTP, sopra il tetto del
  collaudo.
- Aggiornati `doppiaggio/LEGGIMI.md` (il banco) e `pre-produzione/10-musiche.md` («mai sopra il finale», superato).
- Registrato di nuovo il finale D (`video/sequenza-finale-D_vuoto.mp4`, ultimi passi, finale e 25 s di sequenza) e mandato a Simone.

## Decisioni
- **La frase nel cielo resta senza voce**: Simone, al questionario, «possiamo tranquillamente lasciar stare» (le strade erano
  staccarla dalla lettura «Finale — …» che c'è già, tagliando nella pausa di 0,5–1,3 s dopo «Finale», o rifare le sei frasi).
- **Musica e ambiente sotto la lettura anche dopo una morte** (Simone, al questionario: la consigliata).
- **I respiri interi, con dissolvenza**, e non tolti (Simone, al questionario: la consigliata).

## Verifiche
- Collaudi: `collaudo/doppiaggio.py` TUTTO OK (al primo giro un KO, il picco di `narratore-scelte`, corretto con `PICCO_DOPO`);
  `musica.py`, `ambienti.py`, `rumori.py`, `effetti.py` TUTTO OK; `traduzione.py` a posto; `npm run controlla` (ESLint) pulito.
- Il nuovo taglio provato su tutte le 531 parti del narratore: nessuna comincia o finisce sopra −62 dB, cioè a metà di un suono.
- Il video del finale D misurato ogni quarto di secondo: durante la lettura del finale, fra una frase e l'altra, il suono non scende
  sotto −42 dB (la musica sotto); poi la dissolvenza (fino a −58) e la canzone della sequenza dopo meno di un secondo, dove prima
  c'erano 2–4 secondi di silenzio sotto −60.

## Questioni aperte
- ~~Simone ascolta il nuovo finale D e dice se musica e respiri vanno bene~~: ascoltato, «Sì ora è perfetto» (3 dicembre 2026).
- Le voci sono cambiate tutte: il rilascio (una 1.45.1 o 1.46.0, `sviluppo/VERSIONI.md`) quando lo dice lui.
