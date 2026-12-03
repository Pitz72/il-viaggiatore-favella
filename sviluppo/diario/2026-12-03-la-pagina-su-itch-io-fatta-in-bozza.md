---
data: 2026-12-03
ora: "19:27"
titolo: "La pagina su itch.io fatta, in bozza"
tipo: sessione
versione: 1.46.0
---

# La pagina su itch.io fatta, in bozza

## In breve
La pagina del gioco su itch.io esiste, in bozza, coi quattro pacchetti della 1.46.0; la pubblica Simone, poi viene IFDB.

Ci sono la descrizione nelle due lingue, il trailer, quattro schermate, il tema e i metadati.

## Contesto
La pagina era in pausa dal 1° novembre, coi materiali pronti in `grafica/itch/`. Il 3 dicembre, rifatti trailer e schermate e
pubblicati i due trailer su YouTube, Simone: «li facciamo prestissimo ma mi dovrai super guidare passo passo». Ha lavorato lui nel
suo browser, dal suo account, mandando le schermate; io gli dicevo un passo per volta dove cliccare e che cosa incollare.

## Lavoro fatto
- **Creata la pagina** dal modulo «Upload new project»: titolo, indirizzo, frase breve nelle due lingue, *Downloadable*,
  *Released*, *No payments*, la descrizione da `descrizione.html`, genere, etichette, la dichiarazione sull'IA, i commenti, in
  *Draft*. Copertina e trailer italiano (YouTube); nella parte inglese della descrizione il collegamento al trailer inglese.
- **Il tema**: banner e colori della pagina su GitHub Pages.
- **Le schermate**: Simone le aveva cancellate tutte per sbaglio. Gli ho fatto una cartella in Download con le quattro giuste, già
  numerate (`1-casa-italiano.jpg` … `4-conferma-inglese.jpg`), e le ha ricaricate.
- **I metadati**, nella scheda *Metadata*: ingressi, durata, lingue, accessibilità, licenze (MIT e CC BY-SA 4.0), collegamenti.
  Nessuno degli strumenti del gioco è nell'elenco di itch.io: Simone ha **proposto FAVELLA 1** come motore, con una descrizione
  in inglese che gli ho scritto.
- **I pacchetti**: li ho scaricati dalla release `v1.46.0` in una cartella in Download (con il suo permesso); Simone li ha
  caricati e ha dato a ognuno un nome chiaro e il suo sistema.
- `grafica/itch/LEGGIMI.md`: la sezione «La pagina com'è stata fatta», con tutte le scelte prese sul sito.

## Decisioni
- **Quattro schermate a lingue alternate** — perché: la pagina è in due lingue (Simone, a questionario).
- **Nessun «contenuto sensibile»** — perché: la violenza c'è ma è raccontata a parole; quella casella nasconde il gioco ai minori.
  Mio consiglio, accolto.
- **Durata «About an hour»** — una mia stima (mezz'ora di voce in una partita intera, più il tempo di leggere e scegliere).
- **Data d'uscita vuota** — gli avevo prima detto di lasciarla vuota per un motivo sbagliato (la visibilità fra le novità, che
  itch.io dice di non toccare), poi di metterla; Simone me l'ha fatto notare e si è deciso: vuota, come chiede il sito.
- **L'ordine dei pacchetti** resta com'è: spostarli con le piccole frecce era difficile e non serve.

## Verifiche
- Ogni passo controllato sulle schermate di Simone; la parte «Download» della pagina vista: quattro file coi nomi e le icone dei
  sistemi giusti.
- I quattro pacchetti scaricati hanno le stesse dimensioni, byte per byte, di quelli della release (`gh release view`).

## Questioni aperte
- ~~Simone pubblica la pagina~~: **pubblicata** lo stesso giorno, <https://pitz72.itch.io/il-viaggiatore>. Controllata da fuori, senza accesso: risponde (200), titolo
  «Il Viaggiatore by Pitz72», i quattro pacchetti coi loro nomi, quattro schermate, il trailer italiano incorporato, i collegamenti
  al gioco nel browser.
- La scheda su IFDB.
- La proposta di FAVELLA 1 a itch.io aspetta un moderatore; non aveva un'immagine.
- Simone è ipovedente (lo ha ricordato oggi): i nomi da dare ai file, scritti come «`win-x64.exe` → Windows (installer)», li ha
  copiati con la freccia, e si sono dovuti rifare. Il testo da copiare va dato da solo, in un riquadro.
- Restano quelle del diario «Il trailer e le schermate rifatti per la distribuzione»: «MARE» nella mappa inglese, la frase del
  biglietto in inglese, le schermate su GitHub Pages.
