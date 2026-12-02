# 14 · Il censimento dei rumori di oggetti e azioni

> I rumori che il gioco fa quando qualcosa succede: un oggetto preso o posato, un sorso, l'acqua tirata su, un colpo, uno sparo.
> Scritto il 2 dicembre 2026, su richiesta di Simone: «dovremo fare i rumori dei singoli oggetti, quando vengono presi o maneggiati.
> Suoni anche delle azioni, ad esempio se ci sono spari, cazzotti, bastonate, il cane della location delle provviste… insomma devi
> censire anche questa roba». Letti i `prototipo/*.fav`, il catalogo degli oggetti ([`04-oggetti.md`](04-oggetti.md)) e quello che
> l'app sa dopo ogni comando. Vengono dopo i suoni dell'interfaccia ([`12-suoni.md`](12-suoni.md)) e gli ambienti
> ([`13-ambienti.md`](13-ambienti.md)).

## In breve

- **Due famiglie.** Gli **oggetti** (27 da prendere, più la tanica e il biglietto che si hanno in tasca dall'inizio): un rumore quando
  si prendono, quando si posano, quando passano di mano. Le **azioni**: bere, mangiare, tirare su l'acqua, la pompa, la grata, i
  baratti, e i tre scontri (il cane della serra, Vito al casello, Cosimo al guado).
- **Circa 60 rumori** in tutto: 27 per gli oggetti, una trentina per le azioni. Brevi (da mezzo secondo a quattro), quindi costano poco:
  circa **1.100 crediti** con tre prese ciascuno, la metà con una.
- **Si agganciano ai fatti, non alle frasi.** Dopo ogni comando l'app confronta lo stato di prima e di dopo (bisaccia, contatori,
  stati della storia: `StatoMondo` in `lib/favellaRuntime.ts`) e sa che cosa è successo: il coltello entrato in bisaccia, l'acqua
  salita di 5 al pozzo, la vita del cane scesa di 3, lo stato di Cosimo passato ad «abbattuto». Niente da cercare nel testo, quindi
  vale uguale in italiano e in inglese, e **il motore e i `.fav` non si toccano**.
- **Il testo non cambia.** Nessuna frase detta va riscritta: il doppiaggio resta com'è.
- Quattro decisioni per Simone, in fondo.

## Come si aggancia

Un modulo nuovo, `gioco/rumori.ts`, accanto a musica e ambiente: dopo ogni turno riceve il comando, lo stato di prima e quello di
dopo, e decide quali rumori suonare (di solito uno, al massimo due in fila). Sul canale **«effetti»** del bus sonoro, che ha già il
suo cursore. I file in una cartella loro, `app/public/rumori/`, decodificati all'avvio come gli effetti: sono piccoli (60 rumori
brevi, circa 1,5 MB in Opus).

| Che cosa cambia | Che cosa vuol dire | Rumore |
|---|---|---|
| un oggetto entra in bisaccia | l'hai preso | il suo, «preso» |
| un oggetto esce dalla bisaccia e resta nel luogo | l'hai posato | il suo, «posato» |
| un oggetto esce dalla bisaccia durante un dialogo | l'hai dato (Ciro, Vito) | il suo, «posato», sul banco |
| l'acqua scende dopo «bevi» | un sorso, due, tre | AZ01 |
| il cibo scende dopo «mangia» | una porzione, due, tre | AZ03 |
| l'acqua sale | dipende dal luogo: pozzo, diga, sorgente, un baratto | AZ04–AZ07 |
| la vita del cane, di Vito, scende | un colpo, con l'arma che hai | AZ15–AZ21 |
| la tua vita scende nella serra o al casello | il morso, il tubo di ferro | AZ14, AZ22 |
| uno stato cambia | la grata aperta, la pompa attiva, il cane abbattuto, Cosimo abbattuto… | il suo |

