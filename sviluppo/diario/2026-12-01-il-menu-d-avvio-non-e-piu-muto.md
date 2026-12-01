---
data: 2026-12-01
ora: "15:59"
titolo: "Il menu d'avvio non è più muto"
tipo: sessione
versione: 1.43.1
---

# Il menu d'avvio non è più muto

## In breve
Finito il trailer, sotto il menu d'avvio entra l'alba sulla provinciale, un ambiente generato con ElevenLabs in giro continuo, e
dopo venti secondi gli sale sopra, piano, «Dove finiscono i binari», il brano della prima zona. È anche il primo dei suoni
d'ambiente che Simone voleva.

## Contesto
Simone, dopo aver ascoltato il lavoro non rilasciato: «ora il menu si aggancia perfettamente alla fine della musica del trailer ma
poi resta muto. Dobbiamo mettere o una musica o un suono ambientale». Non si rilascia ancora: prima altri miglioramenti.
A questionario ha scelto **ambiente, poi musica** e, come brano, **«Dove finiscono i binari»** (z1, Acquaviva, dove comincia il
viaggio).

## Lavoro fatto
- Generate con il connettore ElevenLabs tre prese dell'ambiente (nodo A01 del flusso «Il Viaggiatore — effetti sonori», Sound
  Effects v3, 30 s in giro continuo, `loop`, influenza 0,5; 300 crediti): «Quiet dawn ambience on an empty country road across a
  parched dry plain: soft steady breeze over warm asphalt and dry grass, a few distant crickets, a faint wire humming in the wind,
  very still and wide, no traffic, no voices, no music». Scaricate in `effetti/master/A01_{1,2,3}.mp3`, messe in
  `effetti/master/ascolta-menu.html` (in tondo, per sentire la giuntura) e aperte nel browser di Simone. Simone: **A01_3**, la più
  piena (−42 LUFS contro −46 e −48).
- `strumenti/effetti.py`: gli ambienti restano **in stereo** e interi (niente tagli: il file è già cucito per il giro), Opus a 96 kbps;
  nuovo effetto `ambiente-alba` (`app/public/effetti/ambiente-alba-1.opus`, 30 s, 316 KB, −22 LUFS al picco di −1,5 dBFS).
- `lib/effetti.ts`: `giroEffetto`, un effetto in tondo finché non lo si ferma, con entrata e uscita in dissolvenza.
- `trailer/audio.ts` (`ColonnaSonora`): il menu. Quando il brano del trailer finisce (da sé, o dopo la coda del titolo se ci si arriva
  con Esc o tornando dalla partita) entra l'ambiente in 4 s; dopo 20 s il brano z1 sale in 10 s, la prima volta dall'inizio e poi in
  tondo sul tratto dell'indice, come in partita. Rivedendo il trailer sfumano in 1,5 s. Lasciando il menu (la partita, i titoli di
  coda) **tutto** sfuma in mezzo secondo, anche il brano e la coda del trailer, che prima si troncavano di colpo. Livelli: l'ambiente
  a circa −40 LUFS (prima −30: vedi sotto), il brano a circa −20, sei decibel sotto il brano del trailer (−14): una musica d'attesa. Ambiente sul canale
  «effetti», brano su «musica»: il tasto audio e i volumi delle opzioni li governano come il resto.
- `collaudo/effetti.py` riconosce anche le chiamate `giroEffetto(`; la diagnosi di sviluppo del trailer dice lo stato del menu.

## Decisioni
- **Dentro la colonna sonora del trailer, non con la musica delle zone** (`gioco/musica.ts`) — perché: il menu ha il suo contesto
  audio, il suo tasto audio e la sua chiusura; un secondo contesto non si spegnerebbe col tasto. In partita la zona riparte da sé.
- **Ambiente sul canale «effetti»** — perché: un canale «ambiente» con il suo cursore nelle opzioni ha senso quando ci saranno gli
  ambienti in partita; per ora sarebbe un cursore per un suono solo. Da decidere con Simone insieme agli altri ambienti.
- **Gli effetti già approvati restano identici** — perché: `effetti.py` li ricodifica tutti; sono stati riportati com'erano, e
  nell'indice si è aggiunto solo l'ambiente.

## Verifiche
- Nel browser integrato, col server di sviluppo e la diagnosi del trailer: Esc → coda del titolo → a fine coda `menu.ambiente` vero;
  dopo 20 s `menu.brano` sale fino a 1,5. «Rivedi il trailer» → menu spento. Trailer intero fino alla fine naturale (87,2 s) →
  ambiente entrato. «Continua il viaggio» → partita, console senza errori.
- `tsc` pulito, ESLint pulito, `collaudo/effetti.py` TUTTO OK (28 effetti, 82 file, 617 KB), `collaudo/doppiaggio.py` TUTTO OK,
  autoverifica del pacchetto desktop superata.

- **L'ambiente abbassato di 10 dB** (`MENU_AMBIENTE` da 0,4 a 0,13): Simone, ascoltato il menu, «il suono ambientale va ridotto
  almeno, e ripeto almeno, del cinquanta percento come volume». Dieci decibel sono metà del volume all'orecchio, e un terzo
  dell'ampiezza: più del minimo chiesto.

## Questioni aperte
- (chiuso: Simone ha riascoltato il menu con l'ambiente più basso: «Sì, porta su main».)
- Il canale «ambiente» e i suoni d'ambiente in partita: la prossima tappa.
