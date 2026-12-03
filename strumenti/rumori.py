# ====================================================================
#  I rumori di oggetti e azioni, dalle prese di ElevenLabs ai file Opus.
# --------------------------------------------------------------------
#  Dalle prese scelte in effetti/master/ (fuori da git: sviluppo/REGISTRO.md, M18) ai rumori di app/public/rumori/: toglie il
#  silenzio in testa e in coda, porta ogni rumore al picco di -1,5 dBFS, lo scrive in Opus mono a 48 kHz, 64 kbit/s; poi ne misura
#  la loudness MOMENTANEA più alta (EBU R128, finestre di 400 ms: un rumore breve non ha una loudness integrata che dica qualcosa)
#  e l'indice dice di quanto alzarlo o abbassarlo nel gioco (`livello`) perché quel picco cada dove deve, rispetto alla voce (le
#  battute del doppiaggio hanno il loro picco momentaneo intorno a -20 LUFS): gli oggetti più sotto, i colpi più su, lo sparo quasi
#  alla voce. Tre rumori vengono dagli effetti del trailer (app/public/effetti/): il biglietto, la busta, il libro.
#  Quale presa per ogni rumore: la tabella PRESE (scelte con strumenti/rumori-analisi.py). Censimento e decisioni:
#  pre-produzione/14-oggetti-e-azioni.md; prompt: effetti/LEGGIMI.md.
#
#  Uso (dalla cartella del progetto):  python strumenti/rumori.py
#  Servono ffmpeg e numpy.
# ====================================================================
import json, os, re, subprocess, tempfile
import numpy as np

RADICE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
M = os.path.join(RADICE, "effetti", "master")
EFFETTI = os.path.join(RADICE, "app", "public", "effetti")
USCITA = os.path.join(RADICE, "app", "public", "rumori")
SR = 48000
PICCO = 10 ** (-1.5 / 20)
LICENZA = ("Rumori generati con ElevenLabs Sound Effects (elevenlabs.io) con l'abbonamento a pagamento dell'autore, che ne "
           "permette l'uso commerciale: esclusi dalla licenza CC BY-SA del gioco, si ridistribuiscono solo come parte del gioco e "
           "non come file audio a sé; chi fa un'opera derivata li toglie (il gioco va avanti senza rumori) o li sostituisce "
           "(LICENSE-CONTENUTI.md).")

# dove cade il picco momentaneo di ogni famiglia (LUFS; la voce sta intorno a -20)
BERSAGLI = {"oggetto": -30.0, "azione": -28.0, "colpo": -25.0, "sparo": -21.0}

