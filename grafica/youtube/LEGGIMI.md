# Il Viaggiatore su YouTube: i due trailer

I testi da incollare su YouTube Studio per i due video del trailer (1.46.0, 3 dicembre 2026): uno in italiano e uno in inglese.
Ogni blocco fra le righe di codice si copia così com'è. Dati e frasi vengono dalla descrizione per itch.io (`grafica/itch/descrizione.html`)
e dai titoli di coda (`app/src/finale/crediti.ts`): se cambiano lì, si cambiano anche qui.

| | Italiano | Inglese |
|---|---|---|
| Video da caricare | `video/il-viaggiatore-intro.mp4` (1080p, 88 MB) | `video/il-viaggiatore-intro-en.mp4` (1080p, 91 MB) |
| Copertina | `grafica/youtube/il-viaggiatore-youtube-it.jpg` | `grafica/youtube/il-viaggiatore-youtube-en.jpg` |
| **Pubblicato** (3 dicembre 2026, canale Runtime Radio) | <https://www.youtube.com/watch?v=gP0bcxNUTSs> | <https://www.youtube.com/watch?v=tb6fwlK9e4g> |

I video stanno fuori da git (registro, M03); le copertine (1280×720, JPEG, 0,3 MB) le fa `strumenti/locandine.cjs --formati youtube,youtube-en
--uscita grafica/youtube`.

---

## Il trailer in italiano

**Titolo** (64 caratteri; YouTube ne accetta 100)

```
Il Viaggiatore – Trailer ufficiale | Avventura testuale gratuita
```

**Descrizione**

```
Un uomo torna a casa. A piedi. Attraverso una terra che l'acqua ha svuotato.
Il Viaggiatore è un'avventura testuale di sopravvivenza e cammino, gratuita, doppiata per intero in italiano e in inglese.

▶ Gioca nel browser, senza installare niente: https://pitz72.github.io/il-viaggiatore-favella/
⬇ Scarica per Windows e Linux: https://github.com/Pitz72/il-viaggiatore-favella/releases/latest

Le lettere di tua moglie hanno smesso di arrivare. L'ultimo biglietto, in stampatello e senza firma, dice soltanto: «Non è il caso di tornare.» Torni lo stesso.
Sette tappe fino a casa, da Acquaviva ad Acquamorta, lungo un sud rimasto senz'acqua. La sete detta il passo, l'acqua è la moneta e ogni scelta pesa: chi aiuti, che cosa dai via, quando alzi le mani. E al guado, ad aspettarti, tuo fratello.

7 tappe · 39 luoghi · 14 personaggi · 6 finali
Circa un'ora di parlato · una musica per ogni zona · trenta trofei · alta accessibilità

Capitoli
0:00 Le lettere
0:17 La Secca
0:33 La mappa
0:49 Cinque modi di restare
0:59 Il guado e le regole
1:17 Il gioco

Il gioco è scritto in FAVELLA 1, un linguaggio di programmazione in italiano naturale sviluppato da Simone Pizzi, open source: https://github.com/Pitz72/FAVELLA1
È nato come demo di FAVELLA 1 ed è stato realizzato con un importante ausilio dei modelli Claude. Il codice è aperto: https://github.com/Pitz72/il-viaggiatore-favella

Crediti del trailer
Un gioco di Simone Pizzi, 2026
Musica: «Il Viaggiatore — Intro» (CC BY-SA 4.0)
Voce narrante: Enzo, sintesi vocale Google Gemini TTS (CC BY-SA 4.0)
Rumori: ElevenLabs Sound Effects · elevenlabs.io
Illustrazioni: generate con l'intelligenza artificiale (CC BY-SA 4.0)
Marchi: i loghi di Runtime Multimedia e di FAVELLA 1 sono dei rispettivi titolari

#avventuratestuale #interactivefiction #indiegame
```

**Tag** (YouTube ne accetta 500 caratteri in tutto; si incollano separati da virgole)

```
Il Viaggiatore, avventura testuale, gioco gratuito, interactive fiction, text adventure, gioco indie italiano, sopravvivenza, FAVELLA 1, gioco nel browser, narrativa interattiva, gioco doppiato, Simone Pizzi, Runtime Multimedia, trailer
```

