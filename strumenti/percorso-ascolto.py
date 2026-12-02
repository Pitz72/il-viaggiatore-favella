# ====================================================================
#  Il percorso dei frammenti d'ascolto: una partita intera, comando per comando.
# --------------------------------------------------------------------
#  Gioca col motore vero (collaudo/partita.py) il percorso del finale A (collaudo/percorsi.py), bevendo e mangiando come il
#  pilota dei collaudi (collaudo/finali.py), con due deviazioni che il percorso salta: dalla conca al fondale e alla torre di presa,
#  dalla discesa al sottopasso. Scrive l'elenco dei comandi, col luogo dopo ciascuno: lo legge strumenti/registra-partita.cjs, che
#  rigioca gli stessi comandi nel gioco e registra i frammenti.
#
#  Uso (dalla cartella del progetto):  python strumenti/percorso-ascolto.py <file.json>
# ====================================================================
import json
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "collaudo"))
import percorsi  # noqa: E402
from partita import Partita  # noqa: E402

DEVIAZIONI = {("conca", 2): ["sud", "sud", "nord", "nord"], ("discesa", 1): ["sud", "nord"]}


def main():
    p = Partita(seme=1)
    out, visti = [], {}

    def fai(c):
        p.esegui(c)
        out.append({"c": c, "luogo": str(p.m.posizione_giocatore)})

    for c in percorsi.comandi("A_peppe"):
        if not p.in_corso:
            break
        if not p.m.dialogo_attivo:
            if p.v("sete") >= 5 and p.v("acqua") >= 1:
                fai("bevi")
            if p.v("fame") >= 6 and p.v("cibo") >= 1:
                fai("mangia qualcosa")
        if not p.in_corso:
            break
        prima = str(p.m.posizione_giocatore)
        fai(c)
        dove = str(p.m.posizione_giocatore)
        if dove != prima:
            visti[dove] = visti.get(dove, 0) + 1
            for d in DEVIAZIONI.get((dove, visti[dove]), []):
                fai(d)
    with open(sys.argv[1], "w", encoding="utf-8", newline="\n") as f:
        json.dump(out, f, ensure_ascii=False, indent=0)
    print(f"{len(out)} comandi, finale A: {'lo porti via vivo' in p.trascrizione()}")


if __name__ == "__main__":
    main()
