---
data: 2026-12-03
ora: "20:26"
titolo: "Distribuzione chiusa: README, Pagine, favella.eu e il computer pulito"
tipo: sessione
versione: 1.46.0
---

# Distribuzione chiusa: README, Pagine, favella.eu e il computer pulito

## In breve
README, pagina di presentazione e sito di FAVELLA 1 (con una notizia in evidenza) puntano ora a itch.io e a IFDB; il gioco è stato tolto dal computer di Simone, che lo vuole reinstallare da zero per farlo giocare a sua moglie.

## Contesto
Simone ha chiesto tre favori:
- controllare che il README avesse i due posti nuovi;
- disinstallare del tutto il gioco, «comprese cartelle di salvataggio, trofei o altro»;
- mettere il pulsante di itch.io anche nella scheda del gioco sul sito di FAVELLA 1.

Poi ha aggiunto: «la notizia del gioco su itch meriterebbe anche una news in evidenza». E alla fine: «io credo che questa volta,
dopo tantissimi mesi di sviluppo, ce l'abbiamo fatta. È stata una grandissima avventura».

## Lavoro fatto
- **README**:
  - in testa, itch.io, IFDB e i due trailer su YouTube;
  - nella parte «Scaricare e giocare», una riga sui pacchetti su itch.io e sulla scheda su IFDB.
- **`pagine/index.html`**:
  - «Anche su itch.io» accanto a «Tutte le versioni»;
  - nel piede, itch.io e IFDB.

  Poi il workflow «Pagine», che porta online anche le otto schermate nuove.
- **Il sito di FAVELLA 1** (repository `Pitz72/FAVELLA1`, clone in `Documents\GitHub\FAVELLA1`). Il box del gioco nella galleria
  (`landingpage/src/components/ViaggiatoreBanner.tsx`, `constants.tsx`) era fermo alla 1.43.1.
  - Sito 2.15.1, commit `7b5dc1a`: nel box la 1.46.0, la voce inglese completa, le licenze ElevenLabs uniformi, i pulsanti «Gioca
    nel browser» e «Su itch.io» e il collegamento alla scheda su IFDB.
  - Sito 2.15.2, commit `a8f4476`: la notizia in evidenza «Il Viaggiatore 1.46, il gioco finito: ora anche su itch.io e su
    IFDB», con la key art e il pulsante verso itch.io. La notizia della 1.6.3 diventa secondaria; quella vecchia della 1.40
    dice ora «Scarica Il Viaggiatore» e non più «1.40», perché porta all'ultima release.

  Ogni volta: build, anteprima, pubblicazione su favella.eu con `scripts/deploy.mjs` e controllo dal vivo.
- **Disinstallazione** (a questionario: «Sì, tutto»):
  - prima il disinstallatore ufficiale, in modo silenzioso (`/currentuser /S`), uscito con 0. Ha tolto il programma (la 1.43.1,
    456 MB), la voce fra i programmi installati e il collegamento nel menu Start;
  - poi ho cancellato:
    - le impostazioni e la cache (`AppData\Roaming\Il Viaggiatore`, 31 MB);
    - gli aggiornamenti scaricati (`AppData\Local\il-viaggiatore-updater`, 364 MB);
    - i salvataggi e i trofei (`Documenti\Il Viaggiatore`, 15 file);
    - le 83 cartelle temporanee dei miei collaudi (`%TEMP%\viaggiatore-*`, 208 MB).

## Decisioni
- **Sul sito di FAVELLA, tutto aggiornato**, non solo il pulsante (Simone, a questionario: «Sì, aggiorna tutto»). Torna anche il
  gioco nel browser: il 31 ottobre l'aveva tolto dal sito, ma dal 1° novembre il gioco nel browser è di nuovo su GitHub Pages.
- **I deploy li lancio io.** Simone, con rabbia: è ipovedente, le credenziali dei siti sono consegnate a Claude proprio perché è
  la sua tecnologia d'ausilio, e lo aveva già ripetuto «mille volte». È nella memoria di Claude.
- **Le vecchie notizie del sito** («la voce inglese è in lavorazione» e simili) restano com'erano: sono datate e raccontano com'era
  allora. Il titolo della notizia nuova non dice «concluso», perché c'è già una notizia vecchia che si intitola «Il Viaggiatore è
  concluso» (la 1.12.0).

## Verifiche
- Dopo la disinstallazione non resta niente in nessuno dei posti del gioco: programma, Roaming, aggiornamenti, Documenti, menu
  Start, Desktop, temporanei. La cartella Roaming è andata via solo al secondo tentativo: la prima volta, subito dopo il
  disinstallatore, era rimasta, senza nessun errore.
- Il sito di FAVELLA: build con 13 pagine pre-renderizzate, guardato in anteprima (porta 5300, poi chiusa). Dal vivo su favella.eu:
  - nella galleria, «Scarica la 1.46», «Gioca nel browser», «Su itch.io» e «la scheda su IFDB»;
  - fra le novità, la notizia in evidenza col suo pulsante.

## Questioni aperte
- Simone reinstalla il gioco da zero: è la prima prova vera del pacchetto 1.46.0 scaricato, una delle cose ancora «non provate».
- Nei browser di Simone possono restare salvataggi della versione nel browser: stanno nei dati del sito `pitz72.github.io`.
