# 13 · Il censimento degli ambienti

> Che cosa si dovrebbe sentire, sotto la musica, in ognuno dei 39 luoghi della partita: il carattere di ogni zona, ciò che il testo
> dei luoghi dice già di suono, gli interni, e una proposta di come raggrupparli in pochi giri d'ambiente da generare con ElevenLabs
> Sound Effects. Scritto il 2 dicembre 2026, su richiesta di Simone («Sì, il censimento»), leggendo i `prototipo/*.fav` e il codice.
> Viene dopo [il censimento dei suoni](12-suoni.md) e dopo l'ambiente del menu d'avvio, il primo già fatto (1° dicembre 2026). Le
> scelte sono di Simone e si fanno a questionario: qui ci sono i fatti e una proposta.

## Le decisioni di Simone (2 dicembre 2026, a questionario)

- **Zone e accenti**: 7 letti di zona e i 9 accenti elencati sotto (16 giri, circa 4.800 crediti).
- **Negli interni, la zona da fuori**: il letto della zona più basso e senza acuti, come la musica; un accento proprio solo dove il
  testo lo chiede.
- **Un cursore «ambiente»** nelle opzioni, con un canale suo nel bus sonoro; ci passa anche l'ambiente del menu.
- **Si comincia da Acquaviva** (zona 1): la prima che si sente dopo il menu.

## In breve

- **Oggi in partita non c'è nessun ambiente.** Si sentono la musica della zona (`gioco/musica.ts`), la voce, la mappa e i trofei.
- **Il desiderio di Simone** (25 novembre 2026): suoni «ambientali, atmosferici. Che non devono sostituire le musiche, anzi, devono
  stargli sotto». E l'esperienza del menu (1° dicembre): l'ambiente l'ha voluto «almeno» a metà del volume misurato. **Si parte bassi.**
- **Il gioco non ha giorno e notte.** Il «clima» del panorama è la zona (`gioco/Panorama.tsx`, `Clima`); il tempo passa solo nel testo
  (il sole che picchia sulla piana, «il freddo della notte» promesso sul sentiero, il sole che «si è spostato» durante la veglia al
  guado). Un ambiente per zona basta; la notte non è uno stato da seguire.
- **Il testo dice già che cosa si sente** in molti luoghi: «il catrame che ondeggia», «lastre che scricchiolano sotto i passi», «il
  silenzio delle cose costruite», «voci, un cane che abbaia per gioco, una radio», «il vento che non smette», «nessuna voce, nessun
  cane. Solo il tuo passo, e il vento». L'ambiente deve dire le stesse cose, non altre.
- **La proposta**: **7 letti di zona** (uno per zona, in giro continuo) e **9 accenti** per i luoghi che hanno un suono proprio, più
  gli **interni** resi col letto della zona filtrato, come già fa la musica. Sono **16 giri** da generare, tre prese l'uno: circa
  **4.800 crediti** (100 crediti per una presa da 30 secondi).

## Che cosa c'è già e si può riusare

| Pezzo | Dove | Che cosa fa |
|---|---|---|
| L'ambiente del menu | `trailer/audio.ts`, effetto `ambiente-alba` | un giro stereo di 30 s, a circa −40 LUFS, entra in 4 s |
| `giroEffetto` | `lib/effetti.ts` | fa girare in tondo un effetto, con entrata e uscita in dissolvenza |
| La musica delle zone | `gioco/musica.ts` | cambio di zona in dissolvenza (3,5 s), interni filtrati (taglio degli acuti e livello per tipo), sotto la voce scende di 6 dB |
| Il tipo di interno | `gioco/Panorama.tsx`, `tipoInterno` | stanza, serra, grotta, galleria, torre |
| Il bus sonoro | `lib/suono.ts` | tre canali con il loro cursore: musica, voce, effetti |
| Gli effetti | `strumenti/effetti.py`, `collaudo/effetti.py` | dai master agli Opus (gli ambienti in stereo, interi), e i controlli |

