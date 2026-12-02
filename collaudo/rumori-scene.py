"""Le scene dei rumori: partite vere giocate dal ponte dell'app, turno per turno, per la prova app/scripts/rumori-node.mjs.

Per ogni scena stampa (JSON, su stdout) l'elenco dei turni: il comando, lo stato del mondo prima e dopo, esattamente come
l'app li riceve (fav_stato del ponte, app/src/lib/ponte.py). La prova li passa a rumoriDelTurno (app/src/gioco/rumori.ts) e
controlla che esca il rumore giusto: un oggetto preso, posato, dato; un sorso; il pozzo, la pompa; il cane della serra, Vito,
Cosimo. Bere e mangiare li decide il pilota, come nei collaudi dei finali.

Uso (dalla cartella del progetto):  python collaudo/rumori-scene.py > scene.json
"""
import importlib.util
import json
import os
import sys

QUI = os.path.dirname(os.path.abspath(__file__))
RADICE = os.path.dirname(QUI)
sys.path.insert(0, os.path.join(RADICE, "motore"))
sys.path.insert(0, QUI)
import percorsi  # noqa: E402

PONTE = os.path.join(RADICE, "app", "src", "lib", "ponte.py")
GIOCO = os.path.join(RADICE, "prototipo", "il-viaggiatore.fav")
_n = 0


def gioca(comandi):
    global _n
    _n += 1
    spec = importlib.util.spec_from_file_location(f"ponte_rumori_{_n}", PONTE)
    p = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(p)
    p.fav_boot(GIOCO)
    turni = []
    prima = json.loads(p.fav_stato())

    def fai(c):
        nonlocal prima
        p.fav_step(c)
        dopo = json.loads(p.fav_stato())
        turni.append({"c": c, "prima": prima, "dopo": dopo})
        prima = dopo

    for c in comandi:
        if not prima.get("dialog"):
            v = prima["counters"]
            if v.get("sete", 0) >= 5 and v.get("acqua", 0) >= 1:
                fai("bevi")
            if v.get("fame", 0) >= 6 and v.get("cibo", 0) >= 1:
                fai("mangia qualcosa")
        fai(c)
    return turni


def main():
    z = percorsi.Z1_Z4
    i_vito = z.index("parla con Vito")
    scene = {
        # il percorso del finale A: gli oggetti, il pozzo, il cane sviato, la pompa, i baratti, la sorgente
        "A_peppe": gioca(percorsi.comandi("A_peppe")),
        # il cane ucciso col coltello, il fucile posato al guado e la veglia: Cosimo scarica il fucile
        "H_veglia": gioca(percorsi.comandi("H_veglia")),
        # lo sparo
        "E_fucile": gioca(percorsi.comandi("E_fucile")),
        # Vito battuto con la chiave inglese
        "vito_chiave": gioca(z[:i_vito] + ["sud", "prendi chiave inglese", "nord"] + ["attacca Vito"] * 4),
        # Vito a mani nude, una volta, e il suo tubo di ferro
        "vito_mani": gioca(z[:i_vito] + ["lascia coltello", "attacca Vito", "aspetta"]),
        # il bluff con la pistola
        "bluff": gioca(z[:i_vito] + ["nord", "prendi pistola", "sud", "minaccia Vito"]),
        # il cane a mani nude e la foto raddrizzata
        "cane_mani": gioca(["nord", "nord", "raddrizza la foto", "prendi mappa", "sud", "ovest", "ovest", "ovest", "sud",
                            "attacca il cane"]),
    }
    json.dump(scene, sys.stdout, ensure_ascii=False)


if __name__ == "__main__":
    main()