**Il rumore e la voce.** Il narratore legge la risposta a ogni comando. Il rumore viene prima, e la voce entra subito dopo, come in un
radiodramma: per i rumori brevi la voce aspetta il tempo del rumore (al massimo un secondo); per i pochi lunghi (lo sparo, il cane che
crolla) aspetta che il colpo sia passato e lascia la coda sotto di sé. Senza voce (cursore a zero) il rumore suona e basta. È la prima
delle decisioni in fondo.

## 1. Gli oggetti

Un rumore per oggetto, della sua materia: preso (sollevato, messo in bisaccia) e, se Simone lo vuole, posato (lo stesso rumore più
corto e più basso, o una presa sua). Tre oggetti hanno già un rumore nel gioco, fatto per il trailer: il biglietto, la busta (la
lettera), il libro (il registro); si possono riusare.

| N. | Oggetto | Dove | Materia, com'è nel testo | Prompt proposto |
|---|---|---|---|---|
| OG01 | mappa | Acquaviva, casa | carta piegata | A folded paper map picked up from a wooden shelf, dry paper rustle, close |
| OG02 | orologio | casa, cassetto | orologio da polso d'oro, fermo | A gold wristwatch lifted out of a wooden drawer, small metal strap clink, close |
| OG03 | coltello | casa, lavello | coltello da cucina | A kitchen knife picked up from a steel sink, blade scraping on metal, close |
| OG04 | filtro | relitto | calza di tela piena di carbone e sabbia | A cloth sock filled with charcoal and sand picked up, soft gritty crunch, close |
| OG05 | pastiglie | casotto | tubetto d'alluminio con le pastiglie | A small dented aluminium tube of tablets picked up, tablets rattling inside, close |
| OG06 | damigiana | casotto | vetro verde nella veste di paglia, vuota | An empty glass demijohn in a straw casing lifted, hollow glass knock, straw creak, close |
| OG07 | occhiali | relitto | occhiali da sole | A pair of sunglasses picked up and folded, light plastic click, close |
| OG08 | batteria | relitto | batteria d'auto, pesante | A heavy car battery lifted from a metal floor, dull plastic thud, effort, close |
| OG09 | diario | relitto | quaderno smangiato dall'umido | A small damp notebook picked up, soft limp pages flutter, close |
| OG10 | cristalli | fondale | sale grosso | Coarse salt crystals scooped up by hand, crisp crunchy grains, close |
| OG11 | borsa | torre di presa | borsa di tela militare | A canvas military bag picked up, heavy fabric rustle, buckle jingle, close |
| OG12 | stecca | piazzola | stecca di sigarette | A carton of cigarettes picked up, light cardboard rustle, close |
| OG13 | pistola | piazzola | pistola vera, pesante, scarica | A heavy pistol picked up from concrete, solid metal scrape, close |
| OG14 | cartucce | piazzola | cartucce di un altro calibro | A small box of cartridges picked up, metal rounds rattling, close |
| OG15 | giubbotto | piazzola | giubbotto di pelle screpolata | An old leather jacket picked up, leather creak, zipper jingle, close |
| OG16 | benzina | area di servizio | tanica di benzina mezza piena | A half-full metal jerrycan of petrol lifted, liquid sloshing inside, close |
| OG17 | chiave inglese | area di servizio | chiave inglese | A heavy steel wrench picked up from concrete, metal clank, close |
| OG18 | medicine | area di servizio | scatola da pronto soccorso | A cardboard first-aid box picked up, blister packs rattling inside, close |
| OG19 | lasciapassare | da Vito | la «carta di Vito» | A folded sheet of paper handed over and pocketed, short paper rustle, close |
| OG20 | registro | osteria | libro dei conti | (il rumore `libro` del trailer) |
| OG21 | giocattolo | cortile | cavalluccio di legno intagliato | A small carved wooden toy horse picked up from a stone windowsill, light wooden knock, close |
| OG22 | anello | cortile | fede d'oro, in un barattolo di gerani secchi | A thin gold ring picked out of a clay pot of dry geraniums, dry leaves rustle, tiny metal tink, close |
| OG23 | santino | cappella | santino di carta in una fessura del muro | A small paper holy card slid out of a crack in a stone wall, faint paper whisper, close |
| OG24 | coperta | cappella | coperta di lana grezza | A rough wool blanket picked up from a wooden bench, soft heavy fabric, close |
| OG25 | lettera | lascito di Onofrio | lettera mai spedita | (il rumore `busta` del trailer) |
| OG26 | fucile | lascito di Onofrio | fucile da caccia a due colpi, carico | A double-barrelled hunting shotgun picked up, wood and steel, faint mechanism rattle, close |
| OG27 | biglietto | in tasca | «Non è il caso di tornare.» | (il rumore `biglietto` del trailer, quando lo si legge o lo si mostra) |

