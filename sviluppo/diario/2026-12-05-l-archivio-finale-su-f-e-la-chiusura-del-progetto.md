---
data: 2026-12-05
ora: "02:33"
titolo: "L'archivio finale su F: e la chiusura del progetto"
tipo: sessione
versione: 1.46.0
---

# L'archivio finale su F: e la chiusura del progetto

## In breve
Tutto ciò che GitHub non contiene sta ora in una sola cartella, `F:\Backup\Il Viaggiatore - archivio finale - 2026-12-05\`, con
le impronte di ogni file e una copia completa del repository: la cartella di progetto sul computer si può cancellare.

## Contesto
Simone considera il progetto concluso per sempre, salvo bug: vuole che resti attivo solo il repository su GitHub, da cui clonare se
servirà, e che ciò che non può stare su GitHub finisca in una cartella in `F:\Backup`. Prima di qualunque passo verso la
cancellazione della cartella di progetto ha chiesto di sentire come avevo capito il compito; poi «Sì, procedi».

## Lavoro fatto
- **Censimento** di ciò che è fuori da git: nel clone `doppiaggio/master/`, `doppiaggio/DA-FARE/`, `effetti/master/`, `video/`,
  `collaudo/esiti/`, `.claude/launch.json` e i due appunti del 20 ottobre; fuori dal clone gli originali di Flow e Lyria
  (`Documents\SVILUPPO\VIDEOGIOCHI\IlViaggiatore-originali\`), la cartella Antigravity `e3efb6b5-…` e le due cartelle di memoria e
  transcript di Claude in `.claude\projects\`. Il resto (`node_modules`, `app/dist`, `desktop/web`, `desktop/build`, Pyodide,
  `__pycache__`) si rifà dal repository e non si salva.
- **Copia** di tutto in `F:\Backup\Il Viaggiatore - archivio finale - 2026-12-05\` con uno script che calcola lo SHA-256
  dell'originale e della copia: 3.759 file, 1.966,0 MB, nessuna differenza. `SHA256.txt` dentro.
- **Confronto con la copia del 3 dicembre**: nessun file di allora manca; cambiati i due trailer italiani
  (`video/il-viaggiatore-intro.mp4` e `-720p.mp4`, rifatti dopo quella copia), nuovi i due trailer inglesi, i 24 esiti dei
  collaudi, la cartella Antigravity intera (allora solo le immagini) e la memoria di Claude.
- **Una copia completa del repository** (`git bundle` con tutti i rami e i tag) nella stessa cartella, per poterlo ricostruire anche
  senza GitHub, e un `LEGGIMI-ARCHIVIO.md` che dice che cos'è ogni cartella e come si riparte.
- **Prova del clone fresco**: clonato `main` da GitHub in una cartella temporanea, installate le dipendenze e lanciati tutti i
  collaudi della CI (tranne l'esploratore, che non blocca).

- **La cartella Antigravity nel Cestino**, chiesto da Simone («quella veramente non serve»): prima un nuovo confronto dei 603 file
  con la copia su F: (tutti uguali), poi il Cestino invece della cancellazione definitiva.
- **Un intruso negli originali.** Simone temeva che `IlViaggiatore-originali` fosse la cartella di un altro progetto che allora si
  chiamava «Il Viaggiatore». Controllo file per file: ritratti e oggetti di Flow portano i nomi dei personaggi di questo gioco; sette
  brani di Lyria su otto hanno l'audio identico (MD5 del flusso) a quelli di `app/public/colonna-sonora/`, l'ottavo (`Il_ferro_freddo`)
  è stato rifatto a 48 kHz nella 1.46.0; le note di memoria sono della vecchia sessione di questo gioco. Ma **`prototipo-2025-04/`
  è un altro gioco**: il roguelike in JavaScript dell'aprile 2025 (titolo della pagina «The Safe Place - Minimal Roguelike», commit
  `04e0a10`), il primo *The Safe Place*. Il `LEGGIMI.txt` della cartella non lo cita. I transcript dicono chi ce l'aveva messo: il
  21 novembre 2026 una sessione di riordino del Desktop aveva spostato `Desktop\IlViaggiatore` lì dentro, per via del nome. Simone ha
  scelto, a questionario, di spostarlo fra i backup di The Safe Place: copiato in
  `F:\Backup\TheSafePlace-storico\prototipo-2025-04-IlViaggiatore\` (74 file, impronte uguali, con `SHA256.txt` e `LEGGIMI.txt`),
  poi tolto dagli originali e dall'archivio del Viaggiatore (Cestino), con `SHA256.txt` e `LEGGIMI-ARCHIVIO.md` corretti e
  l'archivio ricontrollato per intero: 3.688 file su 3.688.

- **Infine la cartella degli originali nel Cestino**, chiesto da Simone: i 62 file rimasti confrontati con l'archivio (impronte uguali), poi
  il Cestino. Sul computer non resta niente del progetto fuori dalla cartella di progetto, che Simone cancella a mano.

## Decisioni
- **Una cartella nuova e completa**, non un'aggiunta a quella del 3 dicembre — perché: una sola cartella deve bastare a riprendere,
  come ha chiesto Simone. Le copie del 22 ottobre e del 3 dicembre restano dove sono.
- **Il bundle del repository nell'archivio** (scelta mia, fuori piano, dichiarata a Simone) — perché: costa 150 MB e protegge dal
  caso in cui GitHub non ci fosse più.
- **La memoria di Claude solo su F:** — perché: sono appunti privati e il repository è pubblico.
- **La cartella di progetto la cancella Simone a mano**, dopo aver chiuso Claude — perché: con la sessione aperta dentro quella
  cartella la cancellazione fallirebbe (lo ha fatto notare lui).
- **Il Cestino, non la cancellazione definitiva**, per Antigravity e per il prototipo — perché: è la via meno distruttiva, e le copie
  verificate stanno già su F:.
- **Il prototipo del 2025 fra i backup di The Safe Place** (scelta di Simone) — perché: è quel gioco, e l'archivio del Viaggiatore deve
  contenere solo il Viaggiatore. La copia del 3 dicembre lo contiene ancora: lasciata com'era.

## Verifiche
- SHA-256 di ogni file copiato contro l'originale: 3.759 su 3.759 uguali.
- Clone fresco di `main` (`be80b85`), con le dipendenze installate da zero: tutti i passi della CI superati (versione, diario,
  registro, prove del processo principale, tipi ed ESLint, compilazione, finali, mirate, salvataggi, scorte, interfaccia, fili,
  giocate, verosimili, conferme, testo, pulsanti, mappa, trofei, musica, `collaudo/doppiaggio.py`, effetti, ambienti, rumori,
  traduzione); 459 righe «OK», nessuna «KO». Il primo giro si era fermato su `fili.py` per un difetto della prova, non del gioco:
  scrivendo l'uscita in un file, Python su Windows usa la codifica cp1252 e non sa scrivere «→». Con `PYTHONIOENCODING=utf-8` tutto
  passa. Nella CI non capita (Linux, UTF-8).
- CI su `main` verde (run `47185701868`, 3 dicembre 2026).

## Questioni aperte
- **La cancellazione della cartella di progetto** la fa Simone a mano, dopo aver chiuso Claude. Dopo, il registro va corretto da un clone temporaneo
  (le righe che dicono «nel clone» non saranno più vere).
- `F:` sta nello stesso computer: una copia fuori casa dei master non c'è ancora. Lo decide Simone.
- Su GitHub restano tre vecchi rami `claude/…`: lasciati come sono.