L'ambiente in partita sarebbe un modulo gemello di `gioco/musica.ts` (`gioco/ambiente.ts`): stesso contesto audio o uno suo, lo
stesso cambio in dissolvenza quando cambia il luogo, lo stesso filtro negli interni, lo stesso abbassarsi sotto la voce.

## Zona per zona

Per ogni luogo: se è un interno, che cosa ne dice il testo che abbia a che fare col suono, e la proposta (il **letto** della zona, un
**accento** proprio sopra il letto, o il letto **filtrato** perché si è dentro).

### Zona 1 · Acquaviva, il capolinea

Il carattere: un paese mezzo vuoto, all'ultimo margine della rete. Silenzio di persiane chiuse, un po' d'aria, qualche lamiera, lontano
la piana che comincia. È anche il primo luogo dopo il menu: il letto deve continuare l'alba del menu senza ripeterla.

| Luogo | Interno | Che cosa dice il testo | Proposta |
|---|---|---|---|
| stazione | — | binari mangiati dalla gramigna, un cartello arrugginito, «treni che non passano da anni» | letto; **accento**: il cartello che cigola nel vento |
| piazza | — | pozzo asciutto, persiane sbarrate, «una fontana muta»; solo il bar ha la luce | letto |
| bar | stanza | bottiglie vuote in fila, «fermo agli ultimi avventori» | letto filtrato: dentro è tutto fermo |
| casa | stanza | lasciata in fretta, cassetti aperti | letto filtrato |
| margine | — | «comincia il bianco», la piana «che frigge sotto il sole» | letto, che già annuncia la piana |

**Letto di zona**: aria ferma di paese vuoto, un filo di vento tra le case, una persiana o una lamiera lontana, nessuna voce.

### Zona 2 · La piana, il sole

Il carattere: il caldo come suono. Niente ombra, niente acqua; il catrame che vibra. È il posto delle cicale, se ce ne sono ancora: il
suono dell'estate del Sud, che qui diventa minaccia.

| Luogo | Interno | Che cosa dice il testo | Proposta |
|---|---|---|---|
| tratto | — | «il catrame che ondeggia di calore», niente ombra né acqua | letto |
| masseria | — | intonaco scrostato, un trattore senza gomme nel cortile | letto |
| pozzo | — | «un pozzo vero, di quelli che pescano in fondo»; Saverio con le gambe verso il buio | letto; **accento**: l'eco profonda del pozzo, una goccia lontana |
| serra | serra | vetri opachi di salsedine, filari secchi, il cane che fa la guardia | letto filtrato (vetro); **accento**: i vetri che ticchettano al caldo |
| sterrata | — | «scollina e, sotto, si apre la conca accecante» | letto, che si apre verso l'invaso |

**Letto di zona**: calura d'estate su una piana arida, cicale stridenti e lontane, aria che trema, qualche stelo secco mosso dal vento.

### Zona 3 · L'invaso morto, il sale

Il carattere: uno spazio enorme e vuoto, minerale. Il sale «acceca», il fango secco «scricchiola». Pochissimo vento, molto spazio: un
silenzio largo, con il suono che non rimbalza su niente. Attenzione al paradosso: acqua ovunque e niente da bere. L'acqua si sente solo
dove c'è davvero (la pompa, le pozze).

| Luogo | Interno | Che cosa dice il testo | Proposta |
|---|---|---|---|
| conca | — | «lastre che scricchiolano sotto i passi», «l'aria sa di minerale» | letto |
| diga | — | la parete di cemento «alta come un palazzo di dieci piani», la pompa a mano | letto; **accento**: il vento contro il muro, il ferro della pompa che respira |
| casotto | stanza | «tenuta in ordine come una cappella», un fornello spento | letto filtrato |
| fondale | — | «pozze salmastre, lucide e ferme», Rocco raspa il sale | letto; **accento**: l'acqua ferma che lambisce appena, il sale che crepita |
| relitto | — | l'utilitaria insabbiata, le portiere spalancate | letto |
| torre di presa | torre | una torretta circondata dal fango, «una scala di ferro arrugginita» | letto filtrato (torre); **accento**: il ferro che geme nel vento |
| condotta | galleria | una galleria di scarico, «in fondo trema il riverbero della statale» | letto filtrato (galleria): l'eco del cemento |

