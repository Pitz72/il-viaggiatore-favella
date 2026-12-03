// ====================================================================
//  Gli ambienti della partita (pre-produzione/13-ambienti.md).
// --------------------------------------------------------------------
//  Sotto la musica di ogni zona, un LETTO: l'aria della zona (vento, cicale,
//  voci lontane, acqua), un effetto ElevenLabs di 30 secondi che gira in tondo
//  (public/ambienti/, scritto da strumenti/ambienti.py). Sopra, in dieci luoghi,
//  un ACCENTO: un giro suo, solo dove il testo lo chiede (il pozzo, la diga, il
//  fuoco dell'osteria, l'acqua del guado…), e alla porta del paese un cane lontano.
//
//  · Il mix (Simone, 2 dicembre 2026): se la voce è 100, la musica è 50 e
//    l'ambiente 30. Ogni giro si porta prima alla misura della voce e della
//    musica (−23 LUFS: il `livello` dell'indice), poi scende al suo 30.
//  · Nella stessa zona il letto continua da un luogo all'altro; cambiando zona
//    i due letti si danno il cambio in dissolvenza. Gli accenti entrano ed
//    escono in un paio di secondi.
//  · Negli interni si sente la zona da fuori: lo stesso filtro della musica
//    (gioco/musica.ts, DENTRO), più basso e senza gli acuti.
//  · Luogo per luogo, l'orecchio di Simone (LUOGHI): dove il letto si sente
//    troppo, scende.
//  · Dopo lo sparo al guado («Il colpo parte e copre il rumore del greto. Poi
//    solo il vento»), il greto tace e al guado resta il vento delle colline.
//  · Quando il narratore parla l'ambiente scende un poco, come la musica.
//  · Sul canale «ambiente» del bus sonoro (lib/suono.ts): il cursore Ambiente
//    delle opzioni, il generale, il mono, il silenzio in secondo piano.
//  · Alla soglia, alla fine del viaggio e lasciando la partita si spegne.
//  · Un giro decodificato pesa (30 s stereo, circa 11 MB): si carica quando
//    serve e in memoria restano solo quelli che suonano o sfumano.
//  · Se un giro non c'è (tolto per la licenza, o la rete non risponde), quel
//    luogo resta senza ambiente: il gioco va avanti.
// ====================================================================
import { canale } from "../lib/suono";
import { APERTO, DENTRO } from "./musica";
import { voce } from "./voce";

const BASE = `${import.meta.env.BASE_URL}ambienti/`;

/** Il letto di ogni zona (le chiavi di public/ambienti/indice.json). */
const LETTI: Readonly<Record<string, string>> = {
  z1: "z1", z2: "z2", z3: "z3", z4: "z4", z5: "z5", z6: "z6", z7: "z7",
};
/** Gli accenti, luogo per luogo (gli id di data/viaggiatore.ts → le chiavi dell'indice). */
const ACCENTI: Readonly<Record<string, string>> = {
  pozzo: "pozzo", diga: "diga", fondale: "fondale", sottopasso: "sottopasso", discesa: "discesa",
  osteria: "osteria", sorgente: "sorgente", guado: "guado", strada: "strada",
  porta: "cane",                                       // un cane lontano (Simone, 2 dicembre 2026)
};

/**
 * Il volume luogo per luogo, sopra il 30 (letto e accento insieme): l'ascolto di Simone sui frammenti registrati,
 * 2 dicembre 2026 («La Piazza, abbassa del 30%», «Casa −25%»…). Il resto dei luoghi a 1.
 */
const LUOGHI: Readonly<Record<string, number>> = {
  piazza: 0.7, casa: 0.75, bar: 0.75, margine: 0.75,   // Acquaviva
  tratto: 0.8,                                         // la piana
  conca: 0.85,                                         // l'invaso
  sentiero: 0.85, valico: 0.7,                         // le colline
  guado: 0.8,                                          // il guado
};

