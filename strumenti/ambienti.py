# ====================================================================
#  Gli ambienti della partita, dalle prese di ElevenLabs ai file Opus.
# --------------------------------------------------------------------
#  Dalle prese scelte in effetti/master/ (fuori da git: sviluppo/REGISTRO.md, M18) ai giri di app/public/ambienti/: ogni presa
#  (30 s, già in giro continuo) resta intera e in stereo, va al picco di -1,5 dBFS e diventa un Opus a 48 kHz, 96 kbit/s. Poi se ne
#  misura la loudness (EBU R128) e l'indice dice di quanto alzarla o abbassarla nel gioco (`livello`) perché suoni come un file a
#  -23 LUFS, come la voce e la musica: così il mix di gioco/ambiente.ts parla di proporzioni vere. Le prese quasi silenziose (l'invaso,
#  le gocce) non si gonfiano oltre +6 dB: restano più quiete delle altre, com'è giusto.
#  Gli ambienti stanno fuori da app/public/effetti/ perché quelli si decodificano tutti all'avvio; questi si caricano uno per volta,
#  quando servono (gioco/ambiente.ts). Censimento e scelte: pre-produzione/13-ambienti.md; prese e prompt: effetti/LEGGIMI.md.
#
#  Sopra la misura, un RITOCCO per giro (qui sotto), deciso con l'analisi di strumenti/ambienti-analisi.py.
#
#  Uso (dalla cartella del progetto):  python strumenti/ambienti.py
#  Servono ffmpeg e numpy.
# ====================================================================
import json, os, re, subprocess, tempfile
import numpy as np

RADICE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
M = os.path.join(RADICE, "effetti", "master")
USCITA = os.path.join(RADICE, "app", "public", "ambienti")
SR = 48000
PICCO = 10 ** (-1.5 / 20)
BERSAGLIO = -23.0           # LUFS: la stessa misura della voce e della musica
ALZA_AL_MASSIMO = 2.0       # +6 dB: oltre, una presa quasi silenziosa diventerebbe solo fruscio
LICENZA = ("Ambienti generati con ElevenLabs Sound Effects (elevenlabs.io) con l'abbonamento a pagamento dell'autore, che ne "
           "permette l'uso commerciale: esclusi dalla licenza CC BY-SA del gioco, si ridistribuiscono solo come parte del gioco e "
           "non come file audio a sé; chi fa un'opera derivata li toglie (il gioco va avanti senza ambienti) o li sostituisce "
           "(LICENSE-CONTENUTI.md).")

# chiave → presa (effetti/master/<presa>.mp3). Letti di zona e accenti di luogo: pre-produzione/13-ambienti.md.
PRESE = {
    "z1": "Z1_1",           # Acquaviva, il paese mezzo vuoto (scelta di Simone, 2 dicembre 2026)
    "z2": "Z2_1",           # la piana: cicale lontane, calura
    "z3": "Z3_1",           # l'invaso morto: quasi niente, la terra che scricchiola
    "z4": "Z4_1",           # la statale: vento nei guardrail
    "z5": "Z5_1",           # il paese dei vivi: voci lontane, una porta, passi
    "z6": "Z6_1",           # le colline: vento sulla pietra e sulla ginestra
    "z7": "Z7_1",           # il guado: greto secco, un filo d'acqua lontano
    "pozzo": "AC1_1",       # eco profonda, una goccia nel buio
    "diga": "AC2_1",        # vento sul muro di cemento, il ferro della pompa
    "fondale": "AC3_1",     # pozze salmastre, il sale che crepita
    "sottopasso": "AC4_1",  # gocce sotto la volta
    "discesa": "AC5_1",     # un paese che si annuncia, lontano
    "osteria": "AC6_1",     # il fuoco di legna, un bicchiere, il banco
    "sorgente": "AC7_1",    # acqua viva dalla roccia
    "guado": "AC8_1",       # acqua bassa tra le pietre
    "strada": "AC9_1",      # il vento nelle finestre vuote, un'imposta che batte
    "cane": "AC10_1",       # un cane che abbaia lontano, alla porta del paese (chiesto da Simone, 2 dicembre 2026)
}