**La tanica** non si prende e non si posa: suona quando si beve (AZ01) e quando si riempie (AZ04–AZ07).

## 2. Le azioni di tutti i giorni

| N. | Azione | Quando (dal testo) | Prompt proposto |
|---|---|---|---|
| AZ01 | bere | «Bevi a piccoli sorsi dalla tanica»; due sorsi, tre sorsi («finché la tanica non cambia suono») | Drinking water from a metal canister, one slow swallow, quiet, close (tre prese: un sorso, due, tre) |
| AZ02 | la tanica vuota | «Porti la tanica alle labbra: vuota. Solo il sapore del metallo caldo.» | An empty metal canister tipped up, hollow dry metal, no water, close |
| AZ03 | mangiare | «Mastichi piano. Non sa di niente» | Quiet chewing of dry bread, close, no voice |
| AZ04 | il pozzo | «Cali la tanica: risale mezza piena di acqua vera» | A metal canister lowered on a rope into a deep stone well, splash far below, rope pulled back up, water dripping |
| AZ05 | la pompa a stantuffo | il puzzle della diga e poi «Tiri lo stantuffo e lasci colare l'acqua nel filtro» | A rusty hand pump worked in long strokes, metal squeal, water gushing through cloth into a canister |
| AZ06 | la sorgente | «Metti la tanica sotto la vena […] La vena è sottile» | A thin trickle of spring water filling a metal canister slowly, outdoors, close |
| AZ07 | versare acqua | l'acqua lasciata a Rosaria, scambiata con Tore | Water poured from a canister into a clay jug, short, close |
| AZ08 | le conserve della serra | «Dalle casse prendi le conserve buone» | Tin cans clinking as they are taken out of a wooden crate, close |
| AZ09 | il banco di Ciro | ogni baratto: l'oggetto sul banco (il suo rumore «posato»), poi l'acqua (AZ07) o il cibo | A cloth bundle of food set down on a wooden market counter, close |
| AZ10 | la foto raddrizzata | «La raddrizzi con due dita. Il chiodo tiene.» | A small picture frame straightened on a wall, frame scraping on plaster, nail creak, close |
| AZ11 | la grata | «fai leva: cedono uno a uno, con uno stridìo. La grata si apre» | Rusty bolts forced with a wrench, screeching metal, an iron grate swinging open, echo of a concrete underpass |
| AZ12 | le medicine | «Apri la scatola, prendi quel che serve»; per Pasquale «in un dito d'acqua» | A cardboard medicine box opened, blister pack popping, close |
| AZ13 | il formaggio di Tore | «Taglia una fetta di pecorino duro e te la passa» | A knife cutting a slice of hard cheese on a wooden board, outdoors, close |

## 3. Gli scontri

Tre, tutti scritti dalla storia, tutti evitabili. Il testo è asciutto: i rumori lo seguono, una cosa per volta, senza musica d'azione.

### Il cane della serra (la piana)