# chiave del gioco (gioco/rumori.ts) → (codice del censimento, famiglia)
RUMORI = {
    "mappa": ("OG01", "oggetto"), "orologio": ("OG02", "oggetto"), "coltello": ("OG03", "oggetto"), "filtro": ("OG04", "oggetto"),
    "pastiglie": ("OG05", "oggetto"), "damigiana": ("OG06", "oggetto"), "occhiali": ("OG07", "oggetto"), "batteria": ("OG08", "oggetto"),
    "diario": ("OG09", "oggetto"), "cristalli": ("OG10", "oggetto"), "borsa": ("OG11", "oggetto"), "stecca": ("OG12", "oggetto"),
    "pistola": ("OG13", "oggetto"), "cartucce": ("OG14", "oggetto"), "giubbotto": ("OG15", "oggetto"), "benzina": ("OG16", "oggetto"),
    "chiave-inglese": ("OG17", "oggetto"), "medicine": ("OG18", "oggetto"), "lasciapassare": ("OG19", "oggetto"),
    "registro": ("OG20", "oggetto"), "giocattolo": ("OG21", "oggetto"), "anello": ("OG22", "oggetto"), "santino": ("OG23", "oggetto"),
    "coperta": ("OG24", "oggetto"), "lettera": ("OG25", "oggetto"), "fucile": ("OG26", "oggetto"), "biglietto": ("OG27", "oggetto"),
    "bevi-1": ("AZ01a", "azione"), "bevi-2": ("AZ01b", "azione"), "bevi-3": ("AZ01c", "azione"), "tanica-vuota": ("AZ02", "azione"),
    "mangia": ("AZ03", "azione"), "pozzo": ("AZ04", "azione"), "pompa": ("AZ05", "azione"), "sorgente": ("AZ06", "azione"),
    "versa": ("AZ07", "azione"), "conserve": ("AZ08", "azione"), "banco": ("AZ09", "azione"), "foto": ("AZ10", "azione"),
    "grata": ("AZ11", "azione"), "medicine-apre": ("AZ12", "azione"), "formaggio": ("AZ13", "azione"),
    "ringhio": ("AZ14", "colpo"), "morso": ("AZ15", "colpo"), "cane-pugno": ("AZ16", "colpo"), "cane-coltello": ("AZ17", "colpo"),
    "cane-crolla": ("AZ18", "colpo"), "cane-scappa": ("AZ19", "azione"),
    "pugno": ("AZ20", "colpo"), "vito-chiave": ("AZ21", "colpo"), "vito-coltello": ("AZ22", "colpo"), "tubo": ("AZ23", "colpo"),
    "vito-crolla": ("AZ24", "colpo"), "pistola-fuori": ("AZ25", "azione"), "sbarra": ("AZ26", "azione"),
    "sparo": ("AZ27", "sparo"), "clic": ("AZ28", "azione"), "cosimo-mani": ("AZ29", "colpo"), "fucile-aperto": ("AZ30", "azione"),
}

# la presa scelta per ogni codice (effetti/master/<presa>.mp3), o un effetto del trailer («effetti:<file>»)
# Scelte il 2 dicembre 2026 con strumenti/rumori-analisi.py e guardando gli spettrogrammi; a mano due: la chiave inglese su Vito
# (AZ21_2, la presa senza la lunga risonanza di un ferro battuto: è un colpo su una spalla) e il clic della pistola scarica (AZ28_1,
# un clic solo, secco).
PRESE = {
    "OG01": "OG01_2", "OG02": "OG02_1", "OG03": "OG03_1", "OG04": "OG04_3", "OG05": "OG05_2", "OG06": "OG06_1",
    "OG07": "OG07_3", "OG08": "OG08_1", "OG09": "OG09_3", "OG10": "OG10_3", "OG11": "OG11_2", "OG12": "OG12_2",
    "OG13": "OG13_3", "OG14": "OG14_3", "OG15": "OG15_1", "OG16": "OG16_1", "OG17": "OG17_3", "OG18": "OG18_3",
    "OG19": "OG19_1", "OG21": "OG21_2", "OG22": "OG22_2", "OG23": "OG23_2", "OG24": "OG24_3", "OG26": "OG26_2",
    "AZ01a": "AZ01a_2", "AZ01b": "AZ01b_2", "AZ01c": "AZ01c_3", "AZ02": "AZ02_3", "AZ03": "AZ03_1", "AZ04": "AZ04_1",
    "AZ05": "AZ05_1", "AZ06": "AZ06_1", "AZ07": "AZ07_1", "AZ08": "AZ08_2", "AZ09": "AZ09_1", "AZ10": "AZ10_3",
    "AZ11": "AZ11_1", "AZ12": "AZ12_2", "AZ13": "AZ13_2", "AZ14": "AZ14_1", "AZ15": "AZ15_1", "AZ16": "AZ16_1",
    "AZ17": "AZ17_3", "AZ18": "AZ18_3", "AZ19": "AZ19_3", "AZ20": "AZ20_3", "AZ21": "AZ21_2", "AZ22": "AZ22_1",
    "AZ23": "AZ23_1", "AZ24": "AZ24_3", "AZ25": "AZ25_1", "AZ26": "AZ26_2", "AZ27": "AZ27_3", "AZ28": "AZ28_1",
    "AZ29": "AZ29_1", "AZ30": "AZ30_2",
    "OG20": "effetti:libro-1.opus", "OG25": "effetti:busta-1.opus", "OG27": "effetti:biglietto-1.opus",
}

