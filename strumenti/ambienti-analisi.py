# ====================================================================
#  L'analisi dei giri d'ambiente come suonano nel gioco: volume, spettro, picchi.
# --------------------------------------------------------------------
#  Prende i giri di app/public/ambienti/ col guadagno che hanno nel gioco (il `livello` dell'indice, il 30 di gioco/ambiente.ts,
#  0,7 per gli accenti) e li mette accanto alla voce (un campione di battute del doppiaggio, a 0,9 dal bus) e alla musica della loro
#  zona (a 0,45). Per ognuno stampa:
#    LUFS   la loudness EBU R128 nel gioco (la misura del mix: −23 sarebbe la voce);
#    dBA    il livello pesato A, che a volumi bassi segue l'orecchio meglio della curva K dei LUFS: a parità di LUFS, chi ha più
#           dBA ha più acuti e si sente di più;
#    acuti  quanta energia sta fra 2 e 10 kHz, dove l'orecchio è più sensibile (cicale, fruscio, crepitii, acqua), in dB sul totale;
#    picchi di quanto i 100 ms più forti superano la media (un'imposta che sbatte, una pompa, un bicchiere);
#    voce   di quanto, fra 1 e 4 kHz (dove si capiscono le parole), l'ambiente sotto la voce resta sotto la voce: più è vicino a 0,
#           più disturba il narratore;
#    musica di quanto, nella banda dove sporge di più fra 2 e 12 kHz, l'ambiente supera la musica della zona: sopra lo 0 lo si sente
#           «uscire» dalla musica.
#  E propone il RITOCCO (dB) che serve a ognuno per stare dentro tre limiti, scelti il 2 dicembre 2026 quando Simone ha sentito che
#  «alcuni suoni ambientali andrebbero abbassati del 50% e altri di molto meno»: non più di −42 dBA; sotto la voce, almeno 12 dB sotto
#  di lei fra 1 e 4 kHz; i 100 ms più forti non oltre −28 dBA. Vale il limite più severo, mai oltre −6 dB (la metà), a mezzi dB. I
#  ritocchi decisi si scrivono in strumenti/ambienti.py (RITOCCHI); rifatto l'indice, questa analisi deve proporre 0 per tutti.
#  Uso (dalla cartella del progetto):  python strumenti/ambienti-analisi.py
#  Servono ffmpeg, numpy e scipy.
# ====================================================================
import json, os, random, re, subprocess
import numpy as np
from scipy.signal import welch, lfilter, bilinear

RADICE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(RADICE, "app", "public")
SR = 48000
AMBIENTE, MUSICA, VOCE, ACCENTO, SOTTO_LA_VOCE = 0.3 * 0.9, 0.5 * 0.9, 0.9, 0.7, 0.6
MAX_DBA, MARGINE_VOCE, MAX_PICCO, TAGLIO_MASSIMO = -42.0, -12.0, -28.0, -6.0
ZONA_DI = {"pozzo": "z2", "diga": "z3", "fondale": "z3", "sottopasso": "z4", "discesa": "z4", "osteria": "z5", "sorgente": "z6",
           "guado": "z7", "strada": "z7", "cane": "z5"}


def leggi(percorso, secondi=None):
    a = ["ffmpeg", "-v", "error", "-i", percorso, "-ac", "2", "-ar", str(SR)] + (["-t", str(secondi)] if secondi else []) + ["-f", "f32le", "-"]
    y = np.frombuffer(subprocess.run(a, capture_output=True, check=True).stdout, dtype=np.float32)
    return y.reshape(-1, 2).astype(np.float64)


