# Gli effetti sonori generati con ElevenLabs

Gli effetti sonori del censimento ([`pre-produzione/12-suoni.md`](../pre-produzione/12-suoni.md)) generati il 25 novembre 2026
con ElevenLabs Sound Effects v3, dal connettore, su richiesta di Simone. **Sono nel gioco dalla stessa sera**: 27 effetti, 81 file
Opus in [`app/public/effetti/`](../app/public/effetti/) (306 KB), suonati dai loghi, dal trailer e dalla mappa; dal 1° dicembre 2026 anche l'ambiente del menu d'avvio, in stereo (`ambiente-alba`, 316 KB), al posto dei rumori
sintetici (`app/src/lib/effetti.ts`). Le parti intonate (bip, campane, arpa, accordi), i suoni che il trailer fa solo senza il brano
e il trofeo restano sintetici. Se gli effetti mancano, il gioco suona i sintetici di prima.

**Gli ambienti della partita** (2 dicembre 2026) vengono dalle stesse generazioni ma stanno in una cartella loro,
[`app/public/ambienti/`](../app/public/ambienti/): sette letti di zona e dieci accenti di luogo, 17 giri stereo da 30 secondi
(5,2 MB), scritti da `strumenti/ambienti.py` e suonati da `app/src/gioco/ambiente.ts`, uno per volta, quando servono (gli effetti
invece si decodificano tutti all'avvio). Censimento e scelte in [`pre-produzione/13-ambienti.md`](../pre-produzione/13-ambienti.md);
li controlla `collaudo/ambienti.py`. I livelli: misurati a −23 LUFS e poi ritoccati sull'analisi di `strumenti/ambienti-analisi.py`.

- **I master** (`effetti/master/`, 280 MP3 a 44,1 kHz stereo, 25 MB) stanno **fuori da git**, come quelli del doppiaggio: dove sono e
  che copie hanno lo dice [`sviluppo/REGISTRO.md`](../sviluppo/REGISTRO.md) (M18). Nella stessa cartella c'è `ascolta.html`, una
  pagina per ascoltarli tutti, divisi per suono, `ascolta-secca.html`, le prese vecchie e nuove dei passi della Secca, `ascolta-menu.html`, le tre prese dell'ambiente del menu, e `ascolta-acquaviva.html`, le tre del letto di Acquaviva.
- **Come si rifanno**: `python strumenti/effetti.py` (dai master scelti agli Opus e all'indice: taglio, colpi singoli dalle
  sequenze, livello) e, col server di sviluppo acceso, `desktop\node_modules\.bin\electron strumenti\effetti-livelli.cjs` (i
  livelli nel gioco: ogni effetto con la stessa energia del sintetico che sostituisce, misurata offline). Li controlla
  `collaudo/effetti.py`, nella CI.
- **Sul conto ElevenLabs** stanno nel flusso «Il Viaggiatore — effetti sonori» (`sOtfNDpviUp3irKuSxHr`).
- **La licenza** non è ancora decisa: finché non si legge nei termini di ElevenLabs che cosa permette il piano di Simone, valgono come
  le voci ElevenLabs, escluse dalla licenza libera (`LICENSE-CONTENUTI.md`).
- **Il costo**: 87 generazioni il 25 novembre 2026, **circa 555 crediti**, 6 il 1° dicembre (T05e, 60 crediti; A01, 300) e 18 il 2 dicembre (Z1, tre prese, 300; gli altri sei letti e i nove accenti, una
presa ciascuno, 1.500; poi il cane lontano, AC10, 100; poi i 56 rumori di oggetti e azioni, tre prese ciascuno, 1.320) (3,33 crediti per secondo generato: da 1,7 per mezzo secondo a 20 per sei
  secondi), sommati dai costi che il connettore dà per ogni generazione. Il preventivo del connettore ne diceva 2.354: era molto
  più alto del vero.

## Le prese scelte

Simone ha lasciato la scelta a Claude («scegli tu, alcuni sono proprio impercettibili e altri molto simili»). Ogni presa è stata
misurata (picco, energia della parte attiva, durata del suono vero, colpi, timbro, somiglianza con le altre prese dello stesso suono):
fra prese simili vince la più piena; dove servono varianti, le più diverse; dalle sequenze, i colpi più puliti, portati tutti alla
stessa energia. Poi ogni effetto è stato livellato al picco di −1,5 dBFS: niente resta impercettibile, e il livello nel gioco lo dà il
codice.

| Effetto nel gioco | File | Dalle prese |
|---|---|---|
| `tv-acceso`, `ronzio` | 1, 1 | L01_3; L02_1 (più ronzio che fruscio) |
| `schermo`, `testina`, `zip`, `colpo` | 1 ciascuno | L03_2; L05_3 (l'unica lunga quanto la corsa); L08_1; L09_1 (il più grave) |
| `riflesso` | 2 | L13_3 per Runtime, L13_2 per FAVELLA |
| `spegne`, `punto`, `scintilla`, `libro`, `penna` | 1 ciascuno | L14_1; L15_1; L16_3; L18_2; L21_3 |
| `pagina`, `soffio-lettera` | 3, 2 | L19_2, L19_3, L19_1; L23_2, L23_1 |
| `tic`, `tasto-motto` | 6, 8 | colpi singoli da L07_1 e L07_2; da L25_1, L25_3, L25_2 |
| `busta`, `biglietto`, `timbro`, `soffio` | 3, 1, 1, 2 | T01a_1–3; T01b_3; T03_3; T04_3 e T04_1 |
| `tasto` | 8 | colpi singoli da T02_2, T02_3, T02_1 |
| `passo-asfalto`, `passo-crosta`, `passo-sale`, `passo-sassi` | 8 ciascuno | colpi singoli dalle tre prese di T05a, T05e, T05c, T05d (la crosta dal 1° dicembre 2026: le prese T05b sembravano a Simone «zoccoli di cavallo su sampietrino») |
| `carta-apre`, `carta-chiude` | 1, 1 | M01_3; M02_2 |
| `ambiente-alba` | 1 (stereo, in tondo) | A01_3, scelta da Simone il 1° dicembre 2026 (sotto il menu d'avvio) |

Il trofeo (G01) **non** è entrato: è una nota precisa (un Mi), e le tre prese sono soffi «da flauto» senza un'altezza sicura.

## I master

Il nome è il numero del censimento e la presa: `T05a_2.mp3` è la seconda presa di T05a. Durata in secondi.

| Suono | Prese | Durata | Prompt |
|---|---|---|---|
| L01 · il televisore che si accende | 3 | 1,2 | Old CRT television switching on, low thump, static discharge, faint high-pitched tube whine |
| L02 · il ronzio del tubo (in giro) | 4 | 5,0 | CRT television hum, steady 50 Hz mains buzz, faint high hiss, close-mic |
| L03 · lo schermo che si apre | 4 | 0,6 | Short airy whoosh rising in pitch, soft electronic swell |
| L05 · la corsa della testina | 3 | 1,0 | Tape head scanning across, soft rising mechanical whir, electronic hiss |
| L07 · i ticchettii di MULTIMEDIA (da tagliare) | 3 | 2,0 | Rapid tiny digital ticks, dry data clicks, close-mic, evenly spaced |
| L08 · il triangolo che si chiude | 4 | 0,5 | Fast zipper-like rising swipe, bright synthetic zip |
| L09 · il colpo | 3 | 0,7 | Deep punchy kick drum hit with short click, tight, dry |
| L13 · il riflesso (anche L27) | 3 | 0,8 | Soft shimmering airy sweep, glassy high sparkle, gentle |
| L14 · lo spegnimento | 3 | 0,6 | Old television switching off, quick descending electronic zap collapsing to silence |
| L15 · il punto che si spegne | 3 | 0,5 | Small soft low thump with a tiny high click |
| L16 · la scintilla della gemma | 3 | 1,0 | Tiny magical sparkle, bright crystalline glint, soft airy shimmer |
| L18 · il libro che si apre | 3 | 0,8 | Heavy old book opening on a wooden desk, soft thud, papery breath |
| L19 · la pagina | 3 | 0,5 | Single page turning, quick dry paper flick, close-mic |
| L21 · le graffe che si scrivono | 3 | 0,9 | Quick pen stroke on paper, light scratchy swoosh |
| L23 · il soffio per lettera | 3 | 0,5 | Short soft breathy whoosh, low and gentle |
| L25 · i tasti del motto (da tagliare) | 3 | 4,0 | Soft vintage keyboard typing, individual key presses with a few spacebar presses, close-mic |
| T01a · la busta che cade | 3 | 0,5 | Envelope dropping onto a wooden table, soft paper slap |
| T01b · il biglietto che si posa | 3 | 0,5 | Stiff card placed on paper, light papery tap |
| T02 · i tasti del biglietto (da tagliare) | 3 | 3,0 | Soft muted typewriter key strikes, steady quick rhythm, close-mic |
| T03 · il timbro | 3 | 0,6 | Rubber stamp pressed hard on paper on a wooden desk, dull thump |
| T04 · il soffio di passaggio | 3 | 0,8 | Soft whoosh transition, airy, rising |
| T05a · i passi sull'asfalto (da tagliare) | 3 | 6,0 | Slow footsteps of one man walking on dry cracked asphalt, leather boots, steady pace, close |
| T05b · i passi sulla crosta (da tagliare) | 3 | 6,0 | Slow footsteps of one man walking on dry cracked mud crust, crunchy snaps, steady pace, close |
| T05e · i passi sulla terra secca, più sordi (da tagliare; 1° dicembre 2026, al posto di T05b) | 3 | 6,0 | Slow footsteps of one man in soft worn rubber-soled shoes walking on dry dusty earth, dull muffled thuds, crumbling dry soil and fine grit under the sole, soft scuff, steady pace, outdoors, close |
| T05c · i passi sul sale (da tagliare) | 3 | 6,0 | Slow footsteps of one man crunching across a dry salt flat, soft granular crush, steady pace, close |
| T05d · i passi sui sassi (da tagliare) | 3 | 6,0 | Slow footsteps of one man walking on loose dry river pebbles, stones clicking, steady pace, close |
| M01 · la carta che si spiega | 3 | 1,0 | Unfolding a large old paper map, crisp crackling folds, soft settle on a table |
| M02 · la carta che si ripiega | 3 | 0,5 | Quickly folding a paper map, short crisp rustle |
| A01 · l'alba sulla provinciale, sotto il menu (in giro continuo; 1° dicembre 2026) | 3 | 30,0 | Quiet dawn ambience on an empty country road across a parched dry plain: soft steady breeze over warm asphalt and dry grass, a few distant crickets, a faint wire humming in the wind, very still and wide, no traffic, no voices, no music |
| Z1 · il letto di Acquaviva (in giro continuo; 2 dicembre 2026; scelta Z1_1) | 3 | 30,0 | Quiet ambience of a half-empty small southern town in the dry morning: still warm air, a light breeze moving between shuttered houses, a loose metal shutter faintly rattling far away, a distant dry wind from the open plain beyond the houses, very sparse and calm, no voices, no traffic, no music |
| Z2 · il letto della piana (in giro; 2 dicembre 2026, una presa) | 1 | 30,0 | Hot summer afternoon ambience on an arid open plain in southern Italy: distant shrill cicadas, shimmering heat, dry grass stalks rustling in a faint hot breeze, wide open empty space, no voices, no traffic, no music |
| Z3 · il letto dell'invaso morto | 1 | 30,0 | Ambience of an immense empty dried salt lakebed: a very faint uniform wind, almost silence, vast open emptiness, occasional tiny crackles of drying cracked earth, no insects, no birds, no voices, no music |
| Z4 · il letto della statale | 1 | 30,0 | Wind over an abandoned highway: air humming softly through metal guardrails, a loose sheet of metal faintly vibrating in the distance, wide empty asphalt, no engines, no traffic, no voices, no music |
| Z5 · il letto del paese | 1 | 30,0 | Quiet small southern Italian village in the mid-morning: distant indistinct voices of a few people, a wooden door closing far away, occasional footsteps on stone, a faint tool tapping, calm and sparse, no birds, no dogs, no traffic, no music |
| Z6 · il letto delle colline | 1 | 30,0 | Continuous wind over bare rocky hills: steady cool wind with soft gusts through broom shrubs, wide open cold space, no insects, no birds, no voices, no music |
| Z7 · il letto del guado | 1 | 30,0 | A dry riverbed in the still afternoon: motionless air, a thin trickle of water far away among stones, an occasional small pebble shifting, very sparse and bare, no birds, no voices, no music |
| AC1 · l'accento del pozzo | 1 | 30,0 | At the mouth of a deep dry stone well: deep hollow echo, an occasional single water drop falling far below in the dark, resonant silence, no voices, no music |
| AC2 · l'accento della diga | 1 | 30,0 | Wind blowing against a huge tall concrete dam wall, deep hollow gusts, an occasional creak and clank of an old rusty iron pump, no voices, no music |
| AC3 · l'accento del fondale | 1 | 30,0 | Still brackish pools on a dried salt lakebed: faint crackling and fizzing of salt crust, tiny occasional drips in shallow stagnant water, very quiet, no voices, no music |
| AC4 · l'accento del sottopasso | 1 | 30,0 | Water drops falling into a puddle under a concrete underpass vault, irregular drips with a short concrete echo, damp and quiet, no traffic, no voices, no music |
| AC5 · l'accento della discesa | 1 | 30,0 | A small village heard from far away on a hillside road: very faint distant voices, a far-off door, a faint murmur of life carried by the wind, mostly soft wind, no music |
| AC6 · l'accento dell'osteria | 1 | 30,0 | Inside a small rustic tavern: a wood fire crackling in a hearth, an occasional glass set down on a wooden counter, a chair creaking, quiet room tone, no speech, no music |
| AC7 · l'accento della sorgente | 1 | 30,0 | Clear spring water flowing out of a rock: a steady small stream of fresh water trickling and splashing onto stones, close and clean, no voices, no music |
| AC8 · l'accento del guado | 1 | 30,0 | Shallow water flowing gently between stones at a river ford, low gentle babbling, close, no voices, no music |
| AC9 · l'accento della strada di Acquamorta | 1 | 30,0 | Wind entering and leaving the empty windows of abandoned houses along a deserted village street, a loose wooden shutter banging irregularly, hollow and desolate, no voices, no music |
| AC10 · il cane lontano alla porta del paese (chiesto da Simone dopo l'ascolto) | 1 | 30,0 | A single dog barking far away across a quiet southern Italian village at midday, heard from outdoors at the village gate: a few distant, faint barks with long pauses of near silence between them, open air, soft wind, no music, no voices, no nearby sounds |
| G01 · il trofeo (prova) | 3 | 2,0 | Single soft breathy flute note, gentle, warm, short |

Tutti con `prompt_influence` 0,5; L02, A01, Z1–Z7 e AC1–AC10 col giro continuo (`loop`). Le parti intonate del censimento (bip, campane, arpa, accordi) e i
suoni che il trailer fa solo senza il brano (rintocchi, tonfi, vento, bordone) non sono stati generati, di proposito.

## I rumori di oggetti e azioni (2 dicembre 2026)

Censimento e decisioni di Simone in [`pre-produzione/14-oggetti-e-azioni.md`](../pre-produzione/14-oggetti-e-azioni.md); nel gioco
`app/public/rumori/` (59 Opus mono e `indice.json`, 0,8 MB), suonati da `app/src/gioco/rumori.ts` sui cambi di stato della partita.
Si rifanno con `python strumenti/rumori.py` (presa scelta, silenzio tolto, picco a −1,5 dBFS, livello dal picco momentaneo per
famiglia: oggetti −30, azioni −28, colpi −25, sparo −21 LUFS); le prese si confrontano con `python strumenti/rumori-analisi.py`.
Li controlla `collaudo/rumori.py`, le scelte turno per turno `app/scripts/rumori-node.mjs`, nella CI. Tre prese per ciascuno
(`<codice>_{1,2,3}.mp3`, 168 file, 9,4 MB), con `prompt_influence` 0,5 e senza giro continuo; tre rumori non si sono generati
perché ci sono già fra gli effetti del trailer: il registro (OG20, `libro-1.opus`), la lettera (OG25, `busta-1.opus`), il biglietto
(OG27, `biglietto-1.opus`).

| Codice · nel gioco | Presa scelta | Secondi | Prompt |
|---|---|---|---|
| OG01 · `mappa` | 2 | 1,5 | A folded paper map picked up from a wooden shelf, dry paper rustle, close |
| OG02 · `orologio` | 1 | 1,5 | A gold wristwatch lifted out of a wooden drawer, small metal strap clink, close |
| OG03 · `coltello` | 1 | 1,5 | A kitchen knife picked up from a steel sink, blade scraping on metal, close |
| OG04 · `filtro` | 3 | 1,5 | A cloth sock filled with charcoal and sand picked up, soft gritty crunch, close |
| OG05 · `pastiglie` | 2 | 1,5 | A small dented aluminium tube of tablets picked up, tablets rattling inside, close |
| OG06 · `damigiana` | 1 | 2,0 | An empty glass demijohn in a straw casing lifted, hollow glass knock, straw creak, close |
| OG07 · `occhiali` | 3 | 1,5 | A pair of sunglasses picked up and folded, light plastic click, close |
| OG08 · `batteria` | 1 | 2,0 | A heavy car battery lifted from a metal floor, dull plastic thud, effort, close |
| OG09 · `diario` | 3 | 1,5 | A small damp notebook picked up, soft limp pages flutter, close |
| OG10 · `cristalli` | 3 | 1,5 | Coarse salt crystals scooped up by hand, crisp crunchy grains, close |
| OG11 · `borsa` | 2 | 1,5 | A canvas military bag picked up, heavy fabric rustle, buckle jingle, close |
| OG12 · `stecca` | 2 | 1,5 | A carton of cigarettes picked up, light cardboard rustle, close |
| OG13 · `pistola` | 3 | 1,5 | A heavy pistol picked up from concrete, solid metal scrape, close |
| OG14 · `cartucce` | 3 | 1,5 | A small box of cartridges picked up, metal rounds rattling, close |
| OG15 · `giubbotto` | 1 | 1,5 | An old leather jacket picked up, leather creak, zipper jingle, close |
| OG16 · `benzina` | 1 | 2,0 | A half-full metal jerrycan of petrol lifted, liquid sloshing inside, close |
| OG17 · `chiave-inglese` | 3 | 1,5 | A heavy steel wrench picked up from concrete, metal clank, close |
| OG18 · `medicine` | 3 | 1,5 | A cardboard first-aid box picked up, blister packs rattling inside, close |
| OG19 · `lasciapassare` | 1 | 1,5 | A folded sheet of paper handed over and pocketed, short paper rustle, close |
| OG21 · `giocattolo` | 2 | 1,5 | A small carved wooden toy horse picked up from a stone windowsill, light wooden knock, close |
| OG22 · `anello` | 2 | 2,0 | A thin gold ring picked out of a clay pot of dry geraniums, dry leaves rustle, tiny metal tink, close |
| OG23 · `santino` | 2 | 1,5 | A small paper holy card slid out of a crack in a stone wall, faint paper whisper, close |
| OG24 · `coperta` | 3 | 1,5 | A rough wool blanket picked up from a wooden bench, soft heavy fabric, close |
| OG26 · `fucile` | 2 | 2,0 | A double-barrelled hunting shotgun picked up, wood and steel, faint mechanism rattle, close |
| AZ01a · `bevi-1` | 2 | 2,0 | Drinking water from a metal canister, one slow swallow, quiet, close |
| AZ01b · `bevi-2` | 2 | 3,5 | Drinking water from a metal canister, two slow swallows, quiet, close |
| AZ01c · `bevi-3` | 3 | 5,0 | Drinking water from a metal canister, several long swallows until the canister sounds hollow, quiet, close |
| AZ02 · `tanica-vuota` | 3 | 1,5 | An empty metal canister tipped up, hollow dry metal, no water, close |
| AZ03 · `mangia` | 1 | 3 | Quiet chewing of dry bread, close, no voice |
| AZ04 · `pozzo` | 1 | 6 | A metal canister lowered on a rope into a deep stone well, splash far below, rope pulled back up, water dripping |
| AZ05 · `pompa` | 1 | 6 | A rusty hand pump worked in long strokes, metal squeal, water gushing through cloth into a canister |
| AZ06 · `sorgente` | 1 | 6 | A thin trickle of spring water filling a metal canister slowly, outdoors, close |
| AZ07 · `versa` | 1 | 2,5 | Water poured from a canister into a clay jug, short, close |
| AZ08 · `conserve` | 2 | 2,5 | Tin cans clinking as they are taken out of a wooden crate, close |
| AZ09 · `banco` | 1 | 1,5 | A cloth bundle of food set down on a wooden market counter, close |
| AZ10 · `foto` | 3 | 2 | A small picture frame straightened on a wall, frame scraping on plaster, nail creak, close |
| AZ11 · `grata` | 1 | 5 | Rusty bolts forced with a wrench, screeching metal, an iron grate swinging open, echo of a concrete underpass |
| AZ12 · `medicine-apre` | 2 | 2,5 | A cardboard medicine box opened, blister pack popping, close |
| AZ13 · `formaggio` | 2 | 2,5 | A knife cutting a slice of hard cheese on a wooden board, outdoors, close |
| AZ14 · `ringhio` | 1 | 3 | A thin starving dog growling low, teeth bared, inside a greenhouse, close |
| AZ15 · `morso` | 1 | 1,5 | A dog lunging and biting, short snarl, cloth tearing, close |
| AZ16 · `cane-pugno` | 1 | 1,5 | A fist hitting a dog, dull thump, the dog snarls back, close |
| AZ17 · `cane-coltello` | 3 | 1,5 | A knife thrust at a lunging dog, quick swish, a short yelp, close |
| AZ18 · `cane-crolla` | 3 | 3 | A dog's last whimper, a light body falling on dry dirt, then silence |
| AZ19 · `cane-scappa` | 3 | 3 | A scrap of food tossed, a dog's paws scrambling away through dry plants, fading |
| AZ20 · `pugno` | 3 | 1,5 | A bare fist punching a big man in the chest, heavy dull thud, a grunt, outdoors |
| AZ21 · `vito-chiave` | 2 | 1,5 | A heavy steel wrench striking a man's shoulder, blunt hit, a growl, outdoors |
| AZ22 · `vito-coltello` | 1 | 1,5 | A knife stab through thick clothes, short and dull, a man's grunt |
| AZ23 · `tubo` | 1 | 1,5 | An iron pipe swung and hitting ribs, heavy blunt impact, a sharp breath |
| AZ24 · `vito-crolla` | 3 | 3 | A heavy man sliding down against a metal barrier, cloth on metal, a long breath |
| AZ25 · `pistola-fuori` | 1 | 1,5 | A heavy pistol drawn from a jacket, metal on cloth, close |
| AZ26 · `sbarra` | 2 | 3 | An old metal toll barrier lifted by hand, creaking hinge, outdoors |
| AZ27 · `sparo` | 3 | 6 | One shotgun blast in a wide dry riverbed, long echo off the stones, then only wind |
| AZ28 · `clic` | 1 | 1,5 | An unloaded pistol trigger pulled, a single dry click, silence, outdoors |
| AZ29 · `cosimo-mani` | 1 | 3 | Muffled blows on a man who does not fight back, heavy breathing, outdoors |
| AZ30 · `fucile-aperto` | 2 | 4 | A double-barrelled shotgun broken open, two shells pulled out one at a time, close |

## Le misure all'arrivo

I picchi vanno da −1,3 dB (T03_3) a −44 dB (L01_2): i suoni vanno livellati prima di entrare nel gioco. Molto bassi: L01 (−36 ÷ −44),
L02 (−33 ÷ −40), L15_2, L21_1, L23_1 e L23_3 (sotto i −28). Le misure si rifanno con `ffmpeg -af volumedetect`.