| N. | Che cosa | Quando (dal testo) | Prompt proposto |
|---|---|---|---|
| AZ14 | il ringhio | entrando: «il muso basso, i denti scoperti. Un passo ancora, e morde.» | A thin starving dog growling low, teeth bared, inside a greenhouse, close |
| AZ15 | il morso | ogni turno, se resti: «Il cane ti azzanna il polpaccio.» | A dog lunging and biting, short snarl, cloth tearing, close |
| AZ16 | il colpo a mani nude | «Lo colpisci a mani nude. Ringhia, ti morde, non basta mai.» | A fist hitting a dog, dull thump, the dog snarls back, close |
| AZ17 | il coltello | «Tieni il cane a distanza con la lama e affondi quando si lancia.» | A knife thrust at a lunging dog, quick swish, a short yelp, close |
| AZ18 | il cane crolla | «Il cane crolla su un fianco con un guaìto e resta giù.» | A dog's last whimper, a light body falling on dry dirt, then silence |
| AZ19 | il boccone gettato | «Strappi un boccone e lo lanci lontano tra i filari. Il cane scatta dietro l'odore e sparisce.» | A scrap of food tossed, a dog's paws scrambling away through dry plants, fading |

### Vito al casello (la statale)

| N. | Che cosa | Quando (dal testo) | Prompt proposto |
|---|---|---|---|
| AZ20 | il cazzotto | «Lo colpisci a mani nude: è come picchiare un muro che picchia a sua volta.» | A bare fist punching a big man in the chest, heavy dull thud, a grunt, outdoors |
| AZ21 | la chiave inglese | «Cali la chiave inglese di traverso. Vito incassa, ringhia» | A heavy steel wrench striking a man's shoulder, blunt hit, a growl, outdoors |
| AZ22 | il coltello | «Affondi il coltello dove puoi. Lui è grosso e non molla.» | A knife stab through thick clothes, short and dull, a man's grunt |
| AZ23 | il tubo di ferro | ogni turno, se lo scontro va avanti: «Vito cala il tubo di ferro. Senti le costole protestare.» | An iron pipe swung and hitting ribs, heavy blunt impact, a sharp breath |
| AZ24 | Vito a terra | «Vito arretra contro la sbarra, la schiena che scivola giù.» | A heavy man sliding down against a metal barrier, cloth on metal, a long breath |
| AZ25 | la pistola puntata | il bluff: «Tiri fuori la pistola e gliela punti in faccia.» | A heavy pistol drawn from a jacket, metal on cloth, close |
| AZ26 | la sbarra | il casello si apre (pagato, convinto, col bluff, battuto) | An old metal toll barrier lifted by hand, creaking hinge, outdoors |

### Cosimo al guado

| N. | Che cosa | Quando (dal testo) | Prompt proposto |
|---|---|---|---|
| AZ27 | lo sparo | «Il colpo parte e copre il rumore del greto. Poi solo il vento» | One shotgun blast in a wide dry riverbed, long echo off the stones, then only wind |
| AZ28 | il clic a vuoto | «Gli punti contro la pistola e premi il grilletto. Un clic secco, e niente.» | An unloaded pistol trigger pulled, a single dry click, silence, outdoors |
| AZ29 | a mani nude | «A mani nude non concludi niente, e lui non alza un dito […] col fiato rotto» | Muffled blows on a man who does not fight back, heavy breathing, outdoors |
| AZ30 | Cosimo scarica il fucile | «lo raccoglie e lo apre. Si mette le due cartucce in tasca, una alla volta.» | A double-barrelled shotgun broken open, two shells pulled out one at a time, close |

**Lo sparo.** È il momento più forte del gioco, e il testo dice già come suona: il colpo copre il greto, «poi solo il vento». Si
propone che sia l'unico rumore che tocca anche l'ambiente: con lo sparo il letto del guado si spegne e resta il vento delle colline,
finché non si lascia il guado.

## 4. Che cosa resta fuori (proposta)

- **I passi** fra un luogo e l'altro: il gioco si sposta di luogo in luogo, non di passo in passo, e la musica e l'ambiente cambiano
  già; sessanta passi a partita sarebbero rumore. Se Simone li vuole, ci sono già quattro terreni del trailer (asfalto, crosta, sale,
  sassi).
