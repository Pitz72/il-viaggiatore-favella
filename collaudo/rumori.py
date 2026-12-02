"""Collaudo dei rumori di oggetti e azioni (app/public/rumori/, strumenti/rumori.py, pre-produzione/14-oggetti-e-azioni.md).

Controlla che:
  - l'indice ci sia, dica la sua licenza (i rumori sono fuori dalla licenza libera, come gli effetti e gli ambienti) e che
    LICENSE-CONTENUTI.md nomini la cartella;
  - ogni file dell'indice esista, sia un Ogg Opus e duri quanto dice l'indice (±30 ms), e nella cartella non ci siano file in più;
  - ogni rumore abbia il suo livello, fra 0,05 e 4 (strumenti/rumori.py non alza oltre +12 dB);
  - ogni rumore che app/src/gioco/rumori.ts può suonare sia nell'indice, e ogni rumore dell'indice sia suonato da qualche parte;
  - ogni oggetto prendibile della storia (prototipo/*.fav) abbia il suo rumore nella tabella OGGETTI;
  - la cartella non pesi troppo (tetto 3 MB: si decodifica tutta alla prima partita);
  - con ffmpeg: ogni file abbia il picco fra -3 e -0,5 dBFS (escono tutti a -1,5: il livello lo dà l'indice).
Le scelte dei rumori turno per turno le prova app/scripts/rumori-node.mjs, con partite vere.

Uso:  python collaudo/rumori.py      (esce con 1 se qualcosa non va; ffmpeg è facoltativo)
"""
import glob
import json
import os
import re
import shutil
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from effetti import durata_ogg_opus  # noqa: E402  (lo stesso lettore di Ogg Opus)

RADICE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CARTELLA = os.path.join(RADICE, "app", "public", "rumori")
CODICE = os.path.join(RADICE, "app", "src", "gioco", "rumori.ts")
TETTO = 3 * 1024 * 1024
falliti = []


def esito(ok, testo, dettagli=None):
    print(("OK " if ok else "NO ") + testo)
    if not ok:
        falliti.append(testo)
        for d in (dettagli or [])[:12]:
            print("     ", d)


def main():
    p_indice = os.path.join(CARTELLA, "indice.json")
    esito(os.path.exists(p_indice), "c'è l'indice dei rumori (app/public/rumori/indice.json)")
    if not os.path.exists(p_indice):
        return
    rumori = json.load(open(p_indice, encoding="utf-8")).get("rumori", {})
    indice = json.load(open(p_indice, encoding="utf-8"))
    licenza = open(os.path.join(RADICE, "LICENSE-CONTENUTI.md"), encoding="utf-8").read()
    esito("ElevenLabs" in indice.get("licenza", "") and "app/public/rumori/" in licenza,
          "l'indice dice la sua licenza e LICENSE-CONTENUTI.md nomina la cartella")

    rotti = []
    for chiave, v in rumori.items():
        p = os.path.join(CARTELLA, v["file"])
        if not os.path.exists(p):
            rotti.append("%s: manca %s" % (chiave, v["file"]))
            continue
        ms, errore = durata_ogg_opus(p)
        if errore:
            rotti.append("%s: %s" % (v["file"], errore))
        elif abs(ms - 1000 * v["durata"]) > 30:
            rotti.append("%s: dura %d ms, l'indice dice %d" % (v["file"], ms, round(1000 * v["durata"])))
    esito(not rotti, "ogni file dell'indice c'è, è un Ogg Opus e dura quanto dice l'indice (%d rumori)" % len(rumori), rotti)
    elencati = {v["file"] for v in rumori.values()}
    in_piu = sorted(f for f in os.listdir(CARTELLA) if f != "indice.json" and f not in elencati)
    esito(not in_piu, "nella cartella non ci sono file fuori dall'indice", in_piu)
    fuori = sorted(k for k, v in rumori.items() if not (0.05 <= float(v.get("livello", 0)) <= 4))
    esito(not fuori, "ogni rumore ha il suo livello, fra 0,05 e 4", fuori)

    testo = open(CODICE, encoding="utf-8").read()
    corpo = re.search(r"const OGGETTI\b[^=]*=\s*\{(.*?)\};", testo, re.S).group(1)
    oggetti = {k.strip(): v for k, v in re.findall(r'"?([a-z ]+?)"?\s*:\s*"([a-z0-9-]+)"', corpo)}
    usati = set(oggetti.values())
    for arg in re.findall(r"metti\(([^;]*?)\);", testo):        # i suoni sono le stringhe dopo «metti(», «?» o «:»
        usati |= set(re.findall(r'(?:^|\?|:)\s*"([a-z0-9-]+)"', arg))
    mancano = sorted(usati - set(rumori))
    esito(not mancano, "ogni rumore che il gioco può suonare è nell'indice (%d)" % len(usati), mancano)
    orfani = sorted(set(rumori) - usati)
    esito(not orfani, "ogni rumore dell'indice è suonato da qualche parte", orfani)

    prendibili = set()
    for f in glob.glob(os.path.join(RADICE, "prototipo", "*.fav")):
        t = open(f, encoding="utf-8").read()
        prendibili |= {m.strip().lower() for m in re.findall(r"^(?:Il|Lo|La|I|Gli|Le|L')\s*([^\n.]+?) (?:è|sono) prendibil[ei]\.", t, re.M)}
    senza = sorted(prendibili - set(oggetti))
    esito(prendibili and not senza, "ogni oggetto prendibile della storia ha il suo rumore (%d oggetti)" % len(prendibili), senza)

    peso = sum(os.path.getsize(os.path.join(CARTELLA, f)) for f in os.listdir(CARTELLA))
    esito(peso < TETTO, "i rumori pesano %.2f MB (tetto %d MB)" % (peso / 1024 / 1024, TETTO // 1024 // 1024))

    if shutil.which("ffmpeg"):
        storti = []
        for chiave, v in rumori.items():
            p = os.path.join(CARTELLA, v["file"])
            if not os.path.exists(p):
                continue
            err = subprocess.run(["ffmpeg", "-nostats", "-i", p, "-af", "volumedetect", "-f", "null", "-"],
                                 capture_output=True, text=True).stderr
            m = re.search(r"max_volume:\s*(-?[\d.]+) dB", err)
            if not m or not (-3 <= float(m.group(1)) <= -0.5):
                storti.append("%s: picco %s dB" % (chiave, m.group(1) if m else "?"))
        esito(not storti, "ogni rumore ha il picco fra -3 e -0,5 dBFS", storti)


if __name__ == "__main__":
    main()
    print("\nTUTTO OK" if not falliti else "\n%d CONTROLLI FALLITI" % len(falliti))
    sys.exit(1 if falliti else 0)