---

## Il trailer in inglese

**Title** (55 characters)

```
Il Viaggiatore – Official Trailer | Free text adventure
```

**Description**

```
A man returns home. On foot. Across a land the water has emptied.
Il Viaggiatore is a free text adventure about survival and a long walk, fully voiced in Italian and English.

▶ Play in your browser, nothing to install: https://pitz72.github.io/il-viaggiatore-favella/
⬇ Download for Windows and Linux: https://github.com/Pitz72/il-viaggiatore-favella/releases/latest

Your wife's letters have stopped coming. The last note, in block capitals and unsigned, says only: "There's no need to come back." You go back anyway.
Seven stages home, from Acquaviva to Acquamorta, through a southern land that has run dry. Thirst sets the pace, water is the currency and every choice carries weight: whom you help, what you give away, when you raise a hand to someone. And at the ford, waiting for you, your brother.

7 stages · 39 places · 14 characters · 6 endings
About an hour of speech · a track for every zone · thirty trophies · high accessibility

Chapters
0:00 The letters
0:17 The Drought
0:33 The map
0:49 Five ways to stay
0:59 The ford and the rules
1:17 The game

The game is written in FAVELLA 1, a programming language in natural Italian developed by Simone Pizzi, open source: https://github.com/Pitz72/FAVELLA1
It began as a demo of FAVELLA 1 and was made with substantial help from the Claude family of models. The source is open: https://github.com/Pitz72/il-viaggiatore-favella

Trailer credits
A game by Simone Pizzi, 2026
Music: "Il Viaggiatore — Intro" (CC BY-SA 4.0)
Narrator: Enzo, Google Gemini TTS speech synthesis (CC BY-SA 4.0)
Sound effects: ElevenLabs Sound Effects · elevenlabs.io
Illustrations: AI-generated (CC BY-SA 4.0)
Trademarks: the Runtime Multimedia and FAVELLA 1 logos belong to their respective owners

#textadventure #interactivefiction #indiegame
```

**Tags**

```
Il Viaggiatore, text adventure, free game, interactive fiction, indie game, survival game, Italian game, FAVELLA 1, browser game, narrative game, fully voiced, Simone Pizzi, Runtime Multimedia, trailer
```

---

## Le altre impostazioni di YouTube Studio

Uguali per i due video.

| Campo | Che cosa scegliere |
|---|---|
| Playlist | facoltativa: una playlist «Il Viaggiatore» con i due trailer |
| Pubblico | «No, non è destinato ai bambini» |
| Limiti di età | nessuno |
| Mostra altro → Lingua del video | italiano per il primo, inglese per il secondo |
| Mostra altro → Lingua di titolo e descrizione | come sopra |
| Mostra altro → Data e luogo della registrazione | si può lasciare vuoto |
| Mostra altro → Licenza | Licenza YouTube standard (i rumori di ElevenLabs non sono sotto la licenza libera, quindi «Creative Commons» non va bene) |
| Mostra altro → Categoria | Giochi |
| Mostra altro → Capitoli automatici | lasciare attivo: i capitoli scritti nella descrizione hanno la precedenza |
| Contenuti alterati o sintetici | YouTube lo chiede per contenuti **realistici**, che si potrebbero scambiare per veri (una persona reale, un luogo o un fatto vero). Il trailer è illustrato e la voce non imita nessuno: secondo me la risposta è «No». La descrizione dice comunque che illustrazioni e voce sono generate. La scelta è di Simone |
| Elementi video → Schermata finale | facoltativa: negli ultimi 5–20 secondi un rimando all'altro trailer (italiano ↔ inglese) |
| Visibilità | Pubblico, quando entrambi sono pronti; prima «Non in elenco» per controllarli |

Fatto il caricamento, i due indirizzi dei video servono per la pagina su itch.io (il campo *Gameplay video or trailer*, vedi
`grafica/itch/LEGGIMI.md`) e, se Simone vuole, per la pagina di presentazione su GitHub Pages.