**Letto di zona**: un'immensa distesa vuota e salata, un vento debolissimo e uniforme, quasi niente; la terra che ogni tanto scricchiola
seccando.

### Zona 4 · La statale, il casello

Il carattere: lo dice il testo, «il silenzio è diverso, qui: di cose costruite e lasciate». Asfalto, guardrail, cartelli, lamiere. Il
vento che passa tra le cose fatte dall'uomo.

| Luogo | Interno | Che cosa dice il testo | Proposta |
|---|---|---|---|
| rampa | — | asfalto crepato, guardrail mangiati dalla ruggine, «il silenzio delle cose costruite» | letto |
| casello | — | la sbarra abbassata, Vito «come dietro un bancone» | letto; **accento**: una lamiera o un cartello che batte |
| piazzola | — | due auto sventrate, «i sedili ridotti alle molle» | letto |
| area di servizio | — | pompe a secco, la porta del ripostiglio sfondata | letto |
| sottopasso | galleria (con la pozza) | «un budello di cemento», l'acqua piovana raggrumata, «puzza di chiuso» | letto filtrato (galleria); **accento**: gocce in una pozza, eco di cemento |
| discesa | — | «un filo di fumo», «per la prima volta da giorni, in lontananza, voci» | letto; **accento**: voci lontanissime, il paese che si annuncia |

**Letto di zona**: vento su una superstrada abbandonata, un ronzio d'aria nei guardrail, una lamiera lontana che vibra, nessun motore.

### Zona 5 · Il paese, i vivi

Il carattere: l'unico posto vivo. Il testo lo dice alla porta: «voci, un cane che abbaia per gioco, una radio». Dopo quattro zone di
vuoto, il primo ambiente con la gente: deve essere lieve, lontano, e proprio per questo commuovere.

| Luogo | Interno | Che cosa dice il testo | Proposta |
|---|---|---|---|
| porta | — | «voci, un cane che abbaia per gioco, una radio» | letto; **accento**: la radio lontana (senza musica riconoscibile) |
| piazzetta | — | panni stesi tra le finestre, Peppe su un gradino | letto |
| osteria | stanza | «sa di vino e di legna», Rosaria al banco | letto filtrato; **accento**: il fuoco nel camino, un bicchiere posato |
| mercato | — | quattro banchi sotto un telone, il baratto | letto; **accento**: il telone che sbatte, voci di trattativa lontane |
| vicolo | — | «vicolo cieco, l'ombra fresca», Pasquale con la febbre | letto più basso, chiuso tra i muri |
| cortile | — | penombra, gerani secchi, Concetta sulla sedia impagliata | letto più basso |
| salita | — | i fichi d'India, «l'aria cambia, si fa di pietra» | letto, che già annuncia le colline |

**Letto di zona**: un paesino del Sud a metà mattina, voci lontane e indistinte, un cane che abbaia ogni tanto, una porta, passi,
rondini (o nessun uccello: da decidere), tutto lontano e quieto.

### Zona 6 · Le colline, la pietra

Il carattere: «il vento che non smette» (il pianoro, ed è anche il titolo del brano della zona). Pietra, ginestra, poche pecore,
l'isolamento. Il freddo che arriva.

| Luogo | Interno | Che cosa dice il testo | Proposta |
|---|---|---|---|
| sentiero | — | muretti a secco crollati, «il fiato si accorcia» | letto |
| pianoro | — | ginestra e roccia, «il vento che non smette», Tore con le pecore | letto; **accento**: campanacci lontani delle pecore |
| grotta | grotta | un muro a secco e una porta di tavole, Onofrio che intaglia al buio | letto filtrato (grotta), una goccia nel buio (il coltellino di Onofrio è un gesto del personaggio, non un ambiente) |
| sorgente | — | «una vena d'acqua che esce dalla roccia e sparisce tra i sassi, fredda, viva» | letto; **accento**: l'acqua viva, l'unica di tutto il viaggio |
| cappella | — | senza tetto, l'altare spaccato, le panche ribaltate | letto, con un'eco lieve |
| valico | — | «il punto più alto della salita» | letto, il vento più forte |