# i ritocchi a orecchio misurato (dB, sul livello che porta a −23 LUFS): proposti da strumenti/ambienti-analisi.py il 2 dicembre 2026,
# quando Simone ha sentito che «alcuni suoni ambientali andrebbero abbassati del 50% e altri di molto meno». A metà (−6 dB) i più
# chiari, che coprono la voce fra 1 e 4 kHz: il vento delle colline, il greto del guado, la sorgente, l'acqua del guado.
# Il paese (z5): −2 per i picchi, poi tolte le due porte (TAGLI) la sua loudness è scesa e la normalizzazione avrebbe alzato il resto
# di 15 dB: −17 lo tiene al volume che Simone ha sentito e approvato («la porta di paese ok»).
RITOCCHI = {
    "z1": -1.5, "z2": -3.5, "z3": -1.0, "z4": -3.0, "z5": -17.0, "z6": -6.0, "z7": -6.0,
    "pozzo": 0.0, "diga": 0.0, "fondale": -3.0, "sottopasso": -3.0, "discesa": -1.0, "osteria": -2.0,
    "sorgente": -5.5, "guado": -5.5, "strada": -0.5, "cane": 0.0,
}

# i tratti da togliere da una presa (secondi, da–a): sfumati in 30 ms fino a −40 dB. Nel letto del paese due porte sbattevano vicine
# e asciutte, «come se si fosse in interni» (Simone, 2 dicembre 2026, sulla piazzetta): via, il resto della presa resta com'era.
TAGLI = {
    "z5": [(15.15, 15.95), (22.45, 23.35)],
}
SFUMA_TAGLIO = 0.03


def taglia(y, tratti):
    """Abbassa di 40 dB i tratti dati di un segnale stereo interlacciato, con rampe brevi ai bordi."""
    t = np.arange(len(y) // 2) / SR
    g = np.ones_like(t)
    for a, b in tratti:
        dentro = np.clip(np.minimum((t - a) / SFUMA_TAGLIO, (b - t) / SFUMA_TAGLIO), 0, 1)
        g = np.minimum(g, 1 - dentro * (1 - 10 ** (-40 / 20)))
    return (y.reshape(-1, 2) * g[:, None]).reshape(-1).astype(np.float32)


def loudness(percorso):
    err = subprocess.run(["ffmpeg", "-nostats", "-i", percorso, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", err)[-1])


def main():
    os.makedirs(USCITA, exist_ok=True)
    tmp = tempfile.mkdtemp(prefix="ambienti-")
    indice = {"formato": 1, "frequenza": SR, "bersaglio": BERSAGLIO, "licenza": LICENZA, "ambienti": {}}
    for chiave, presa in PRESE.items():
        b = subprocess.run(["ffmpeg", "-v", "error", "-i", os.path.join(M, presa + ".mp3"), "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"],
                           capture_output=True, check=True).stdout
        y = np.frombuffer(b, dtype=np.float32).copy()
        if chiave in TAGLI:
            y = taglia(y, TAGLI[chiave])
        y = (y / max(np.abs(y).max(), 1e-9) * PICCO).astype(np.float32)
        grezzo = os.path.join(tmp, chiave + ".f32")
        y.tofile(grezzo)
        nome = f"{chiave}.opus"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", grezzo,
                        "-c:a", "libopus", "-b:a", "96k", "-application", "audio", os.path.join(USCITA, nome)], check=True)
        os.remove(grezzo)
        lufs = loudness(os.path.join(USCITA, nome))
        ritocco = RITOCCHI.get(chiave, 0.0)
        livello = min(ALZA_AL_MASSIMO, 10 ** ((BERSAGLIO - lufs) / 20)) * 10 ** (ritocco / 20)
        indice["ambienti"][chiave] = {"file": nome, "presa": presa, "durata": round(len(y) / 2 / SR, 3),
                                      "lufs": round(lufs, 1), "ritocco": ritocco, "livello": round(livello, 3)}
        print(f"{chiave:11s} {presa:6s} {lufs:6.1f} LUFS  ritocco {ritocco:+4.1f} dB  livello {livello:5.3f}  ({20 * np.log10(livello):+5.1f} dB)")
    with open(os.path.join(USCITA, "indice.json"), "w", encoding="utf-8", newline="\n") as f:
        f.write(json.dumps(indice, ensure_ascii=False, indent=1) + "\n")


if __name__ == "__main__":
    main()
