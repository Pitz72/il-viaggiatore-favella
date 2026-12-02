"""Collaudo degli ambienti della partita (app/public/ambienti/, strumenti/ambienti.py, pre-produzione/13-ambienti.md).

Controlla che:
  - l'indice ci sia, dica la sua licenza (gli ambienti sono fuori dalla licenza libera, come gli effetti e le voci ElevenLabs) e che
    LICENSE-CONTENUTI.md nomini la cartella;
  - ogni file dell'indice esista, sia un Ogg Opus e duri quanto dice l'indice (±30 ms), e nella cartella non ci siano file in più;
  - ogni ambiente abbia il suo livello, fra 0,05 e 2 (strumenti/ambienti.py non alza oltre +6 dB);
  - le tabelle di app/src/gioco/ambiente.ts (LETTI per zona, ACCENTI per luogo, LUOGHI per il volume) nominino solo ambienti dell'indice, ogni ambiente
    dell'indice sia suonato da qualche parte, ogni zona abbia il suo letto e ogni luogo degli accenti esista (data/viaggiatore.ts);
  - la cartella non pesi troppo (tetto 8 MB: si scarica tutta col gioco nel browser, anche se si decodifica un giro per volta);
  - con ffmpeg: ogni file abbia il picco fra -3 e -0,5 dBFS (escono tutti a -1,5: il livello lo dà il codice).

Uso:  python collaudo/ambienti.py      (esce con 1 se qualcosa non va; ffmpeg è facoltativo)
"""
import json
import os
import re
import shutil
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from effetti import durata_ogg_opus  # noqa: E402  (lo stesso lettore di Ogg Opus)

RADICE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CARTELLA = os.path.join(RADICE, "app", "public", "ambienti")
CODICE = os.path.join(RADICE, "app", "src", "gioco", "ambiente.ts")
DATI = os.path.join(RADICE, "app", "src", "data", "viaggiatore.ts")
TETTO = 8 * 1024 * 1024
falliti = []


def esito(ok, testo, dettagli=None):
    print(("OK " if ok else "NO ") + testo)
    if not ok:
        falliti.append(testo)
        for d in (dettagli or [])[:12]:
            print("     ", d)


def tabella(testo, nome):
    """Le coppie chiave: "valore" di una tabella `const NOME ... = { ... };` del codice."""
    m = re.search(r"const %s\b[^=]*=\s*\{(.*?)\};" % nome, testo, re.S)
    if not m:
        return None
    corpo = re.sub(r"//[^\n]*", "", m.group(1))
    return {k.strip(): v for k, v in re.findall(r'"?([a-z0-9 ]+?)"?\s*:\s*"([a-z0-9-]+)"', corpo)}