**Letto di zona**: vento continuo sulle colline di pietra, raffiche sulla ginestra, spazio aperto e freddo, nessun insetto.

### Zona 7 · Il guado, il fratello

Il carattere: la fine. Un filo d'acqua morta, pietre bianche, poi il paese di casa vuoto: «nessuna voce, nessun cane. Solo il tuo
passo, e il vento che entra ed esce dalle finestre». Qui l'ambiente è quasi tutto ciò che c'è, e deve togliersi del tutto alla soglia.

| Luogo | Interno | Che cosa dice il testo | Proposta |
|---|---|---|---|
| guado | — | «un greto di pietre bianche, un filo d'acqua morta in mezzo», Cosimo | letto; **accento**: l'acqua bassa che quasi non scorre |
| strada | — | «nessuna voce, nessun cane», «il vento che entra ed esce dalle finestre» | letto; **accento**: il vento nelle finestre aperte, un'imposta |
| soglia | — | la porta socchiusa, «la mano ci torna da sola» | **silenzio**: l'ambiente sfuma, come la musica, e lascia il finale |

**Letto di zona**: un greto secco al pomeriggio, aria immobile, un filo d'acqua lontano, sassi; molto spoglio.

## Gli interni

Nove luoghi sono interni, già classificati per la musica: **stanza** (bar, casa, osteria, casotto), **serra**, **grotta**, **galleria**
(condotta, sottopasso) e **torre** (torre di presa). La proposta è la stessa della musica: dentro si sente **il letto della zona da
fuori**, più basso e senza acuti, con il filtro che si muove piano «come una porta che si chiude». Dove il testo lo chiede, un accento
proprio sopra (il fuoco dell'osteria, le gocce del sottopasso, il ferro della torre). Così non serve un giro per ogni interno.

## Gli accenti proposti

Nove giri d'accento, ognuno sopra il letto della sua zona, solo nel suo luogo:

1. **il pozzo** (z2): eco profonda, una goccia che cade lontano nel buio;
2. **la diga** (z3): il vento contro un muro di cemento altissimo, il ferro della pompa;
3. **il fondale** (z3): pozze salmastre ferme, il sale che crepita;
4. **il sottopasso** (z4, galleria): gocce in una pozza sotto una volta di cemento;
5. **la discesa** (z4): voci lontanissime, un paese che si annuncia;
6. **l'osteria** (z5, stanza): il fuoco di legna, un bicchiere, il banco;
7. **la sorgente** (z6): acqua viva che esce dalla roccia;
8. **il guado** (z7): un filo d'acqua bassa tra le pietre;
9. **la strada di Acquamorta** (z7): il vento che entra ed esce dalle finestre, un'imposta che batte.

Altri candidati, se si vuole di più: il cartello della stazione, i vetri della serra, la torre di presa, il casello, la radio della
porta, il mercato, i campanacci del pianoro.

## Come suonerebbe

- **Livello**: come il menu, intorno a −40 LUFS per il letto, gli accenti un poco sopra; tutto sotto la musica (−23 LUFS nei file, a
  −8 dB in partita) e sotto la voce. Sotto la voce del narratore scende anche l'ambiente.
- **Cambi**: cambiando luogo nella stessa zona il letto continua (non riparte), gli accenti entrano ed escono in 2–3 secondi; cambiando
  zona il letto si dà il cambio in dissolvenza, come la musica.
- **Fine**: alla soglia, ai finali e alla morte l'ambiente sfuma con la musica; uscendo dalla partita si spegne.
- **Il cursore**: un canale «ambiente» nel bus sonoro (`lib/suono.ts`) con il suo cursore nelle opzioni, accanto a musica, voce ed
  effetti; oppure gli ambienti restano sugli «effetti». L'ambiente del menu passerebbe al canale nuovo.
- **La licenza**: come gli effetti, fuori dalla licenza libera (`LICENSE-CONTENUTI.md`), finché non si decide la licenza ElevenLabs.
- **Il peso**: un giro stereo di 30 s pesa circa 320 KB; sedici giri sono circa 5 MB. Deciso il 2 dicembre: una cartella loro,
  `app/public/ambienti/`, col tetto di 8 MB in `collaudo/ambienti.py`; si caricano uno per volta.

## Il costo

| Che cosa | Giri | Prese | Crediti (100 a presa da 30 s) |
|---|---|---|---|
| letti di zona | 7 | 21 | 2.100 |
| accenti | 9 | 27 | 2.700 |
| **in tutto** | **16** | **48** | **circa 4.800** |

Il conto il 25 novembre 2026 aveva 116.031 crediti (piano da 22 dollari al mese); per gli effetti se ne sono spesi circa 915. Si può
cominciare da una zona sola (il letto e i suoi accenti: da 300 a 900 crediti) e decidere dopo averla sentita.

## Il percorso proposto

1. **Le scelte di Simone** a questionario: quanti giri (zone e accenti, solo zone, uno per luogo), gli interni, il cursore, da che
   zona cominciare.
2. **Una zona di prova**: il letto e i suoi accenti, tre prese ciascuno, una pagina d'ascolto in `effetti/master/`; Simone sceglie.
3. **Il motore**: `gioco/ambiente.ts` e l'aggancio in `ViaggiatorePlayer.tsx` accanto a `musica.vai`; il canale; i collaudi.
4. **La prova nel gioco desktop**, a volume basso; Simone giudica livelli e cambi.
5. **Le altre zone**, una per volta o tutte insieme, come decide lui.

**Dove siamo** (2 dicembre 2026, sera). Il percorso è cambiato per ordine di Simone, che non poteva stare al computer: «realizza
tutti i suoni ambientali che sai fare, solo una presa per ognuno, e poi trova il modo di farmeli sentire mixati con il resto dei
suoni registrando dei frammenti di gioco». Fatti tutti: i sette letti (Z1 scelto da Simone fra tre prese, gli altri una presa) e i
nove accenti (poi dieci), in `app/public/ambienti/` (16 giri, poi 17, 4,9 MB, `strumenti/ambienti.py`), suonati da `gioco/ambiente.ts` uno per volta
(decodificati, tutti insieme, avrebbero tenuto in memoria circa 200 MB). Il canale «ambiente» e il suo cursore ci sono, e l'ambiente
del menu ci passa.

**Il mix** (Simone, stesso giorno): «se la voce è 100, la musica deve essere 50 e i suoni ambientali 30», e il mix è nostro: i
cursori restano al 100% e servono a chi gioca. Letto come tre cursori sulla stessa misura: ogni giro si porta a −23 LUFS come
voce e musica (il `livello` dell'indice; le prese quasi silenziose non si alzano oltre +6 dB), poi la musica sta a 0,5 e l'ambiente a
0,3 della voce (la voce esce a 0,9 dal bus: musica 0,45, ambiente 0,27). Quando il narratore parla la musica scende ancora a metà e
l'ambiente a 0,6, come prima. Gli accenti stanno a 0,7 del letto, sopra di lui. Il menu d'avvio resta come l'ha approvato Simone il
1° dicembre.
**Deciso il 3 dicembre 2026**: il menu non segue la regola del mix e resta così. Simone: «se i volumi sono quelli che ho chiesto io
quando ho detto ok, allora è ok». Lo sono: l'alba a 0,13 e il brano a 1,5 come nella 1.44.0; dal 2 dicembre l'alba passa dal cursore
«ambiente» invece che dagli «effetti», e i due cursori partono tutti e due al 100%.

**L'ascolto**: `strumenti/registra-partita.cjs` rigioca nel gioco vero il percorso del finale A (`strumenti/percorso-ascolto.py`,
con le deviazioni per il fondale e il sottopasso) e registra un frammento per zona, immagine e suono della sola scheda del gioco:
`video/ascolto-z1-acquaviva.mp4` … `ascolto-z7-guado.mp4` (fuori da git).

**Il giudizio e i ritocchi** (Simone, stesso giorno, sui video): «le generazioni vanno molto molto bene. E questo è un punto approvato.
Ma dovresti fare una analisi di volume o spettroscopica. Ci sono alcuni suoni ambientali che andrebbero abbassati del 50% e altri di
molto meno». L'analisi la fa `strumenti/ambienti-analisi.py`: ogni giro col guadagno che ha nel gioco, accanto a un campione di 60
battute del doppiaggio e alla musica della sua zona. I LUFS (curva K) non bastano: a volumi bassi l'orecchio segue meglio la curva
A, e le prese piene di acuti (cicale, vento sulla pietra, acqua che scorre) a parità di LUFS si sentono di più e coprono le parole fra
1 e 4 kHz. Tre limiti: non più di −42 dBA; sotto la voce, almeno 12 dB sotto di lei fra 1 e 4 kHz; i 100 ms più forti non oltre
−28 dBA. Vale il più severo, mai oltre la metà (−6 dB). Ne vengono i `RITOCCHI` di `strumenti/ambienti.py`:

| giro | prima: dBA, distanza dalla voce | ritocco |
|---|---|---|
| colline (z6), guado (z7) | −36,7 e −36,2 dBA; a 5,8 e 5,6 dB dalla voce | **−6 dB, la metà** |
| sorgente, acqua del guado | −38,9 e −38,7 dBA; a 6,4 e 6,7 dB | **−5,5 dB** |
| piana (z2), statale (z4) | −38,7 e −39,3 dBA; a 9,1 e 9,0 dB | −3,5 e −3 dB |
| fondale, sottopasso | a 8,8 e 8,9 dB dalla voce (il sottopasso per le gocce, 16,5 dB sopra la media) | −3 dB |
| paese (z5), osteria | i picchi (una porta, un bicchiere: 19–20 dB sopra la media) | −2 dB |
| Acquaviva (z1), invaso (z3), discesa, strada | di poco | da −1,5 a −0,5 dB |
| pozzo, diga | già dentro | 0 |

Rifatto l'indice, l'analisi propone 0 per tutti: i letti stanno fra −47 e −42 dBA, almeno 11,6 dB sotto la voce. I frammenti sono
stati registrati di nuovo con questi livelli.

**Il secondo ascolto** (Simone, stesso giorno, luogo per luogo): «La Piazza, abbassa del 30%; Casa −25%; Bar −25%; Margine −25%; Il
Tratto −20%; La conca −15%», torre di presa, condotta, rampa, sottopasso, osteria, sorgente e grotta «ok», «il sentiero ok, forse
abbassa di 15%», «il valico abbassa 30%», «il guado abbassa 20%». Tre cose fatte:
- **il volume luogo per luogo**: la tabella `LUOGHI` di `gioco/ambiente.ts` moltiplica letto e accento nel luogo (0,7 vuol dire «il
  30% in meno» del volume, come «del 50%» era la metà: −6 dB); il letto resta lo stesso e cambia volume in un attimo, entrando;
- **le porte della piazzetta** («si sentono rumori di porte come se si fosse in interni»): nel letto del paese due porte sbattevano
  vicine e asciutte, 33–35 dB sopra il resto, a 15,3 e 22,6 secondi del giro. Tolte da `strumenti/ambienti.py` (`TAGLI`); il resto
  del letto, che la normalizzazione avrebbe alzato di 15 dB, resta al volume che Simone ha sentito (ritocco −17 dB);
- **un cane lontano alla porta del paese** («ci andrebbe un abbaio di cane in lontananza»): un accento nuovo, AC10, una presa (due
  gruppi di latrati e uno appena accennato in 30 secondi, con lunghe pause). È il primo cane del paese dei vivi: il censimento lo aveva
  lasciato fuori perché non facesse pensare a quello della serra; l'ha chiesto Simone.

Ora i giri sono 17 (5,2 MB). **Approvato** da Simone sui frammenti rifatti: «per ora è tutto approvato. Quindi va integrato».