- **Il corpo**: la gola, lo stomaco che brontola, il tremore della sete. Il testo li dice e il narratore li legge; un suono sopra
  rischia di diventare un allarme da videogioco.
- **Esaminare** un oggetto: si esamina spesso, e lo stesso rumore cento volte stanca.
- **La soglia** («Spingi la porta, cede»): lì comincia la sequenza finale, che ha la sua musica e la sua regia
  ([`11-sequenza-finale.md`](11-sequenza-finale.md)).
- **Peppe** che divide un boccone o beve un sorso: succede a caso, mentre si fa altro.

## 5. Numeri

- **Rumori**: 24 oggetti nuovi (3 si riusano), 30 azioni (AZ01 con tre varianti): **circa 56 generazioni distinte**.
- **Costo**: a 3,33 crediti per secondo, un rumore di due secondi costa circa 7 crediti; con tre prese circa 20. In tutto
  **circa 1.100 crediti** con tre prese, **circa 400** con una.
- **Peso**: circa 1,5 MB in Opus, nel gioco; i master in `effetti/master/`, fuori da git (M18 del registro).
- **Livelli**: misurati come gli ambienti (`strumenti/ambienti-analisi.py`, da allargare ai rumori): un rumore non passa la voce,
  sta sopra l'ambiente; i colpi e lo sparo con il loro picco, non con la media.

## 6. Le decisioni per Simone

1. **Il rumore e la voce**: prima il rumore e poi la voce (proposta), oppure insieme, col rumore sotto la voce.
2. **Gli oggetti**: quando suonano. Presi, posati e dati (proposta); solo presi; anche quando si esaminano.
3. **Gli scontri**: veri ma asciutti, come li dice il testo (proposta); attutiti, lontani; solo i colpi, senza la voce del cane né
   lamenti.
4. **Le prese**: tre per rumore e scelgo io, con l'analisi (proposta); una sola, come gli ambienti; tre e sceglie Simone su una
   pagina d'ascolto.

**Le risposte di Simone** (questionario, 2 dicembre 2026, sera): tutte e quattro le proposte.
1. **Prima il rumore**, poi la voce.
2. Gli oggetti suonano **presi, posati e dati**.
3. Gli scontri **veri ma asciutti**, come li dice il testo.
4. **Tre prese per rumore, sceglie Claude** con l'analisi, poi frammenti di partita registrati per l'ascolto di Simone.

**Dove siamo** (2 dicembre 2026, notte): generati i 56 rumori, tre prese ciascuno (168 MP3 in `effetti/master/`, 1.320 crediti:
meno della stima, perché molti durano meno di quanto si pensava), scelte le prese con `strumenti/rumori-analisi.py` e gli spettrogrammi
(a mano due: la chiave inglese su Vito senza la risonanza lunga, AZ21_2, e un clic solo della pistola scarica, AZ28_1), fatti i 59
Opus di `app/public/rumori/` (`strumenti/rumori.py`) e messi in partita (`app/src/gioco/rumori.ts`, che sceglie dai cambi di stato;
`ViaggiatorePlayer.tsx`, che fa aspettare la voce finché il rumore non è passato, al più un secondo, 2,2 per lo sparo e i due crolli).
Provati con partite vere (`app/scripts/rumori-node.mjs` sulle scene di `collaudo/rumori-scene.py`) e registrati in frammenti di
partita per l'ascolto di Simone (`video/rumori-*.mp4`, `strumenti/percorso-ascolto.py --rumori`).

**Approvati** da Simone il 2 dicembre 2026, sera, dopo l'ascolto dei frammenti: «Per il livello produttivo di questo gioco io credo
che abbiamo fatto un capolavoro. Poi magari faremo aggiustamenti sentendo pareri esterni ma per ora è tutto ok». Rilasciati nella 1.45.0.