def main():
    p_indice = os.path.join(CARTELLA, "indice.json")
    esito(os.path.exists(p_indice), "c'è l'indice degli ambienti (app/public/ambienti/indice.json)")
    if not os.path.exists(p_indice):
        return
    indice = json.load(open(p_indice, encoding="utf-8"))
    ambienti = indice.get("ambienti", {})
    licenza = open(os.path.join(RADICE, "LICENSE-CONTENUTI.md"), encoding="utf-8").read()
    esito("ElevenLabs" in indice.get("licenza", "") and "app/public/ambienti/" in licenza,
          "l'indice dice la sua licenza e LICENSE-CONTENUTI.md nomina la cartella")

    rotti = []
    for chiave, v in ambienti.items():
        p = os.path.join(CARTELLA, v["file"])
        if not os.path.exists(p):
            rotti.append("%s: manca %s" % (chiave, v["file"]))
            continue
        ms, errore = durata_ogg_opus(p)
        if errore:
            rotti.append("%s: %s" % (v["file"], errore))
        elif abs(ms - 1000 * v["durata"]) > 30:
            rotti.append("%s: dura %d ms, l'indice dice %d" % (v["file"], ms, round(1000 * v["durata"])))
    esito(not rotti, "ogni file dell'indice c'è, è un Ogg Opus e dura quanto dice l'indice (%d ambienti)" % len(ambienti), rotti)
    elencati = {v["file"] for v in ambienti.values()}
    in_piu = sorted(f for f in os.listdir(CARTELLA) if f != "indice.json" and f not in elencati)
    esito(not in_piu, "nella cartella non ci sono file fuori dall'indice", in_piu)

    fuori = sorted(k for k, v in ambienti.items() if not (0.05 <= float(v.get("livello", 0)) <= 2))
    esito(not fuori, "ogni ambiente ha il suo livello, fra 0,05 e 2", fuori)

    testo = open(CODICE, encoding="utf-8").read()
    letti, accenti = tabella(testo, "LETTI"), tabella(testo, "ACCENTI")
    esito(letti is not None and accenti is not None, "gioco/ambiente.ts ha le tabelle LETTI e ACCENTI")
    letti, accenti = letti or {}, accenti or {}
    usati = set(letti.values()) | set(accenti.values())
    mancano = sorted(usati - set(ambienti))
    esito(not mancano, "ogni ambiente delle tabelle è nell'indice (%d letti, %d accenti)" % (len(letti), len(accenti)), mancano)
    orfani = sorted(set(ambienti) - usati)
    esito(not orfani, "ogni ambiente dell'indice è suonato da una tabella", orfani)

    dati = open(DATI, encoding="utf-8").read()
    zone = re.search(r"ROOM_ZONE[^=]*=\s*\{(.*?)\};", dati, re.S).group(1)
    luoghi = {k.strip(): v for k, v in re.findall(r'"?([a-z ]+?)"?\s*:\s*"(z\d)"', zone)}
    senza_letto = sorted(set(luoghi.values()) - set(letti))
    esito(not senza_letto, "ogni zona ha il suo letto (%s)" % ", ".join(sorted(set(luoghi.values()))), senza_letto)
    ignoti = sorted(set(accenti) - set(luoghi))
    esito(not ignoti, "ogni luogo degli accenti esiste (data/viaggiatore.ts, ROOM_ZONE)", ignoti)
    m = re.search(r"const LUOGHI\b[^=]*=\s*\{(.*?)\};", testo, re.S)
    corpo = re.sub(r"//[^\n]*", "", m.group(1)) if m else ""
    volumi = {k.strip(): float(v) for k, v in re.findall(r'"?([a-z ]+?)"?\s*:\s*([\d.]+)', corpo)}
    storti = sorted(k for k, v in volumi.items() if k not in luoghi or not 0.3 <= v <= 1)
    esito(m is not None and not storti, "il volume luogo per luogo (LUOGHI) nomina luoghi veri, fra 0,3 e 1 (%d luoghi)" % len(volumi), storti)

    peso = sum(os.path.getsize(os.path.join(CARTELLA, f)) for f in os.listdir(CARTELLA))
    esito(peso < TETTO, "gli ambienti pesano %.1f MB (tetto %d MB)" % (peso / 1024 / 1024, TETTO // 1024 // 1024))

    if shutil.which("ffmpeg"):
        storti = []
        for chiave, v in ambienti.items():
            p = os.path.join(CARTELLA, v["file"])
            if not os.path.exists(p):
                continue
            err = subprocess.run(["ffmpeg", "-nostats", "-i", p, "-af", "volumedetect", "-f", "null", "-"],
                                 capture_output=True, text=True).stderr
            m = re.search(r"max_volume:\s*(-?[\d.]+) dB", err)
            if not m or not (-3 <= float(m.group(1)) <= -0.5):
                storti.append("%s: picco %s dB" % (chiave, m.group(1) if m else "?"))
        esito(not storti, "ogni ambiente ha il picco fra -3 e -0,5 dBFS", storti)


if __name__ == "__main__":
    main()
    print("\nTUTTO OK" if not falliti else "\n%d CONTROLLI FALLITI" % len(falliti))
    sys.exit(1 if falliti else 0)
