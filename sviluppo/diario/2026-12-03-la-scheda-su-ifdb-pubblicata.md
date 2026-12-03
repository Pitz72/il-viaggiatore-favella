---
data: 2026-12-03
ora: "20:10"
titolo: "La scheda su IFDB pubblicata"
tipo: sessione
versione: 1.46.0
---

# La scheda su IFDB pubblicata

## In breve
Il gioco ha la sua scheda su IFDB, il catalogo delle avventure testuali, con FAVELLA 1 come sistema di sviluppo: https://ifdb.org/viewgame?id=j9rxw3th4wbsca8v.

## Contesto
Dopo la pagina su itch.io, pubblicata la stessa sera, mancava IFDB, l'ultimo dei due passi della distribuzione. Simone: «Sì, IFDB».
Ha creato l'account e ha chiesto di fare così: «Se mi apri il browser qui interno metto user e password e poi agisci tu».

## Lavoro fatto
- **I campi** letti nel codice aperto di IFDB (`iftechfoundation/ifdb`, `www/editgame-util.php`), perché senza accesso il modulo
  non si vede.
- **`grafica/ifdb/`**, nuova: `LEGGIMI.md` con campi e scelte, `descrizione.txt` con la descrizione (in inglese, dai testi già
  approvati per itch.io, con un paragrafo in italiano in fondo).
- **In Download**, la cartella `Il Viaggiatore - IFDB` con la copertina quadrata e la descrizione.
- **Il modulo**: Simone è entrato nel browser interno, con email e password scritte da lui; io ho compilato i campi e i tre
  collegamenti (gioco nel browser, itch.io, GitHub). La copertina l'ha caricata lui, perché il file si sceglie dal suo computer;
  i diritti dell'immagine li ho indicati io. Salvata col suo via («Sì, salva»).

## Decisioni
- **Development System: FAVELLA 1**: il campo accetta testo libero anche se FAVELLA non è nel menu. Su itch.io questo non si
  poteva, e a Simone dispiaceva non citarla.
- **License Type: Freeware**: il menu non ha una voce per MIT più CC BY-SA, e le licenze le dice la descrizione.
- **La descrizione dichiara l'uso dell'IA** (Claude per testi e codice, modelli generativi per immagini, musiche e voci), come la
  pagina su itch.io.
- **Forgiveness Rating vuota**: è un giudizio che di solito danno i giocatori. **Nessun IFID**: i giochi in FAVELLA 1 non ne hanno.
- **Genere «Survival, Travel»**: *Travel* viene dall'elenco consigliato da IFDB.

## Verifiche
- Il primo salvataggio è stato respinto: ogni collegamento vuole un tipo di file. Messo *HTML Document* ai due che non l'avevano,
  il secondo salvataggio è passato.
- Prima la copertina non si era caricata, senza nessun avviso: il codice di IFDB rifiuta le immagini oltre i 256 KB, e la mia ne
  pesava 259. Rifatta a 800 × 800 (158 KB), Simone l'ha ricaricata.
- Sulla scheda pubblicata: titolo, autore, 2026, genere, FAVELLA 1, lingue «Italian, English», descrizione intera, i tre
  collegamenti, la copertina col testo alternativo e i diritti «Copyright 2026 Simone Pizzi, CC BY-SA 4.0».

## Questioni aperte
- Nessuna etichetta (*tags*) sulla scheda: le aggiungono i giocatori, e volendo anche Simone.
- A ogni nuova versione si aggiorna la versione sulla scheda (*Current Version*); i collegamenti puntano già all'ultima release.
- Le due cartelle di comodo in Download (pacchetti e schermate per itch.io) e quella per IFDB si possono cancellare.