def lufs(y):
    """Loudness integrata EBU R128 (con ffmpeg, su un WAV temporaneo)."""
    p = os.path.join(os.environ.get("TEMP", "/tmp"), "analisi-ambienti.f32")
    y.astype(np.float32).tofile(p)
    err = subprocess.run(["ffmpeg", "-nostats", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", p, "-af", "ebur128", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    os.remove(p)
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", err)[-1])


def pesa_a(x):
    """Filtro di pesatura A (IEC 61672), in digitale con la trasformata bilineare."""
    f1, f2, f3, f4 = 20.598997, 107.65265, 737.86223, 12194.217
    num = [(2 * np.pi * f4) ** 2 * 10 ** (1.9997 / 20), 0, 0, 0, 0]
    den = np.polymul([1, 4 * np.pi * f4, (2 * np.pi * f4) ** 2], [1, 4 * np.pi * f1, (2 * np.pi * f1) ** 2])
    den = np.polymul(np.polymul(den, [1, 2 * np.pi * f3]), [1, 2 * np.pi * f2])
    b, a = bilinear(num, den, SR)
    return lfilter(b, a, x, axis=0)


def db(p):
    return 10 * np.log10(max(p, 1e-20))


def spettro(y):
    f, p = welch(y, fs=SR, nperseg=8192, axis=0)
    return f, p.sum(axis=1)                       # le potenze dei due canali sommate, come fa la loudness


def bande(f, p):
    """Terzi d'ottava da 63 Hz a 16 kHz: frequenza centrale → livello (dB)."""
    out = {}
    for c in 1000 * 2 ** (np.arange(-14, 13) / 3):
        sel = (f >= c / 2 ** (1 / 6)) & (f < c * 2 ** (1 / 6))
        out[c] = db(p[sel].sum())
    return out


def main():
    indice = json.load(open(os.path.join(PUB, "ambienti", "indice.json"), encoding="utf-8"))["ambienti"]
    # la voce: un campione di battute del doppiaggio, sempre lo stesso
    random.seed(7)
    file_voce = sorted(f for f in os.listdir(os.path.join(PUB, "voce")) if f.endswith(".opus"))
    voce = np.concatenate([leggi(os.path.join(PUB, "voce", f)) for f in random.sample(file_voce, 60)]) * VOCE
    fv, pv = spettro(voce)
    bv = bande(fv, pv)
    musiche = {}
    print(f"voce (campione di 60 battute): {lufs(voce):.1f} LUFS\n")
    print(f"{'giro':11s} {'LUFS':>6s} {'dBA':>6s} {'acuti':>6s} {'picchi':>6s} {'voce':>6s} {'musica':>7s} {'sporge':>8s} {'ritocco':>8s}")
    risultati = {}
    for chiave, v in indice.items():
        zona = ZONA_DI.get(chiave, chiave)
        g = AMBIENTE * v["livello"] * (ACCENTO if chiave in ZONA_DI else 1)
        y = leggi(os.path.join(PUB, "ambienti", v["file"])) * g
        if zona not in musiche:
            musiche[zona] = leggi(os.path.join(PUB, "musica", f"{zona}.opus"), 120) * MUSICA
        fm, pm = spettro(musiche[zona])
        bm = bande(fm, pm)
        f, p = spettro(y)
        b = bande(f, p)
        tot = db(p.sum())
        acuti = db(p[(f >= 2000) & (f < 10000)].sum()) - tot
        ya = pesa_a(y)
        dba = db((ya ** 2).sum(axis=1).mean())
        n = SR // 10
        corti = [db((ya[i:i + n] ** 2).sum(axis=1).mean()) for i in range(0, len(ya) - n, n)]
        picchi = max(corti) - dba
        voce_ = max(b[c] + 20 * np.log10(SOTTO_LA_VOCE) - bv[c] for c in b if 1000 <= c <= 4100)
        sopra = {c: b[c] - bm[c] for c in b if 2000 <= c <= 12700}
        cs = max(sopra, key=sopra.get)
        ritocco = min(0.0, MAX_DBA - dba, MARGINE_VOCE - voce_, MAX_PICCO - (dba + picchi))
        ritocco = min(0.0, max(TAGLIO_MASSIMO - v.get("ritocco", 0.0), round(ritocco * 2) / 2)) + 0.0   # in tutto, mai oltre la metà
        risultati[chiave] = dict(lufs=lufs(y), dba=dba, acuti=acuti, picchi=picchi, voce=voce_, musica=sopra[cs], banda=cs, ritocco=ritocco)
        r = risultati[chiave]
        print(f"{chiave:11s} {r['lufs']:6.1f} {r['dba']:6.1f} {r['acuti']:6.1f} {r['picchi']:6.1f} {r['voce']:6.1f} {r['musica']:7.1f} "
              f"{cs / 1000:5.1f} kHz {ritocco:+7.1f}")
    with open(os.path.join(os.environ.get("TEMP", "/tmp"), "analisi-ambienti.json"), "w", encoding="utf-8") as fh:
        json.dump(risultati, fh, indent=1)


if __name__ == "__main__":
    main()
