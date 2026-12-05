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

## Decisioni
- **Una cartella nuova e completa**, non un'aggiunta a quella del 3 dicembre — perché: una sola cartella deve bastare a riprendere,
  come ha chiesto Simone. Le copie del 22 ottobre e del 3 dicembre restano dove sono.
- **Il bundle del repository nell'archivio** (scelta mia, fuori piano, dichiarata a Simone) — perché: costa 150 MB e protegge dal
  caso in cui GitHub non ci fosse più.
- **La memoria di Claude solo su F:** — perché: sono appunti privati e il repository è pubblico.
- **Nessuna cancellazione in questa fase** — perché: Simone ha chiesto di fermarsi prima di cancellare e dare il via lui.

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
- **La cancellazione della cartella di progetto** aspetta il via di Simone. Dopo, il registro va corretto da un clone temporaneo
  (le righe che dicono «nel clone» non saranno più vere).
- `F:` sta nello stesso computer: una copia fuori casa dei master non c'è ancora. Lo decide Simone.
- Su GitHub restano tre vecchi rami `claude/…`: lasciati come sono.
