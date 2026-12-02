# ====================================================================
#  La scelta delle prese dei rumori: tre prese per rumore, misurate.
# --------------------------------------------------------------------
#  Per ogni codice del censimento (pre-produzione/14-oggetti-e-azioni.md) legge le tre prese effetti/master/<codice>_{1,2,3}.mp3 e
#  ne misura:
#    pulizia  di quanto il corpo del rumore sta sopra il suo fondo (dB fra il 95° e il 10° percentile dell'inviluppo): una presa
#             sporca di fruscio, o tutta piena, ne ha poca;
#    attiva   quanto dura la parte che si sente (sopra -30 dB dal picco), contro la durata chiesta;
#    attacco  quando comincia (un rumore che arriva tardi fa aspettare la voce per niente);
#    colpi    quanti eventi separati ha (un oggetto preso ne vuole pochi; un sorso uno);
#    tosato   se tocca lo zero digitale.
#  Propone la presa col punteggio migliore (pulizia, meno lo scarto dalla durata chiesta, meno l'attacco tardo, meno i colpi di
#  troppo); le scelte decise si scrivono in strumenti/rumori.py (PRESE). Con --spettri <cartella> disegna lo spettrogramma di ogni
#  presa, per guardarle.
#  Uso (dalla cartella del progetto):  python strumenti/rumori-analisi.py <rumori-da-generare.json> [--spettri <cartella>]
#  Servono ffmpeg e numpy.
# ====================================================================
import json, os, subprocess, sys
import numpy as np

RADICE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
M = os.path.join(RADICE, "effetti", "master")
SR = 48000


def leggi(p):
    b = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(b, dtype=np.float32).astype(np.float64)


def misura(p):
    x = leggi(p)
    w = int(SR * 0.01)
    e = np.sqrt(np.convolve(x ** 2, np.ones(w) / w, mode="same")) + 1e-9
    db = 20 * np.log10(e / e.max())
    sopra = np.where(db > -30)[0]
    attiva = (sopra[-1] - sopra[0]) / SR if len(sopra) else 0.0
    attacco = sopra[0] / SR if len(sopra) else 99.0
    pulizia = np.percentile(db, 95) - np.percentile(db, 10)
    # eventi: risalite oltre -12 dB dal picco dopo almeno 80 ms sotto -20
    colpi, giu, sotto_da = 0, True, 0
    for i in range(0, len(db), w):
        if db[i] > -12 and giu:
            colpi += 1
            giu = False
        elif db[i] < -20:
            sotto_da += 1
            if sotto_da * 0.01 >= 0.08:
                giu = True
        else:
            sotto_da = 0
    return {"pulizia": round(float(pulizia), 1), "attiva": round(float(attiva), 2), "attacco": round(float(attacco), 2),
            "colpi": colpi, "tosato": bool(np.abs(x).max() > 0.995)}


def punteggio(m, durata, codice):
    voluti = 1 if codice.startswith(("AZ01", "AZ02", "AZ15", "AZ16", "AZ17", "AZ20", "AZ21", "AZ22", "AZ23", "AZ27", "AZ28")) else 3
    s = m["pulizia"] - 8 * abs(m["attiva"] - 0.8 * durata) / durata - 6 * max(0, m["attacco"] - 0.15) - 2 * max(0, m["colpi"] - voluti)
    return round(s - (20 if m["tosato"] else 0) - (30 if m["attiva"] < 0.12 else 0), 1)


def main():
    elenco = json.load(open(sys.argv[1], encoding="utf-8"))
    spettri = sys.argv[sys.argv.index("--spettri") + 1] if "--spettri" in sys.argv else None
    if spettri:
        os.makedirs(spettri, exist_ok=True)
    scelte = {}
    for v in elenco:
        c, d = v["codice"], v["durata"]
        righe = []
        for n in (1, 2, 3):
            p = os.path.join(M, f"{c}_{n}.mp3")
            if not os.path.exists(p):
                continue
            m = misura(p)
            m["punteggio"] = punteggio(m, d, c)
            righe.append((n, m))
            if spettri:
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", p, "-lavfi", "showspectrumpic=s=600x200:legend=0:scale=log:mode=combined",
                                os.path.join(spettri, f"{c}_{n}.png")])
        if not righe:
            print(f"{c:6s} nessuna presa")
            continue
        n, m = max(righe, key=lambda r: r[1]["punteggio"])
        scelte[c] = f"{c}_{n}"
        print(f"{c:6s} {d:4.1f}s  " + "  ".join(f"{k}: p{r['pulizia']:5.1f} a{r['attiva']:4.2f} t{r['attacco']:4.2f} c{r['colpi']} "
                                               f"→{r['punteggio']:6.1f}" for k, r in righe) + f"   ⇒ {n}")
    print(json.dumps(scelte, ensure_ascii=False))


if __name__ == "__main__":
    main()