/** Il livello dell'ambiente: 30 dove la voce è 100 (la voce esce a 0,9 dal bus: lib/suono.ts, TARATURA). */
const LIVELLO = 0.3 * 0.9;
/** Un accento rispetto al letto: sopra il letto, insieme, non deve passare di molto il suo 30. */
const ACCENTO = 0.7;
/** Quanto scende mentre il narratore parla, e quanto aspetta a risalire dopo. */
const SOTTO_LA_VOCE = 0.6;
const SCENDE = 0.15, SALE = 0.9, ASPETTA_A_SALIRE = 0.8;
/** Le dissolvenze: fra due zone (come la musica), per un accento, per spegnere. */
const DISSOLVENZA = 3.5;
const ACCENTO_ENTRA = 2.5;
const SPEGNI = 2.5;
/** Dopo lo sparo il greto si spegne di colpo e sale il vento. */
const DOPO_LO_SPARO = 0.6;

interface Voce { file: string; durata: number; livello: number }
interface Indice { formato: number; ambienti: Record<string, Voce> }
interface Suona { chiave: string; src: AudioBufferSourceNode; gain: GainNode }

class Ambiente {
  private ctx: AudioContext | null = null;
  private filtro: BiquadFilterNode | null = null;
  private dentro: GainNode | null = null;
  private sotto: GainNode | null = null;
  private indice: Promise<Indice | null> | null = null;
  private buffer = new Map<string, Promise<AudioBuffer | null>>();
  private letto: Suona | null = null;
  private accento: Suona | null = null;
  private voluti = { letto: undefined as string | undefined, accento: undefined as string | undefined };
  private spentoFino = 0;                               // fin quando dura l'ultima dissolvenza (tempo del contesto)
  private turno = 0;                                    // cresce a ogni chiamata: un caricamento vecchio non suona
  private risali: ReturnType<typeof setTimeout> | null = null;

  private leggiIndice(): Promise<Indice | null> {
    this.indice ??= fetch(`${BASE}indice.json`)
      .then((r) => (r.ok ? r.text() : null))
      .then((t) => (t && t.trimStart().startsWith("{") ? (JSON.parse(t) as Indice) : null))
      .catch(() => null);
    return this.indice;
  }

  private contesto(): AudioContext {
    if (!this.ctx) {
      const ctx = new AudioContext();
      this.filtro = ctx.createBiquadFilter();
      this.filtro.type = "lowpass";
      this.filtro.frequency.value = APERTO.taglio;
      this.filtro.Q.value = 0.5;
      this.dentro = ctx.createGain();
      this.sotto = ctx.createGain();
      const livello = ctx.createGain();
      livello.gain.value = LIVELLO;
      this.filtro.connect(this.dentro).connect(this.sotto).connect(livello).connect(canale(ctx, "ambiente"));
      this.ctx = ctx;
      voce.ascolta((parla) => {
        if (!this.ctx || !this.sotto) return;
        if (this.risali) { clearTimeout(this.risali); this.risali = null; }
        const g = this.sotto.gain;
        if (parla) g.setTargetAtTime(SOTTO_LA_VOCE, this.ctx.currentTime, SCENDE);
        else this.risali = setTimeout(() => { if (this.ctx) g.setTargetAtTime(1, this.ctx.currentTime, SALE); }, ASPETTA_A_SALIRE * 1000);
      });
    }
    if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
    return this.ctx;
  }