# ritocchi a orecchio misurato, in dB, sopra il bersaglio della famiglia
RITOCCHI = {}


def leggi(percorso):
    b = subprocess.run(["ffmpeg", "-v", "error", "-i", percorso, "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"],
                       capture_output=True, check=True).stdout
    return np.frombuffer(b, dtype=np.float32).copy()


def inviluppo(x, ms=5):
    w = max(1, int(SR * ms / 1000))
    return np.sqrt(np.convolve(x ** 2, np.ones(w) / w, mode="same"))


def rifila(x, testa_db=-40, coda_db=-50, dissolvi=0.04):
    """Toglie il silenzio in testa (fino a 5 ms prima dell'attacco) e in coda (sotto coda_db dal picco), sfuma i bordi."""
    e = inviluppo(x)
    p = e.max()
    sopra = np.where(e > p * 10 ** (testa_db / 20))[0]
    a = max(0, sopra[0] - int(SR * 0.005))
    sopra = np.where(e > p * 10 ** (coda_db / 20))[0]
    b = min(len(x), sopra[-1] + int(SR * 0.02))
    y = x[a:b].copy()
    n = min(len(y) // 3, int(SR * dissolvi))
    if n > 0:
        y[-n:] *= np.linspace(1, 0, n) ** 2
    m = min(len(y), int(SR * 0.003))
    y[:m] *= np.linspace(0, 1, m)
    return y


def picco_momentaneo(percorso):
    """La loudness momentanea più alta (LUFS), con un secondo di silenzio dopo perché anche un rumore brevissimo abbia le sue finestre."""
    err = subprocess.run(["ffmpeg", "-nostats", "-i", percorso, "-af", "apad=pad_dur=1,ebur128", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    valori = [float(v) for v in re.findall(r"M:\s*(-?[\d.]+)", err)]
    return max(valori)


def main():
    os.makedirs(USCITA, exist_ok=True)
    tmp = tempfile.mkdtemp(prefix="rumori-")
    indice = {"formato": 1, "frequenza": SR, "bersagli": BERSAGLI, "licenza": LICENZA, "rumori": {}}
    for chiave, (codice, famiglia) in RUMORI.items():
        presa = PRESE.get(codice)
        if not presa:
            print(f"{chiave:15s} {codice:6s} manca la presa: salto")
            continue
        sorgente = os.path.join(EFFETTI, presa[8:]) if presa.startswith("effetti:") else os.path.join(M, presa + ".mp3")
        y = rifila(leggi(sorgente))
        y = (y / max(np.abs(y).max(), 1e-9) * PICCO).astype(np.float32)
        grezzo = os.path.join(tmp, chiave + ".f32")
        y.tofile(grezzo)
        nome = f"{chiave}.opus"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", grezzo,
                        "-c:a", "libopus", "-b:a", "64k", "-application", "audio", os.path.join(USCITA, nome)], check=True)
        os.remove(grezzo)
        mm = picco_momentaneo(os.path.join(USCITA, nome))
        ritocco = RITOCCHI.get(chiave, 0.0)
        livello = min(4.0, 10 ** ((BERSAGLI[famiglia] - mm) / 20)) * 10 ** (ritocco / 20)
        indice["rumori"][chiave] = {"file": nome, "codice": codice, "presa": presa, "durata": round(len(y) / SR, 3),
                                    "picco_momentaneo": round(mm, 1), "ritocco": ritocco, "livello": round(livello, 3)}
        print(f"{chiave:15s} {presa:22s} {len(y) / SR:5.2f} s  M {mm:6.1f}  livello {livello:5.3f}")
    with open(os.path.join(USCITA, "indice.json"), "w", encoding="utf-8", newline="\n") as f:
        f.write(json.dumps(indice, ensure_ascii=False, indent=1) + "\n")


if __name__ == "__main__":
    main()
