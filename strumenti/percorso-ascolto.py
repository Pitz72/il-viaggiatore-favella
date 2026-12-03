# ====================================================================
#  Il percorso dei frammenti d'ascolto: una partita intera, comando per comando.
# --------------------------------------------------------------------
#  Gioca col motore vero (collaudo/partita.py) il percorso del finale A (collaudo/percorsi.py), bevendo e mangiando come il
#  pilota dei collaudi (collaudo/finali.py), con due deviazioni che il percorso salta: dalla conca al fondale e alla torre di presa,
#  dalla discesa al sottopasso. Scrive l'elenco dei comandi, col luogo dopo ciascuno: lo legge strumenti/registra-partita.cjs, che
#  rigioca gli stessi comandi nel gioco e registra i frammenti.
#
#  Con --rumori <scena> scrive invece una scena per ascoltare i rumori di oggetti e azioni (app/src/gioco/rumori.ts), giocata
#  dal ponte dell'app come in collaudo/rumori-scene.py (lo stesso caso del gioco: i colpi vanno come nel browser), insieme ai suoi
#  frammenti: {comandi, frammenti, prefisso}; registra-partita.cjs scrive video/rumori-<scena>-<frammento>.mp4.
#
#  Uso (dalla cartella del progetto):  python strumenti/percorso-ascolto.py <file.json>
#                                       python strumenti/percorso-ascolto.py --rumori <scena> <file.json>
#  Scene: oggetti (il finale A), veglia (il cane ucciso, la veglia al guado), sparo, vito (la chiave inglese), bluff.
#
#  Con --finale <percorso> [secondi] scrive la partita di uno dei sei finali (A_peppe, B_cavallo, C_fede, D_vuoto, E_fucile,
#  F_fucile_pep di collaudo/percorsi.py), giocata dal ponte, con un solo frammento: dall'ultimo comando al guado alla soglia, poi
#  la sequenza finale, per i secondi dati (senza: fino al menu d'avvio). registra-partita.cjs scrive video/sequenza-finale-<percorso>.mp4.
#                                       python strumenti/percorso-ascolto.py --finale <percorso> [secondi] <file.json>
# ====================================================================
import importlib.util
import json
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "collaudo"))
import percorsi  # noqa: E402
from partita import Partita  # noqa: E402

DEVIAZIONI = {("conca", 2): ["sud", "sud", "nord", "nord"], ("discesa", 1): ["sud", "nord"]}


QUI = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def scena_rumori(nome):
    """I comandi della scena (col luogo dopo ciascuno) e i suoi frammenti, cercati per comando e luogo."""
    spec = importlib.util.spec_from_file_location("rumori_scene", os.path.join(QUI, "collaudo", "rumori-scene.py"))
    rs = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(rs)
    z = percorsi.Z1_Z4
    i_vito = z.index("parla con Vito")
    comandi = {"oggetti": percorsi.comandi("A_peppe"), "veglia": percorsi.comandi("H_veglia"),
               "sparo": percorsi.comandi("E_fucile"),
               "vito": z[:i_vito] + ["sud", "prendi chiave inglese", "nord"] + ["attacca Vito"] * 4,
               "bluff": z[:i_vito] + ["nord", "prendi pistola", "sud", "minaccia Vito"]}[nome]
    turni = rs.gioca(comandi)
    out = [{"c": t["c"], "luogo": t["dopo"]["roomId"]} for t in turni]

    def i_(c, dove=None, dopo=0, ultimo=False):
        trovati = [i for i, t in enumerate(out) if i >= dopo and t["c"].startswith(c) and (not dove or t["luogo"] == dove)]
        assert trovati, f"{nome}: manca «{c}»" + (f" in {dove}" if dove else "")
        return trovati[-1] if ultimo else trovati[0]

    def entra(dove):
        return next(i for i, t in enumerate(out) if t["luogo"] == dove)

    if nome == "oggetti":
        a = i_("prendi mappa")
        tratti = [("casa", a, i_("prendi coltello")),
                  ("pozzo", i_("attingi", "pozzo"), i_("attingi", "pozzo")),
                  ("serra", entra("serra"), i_("getta cibo")),
                  ("pompa", i_("usa le pastiglie"), i_("usa le pastiglie")),
                  ("mercato", i_("batteria", "mercato") - 1, i_("batteria", "mercato")),
                  ("pianoro", i_("formaggio") - 1, i_("formaggio")),
                  ("sorgente", i_("attingi", "sorgente"), i_("attingi", "sorgente")),
                  ("guado", i_("usa il biglietto"), i_("usa il biglietto"))]
    elif nome == "veglia":
        tratti = [("serra", entra("serra"), i_("attacca il cane", ultimo=True)),
                  ("relitto", i_("lascia mappa"), i_("prendi batteria")),
                  ("vicolo", i_("usa le medicine"), i_("usa le medicine")),
                  ("guado", i_("usa il biglietto"), i_("aspetta", "guado", ultimo=True))]
    elif nome == "sparo":
        tratti = [("guado", i_("usa il biglietto"), i_("attacca Cosimo"))]
    elif nome == "vito":
        tratti = [("casello", i_("prendi chiave inglese"), len(out) - 1)]
    else:
        tratti = [("casello", i_("prendi pistola") - 1, len(out) - 1)]
    frammenti = [{"zona": nome, "nome": n, "tratti": [[a, b]]} for n, a, b in tratti]
    return {"prefisso": "rumori", "comandi": out, "frammenti": frammenti}


def scena_finale(nome, secondi):
    """La partita di un finale e il suo frammento: gli ultimi passi dal guado alla soglia, poi la sequenza finale."""
    spec = importlib.util.spec_from_file_location("rumori_scene", os.path.join(QUI, "collaudo", "rumori-scene.py"))
    rs = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(rs)
    out = [{"c": t["c"], "luogo": t["dopo"]["roomId"]} for t in rs.gioca(percorsi.comandi(nome))]
    assert out[-1]["luogo"] == "soglia", f"{nome}: la partita non arriva alla soglia ({out[-1]})"
    a = max(i for i, t in enumerate(out) if t["luogo"] == "guado")
    return {"prefisso": "sequenza", "comandi": out,
            "frammenti": [{"zona": "finale", "nome": nome, "tratti": [[a, len(out) - 1]], "finale": secondi}]}


def main():
    if "--finale" in sys.argv:
        k = sys.argv.index("--finale")
        secondi = next((float(x) for x in sys.argv[k + 2:-1] if x.replace(".", "").isdigit()), None)
        scena = scena_finale(sys.argv[k + 1], secondi)
        with open(sys.argv[-1], "w", encoding="utf-8", newline="\n") as f:
            json.dump(scena, f, ensure_ascii=False, indent=0)
        a, b = scena["frammenti"][0]["tratti"][0]
        print(f"{sys.argv[k + 1]}: {len(scena['comandi'])} comandi, frammento {a}-{b}: "
              + " | ".join(t["c"] for t in scena["comandi"][a:b + 1]))
        return
    if "--rumori" in sys.argv:
        k = sys.argv.index("--rumori")
        scena = scena_rumori(sys.argv[k + 1])
        with open(sys.argv[k + 2], "w", encoding="utf-8", newline="\n") as f:
            json.dump(scena, f, ensure_ascii=False, indent=0)
        for fr in scena["frammenti"]:
            a, b = fr["tratti"][0]
            print(f"{fr['nome']:10s} {a:3d}-{b:3d}  " + " | ".join(t["c"] for t in scena["comandi"][a:b + 1]))
        return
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