  /** Il giro di una chiave, decodificato una volta sola (finché serve). */
  private carica(ctx: AudioContext, v: Voce): Promise<AudioBuffer | null> {
    let p = this.buffer.get(v.file);
    if (!p) {
      p = fetch(`${BASE}${v.file}`)
        .then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(v.file))))
        .then((dati) => ctx.decodeAudioData(dati))
        .catch(() => null);
      this.buffer.set(v.file, p);
    }
    return p;
  }

  /** Lascia in memoria solo i giri che servono adesso. */
  private sgombra(indice: Indice) {
    const tieni = new Set([this.voluti.letto, this.voluti.accento].filter(Boolean).map((k) => indice.ambienti[k!]?.file));
    for (const f of this.buffer.keys()) if (!tieni.has(f)) this.buffer.delete(f);
  }

  private spegni(s: Suona | null, secondi: number) {
    if (!s || !this.ctx) return;
    const ora = this.ctx.currentTime;
    s.gain.gain.cancelScheduledValues(ora);
    s.gain.gain.setValueAtTime(Math.max(s.gain.gain.value, 0.0001), ora);
    s.gain.gain.exponentialRampToValueAtTime(0.0001, ora + secondi);
    s.src.stop(ora + secondi + 0.05);
    s.src.onended = () => { s.src.disconnect(); s.gain.disconnect(); };
    this.spentoFino = Math.max(this.spentoFino, ora + secondi);
  }

  /** Cambia un giro (letto o accento) con quello della chiave nuova; la stessa chiave continua. */
  private async cambia(ctx: AudioContext, indice: Indice, quale: "letto" | "accento", chiave: string | undefined, g: number, secondi: number, turno: number) {
    if (this[quale]?.chiave === chiave) return;
    this.spegni(this[quale], secondi);
    this[quale] = null;
    const v = chiave ? indice.ambienti[chiave] : undefined;
    if (!chiave || !v) return;
    const buf = await this.carica(ctx, v);
    if (!buf || turno !== this.turno || this.voluti[quale] !== chiave || this[quale]) return;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const gain = ctx.createGain();
    const ora = ctx.currentTime;
    gain.gain.setValueAtTime(0.0001, ora);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, g * v.livello), ora + secondi);
    src.connect(gain).connect(this.filtro!);
    src.start(ora, Math.random() * buf.duration);        // ogni volta da un punto diverso del giro
    this[quale] = { chiave, src, gain };
  }

  /** L'ambiente di adesso: la zona (niente alla soglia), il luogo, e il tipo d'interno (Panorama.tsx) se si è al chiuso. */
  async vai(zona: string | null, luogo: string | null, interno?: string, dopoLoSparo = false) {
    const ctx = this.contesto();
    const d = (interno && DENTRO[interno]) || APERTO;
    this.filtro!.frequency.setTargetAtTime(d.taglio, ctx.currentTime, 0.35);
    this.dentro!.gain.setTargetAtTime(d.livello * ((luogo && LUOGHI[luogo]) || 1), ctx.currentTime, 0.35);
    const turno = ++this.turno;
    const sparo = dopoLoSparo && luogo === "guado";
    this.voluti = sparo ? { letto: LETTI.z6, accento: undefined }
      : { letto: zona ? LETTI[zona] : undefined, accento: zona && luogo ? ACCENTI[luogo] : undefined };
    const indice = await this.leggiIndice();
    if (!indice || turno !== this.turno) return;
    this.sgombra(indice);
    await Promise.all([
      this.cambia(ctx, indice, "letto", this.voluti.letto, 1, sparo ? DOPO_LO_SPARO : DISSOLVENZA, turno),
      this.cambia(ctx, indice, "accento", this.voluti.accento, ACCENTO, sparo ? DOPO_LO_SPARO : ACCENTO_ENTRA, turno),
    ]);
  }

  /** Spegne l'ambiente in dissolvenza (fine del viaggio, uscita dalla partita). */
  ferma(secondi = SPEGNI) {
    this.turno++;
    this.voluti = { letto: undefined, accento: undefined };
    this.spegni(this.letto, secondi);
    this.spegni(this.accento, secondi);
    this.letto = this.accento = null;
    this.buffer.clear();
  }

  /** Lascia la partita: l'ambiente si spegne e il contesto si sospende, dopo una dissolvenza già cominciata (la fine del viaggio). */
  chiudi() {
    this.ferma(0.6);
    const t = this.turno;
    const resta = this.ctx ? Math.max(0, this.spentoFino - this.ctx.currentTime) : 0;
    if (typeof window !== "undefined") {
      window.setTimeout(() => { if (this.turno === t && this.ctx?.state === "running") this.ctx.suspend().catch(() => {}); }, Math.max(750, resta * 1000 + 150));
    }
  }

  /** Solo per il collaudo in sviluppo: che cosa suona. */
  diagnosi() {
    return this.ctx
      ? { letto: this.letto?.chiave ?? null, accento: this.accento?.chiave ?? null, stato: this.ctx.state, in_memoria: this.buffer.size,
          filtro: Math.round(this.filtro!.frequency.value), dentro: +this.dentro!.gain.value.toFixed(2), sotto: +this.sotto!.gain.value.toFixed(2) }
      : null;
  }
}

export const ambiente = new Ambiente();
