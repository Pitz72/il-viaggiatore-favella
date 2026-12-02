// ====================================================================
//  I rumori di oggetti e azioni (pre-produzione/14-oggetti-e-azioni.md).
// --------------------------------------------------------------------
//  Dopo ogni comando, dal confronto fra lo stato di prima e quello di dopo
//  (bisaccia, contatori, stati della storia: StatoMondo), il rumore di quello
//  che è successo: un oggetto preso, posato o dato, un sorso, l'acqua tirata
//  su, un colpo, uno sparo. Mai dal testo: vale uguale in italiano e in
//  inglese, e il motore non sa niente.
//
//  · Le decisioni di Simone (2 dicembre 2026): prima il rumore e poi la voce;
//    gli oggetti suonano presi, posati e dati; gli scontri veri ma asciutti.
//  · Al massimo due rumori per turno, uno dopo l'altro (il colpo e la
//    risposta del cane, il bluff e la sbarra).
//  · `turno` dice alla voce quanto aspettare: il tempo del primo rumore, mai
//    più di ATTESA (lo sparo un poco di più: il colpo deve passare).
//  · Sul canale «effetti» del bus sonoro (lib/suono.ts): il cursore Effetti.
//  · I file stanno in public/rumori/ (strumenti/rumori.py), tutti piccoli:
//    si decodificano alla prima partita. Tre vengono dagli effetti del
//    trailer: il biglietto, la lettera (la busta), il registro (il libro).
//  · Se un file non c'è (tolto per la licenza, o la rete), quel rumore tace e
//    la voce non aspetta: il gioco va avanti.
// ====================================================================
import type { StatoMondo } from "../lib/favellaRuntime";
import { canale } from "../lib/suono";

const BASE = `${import.meta.env.BASE_URL}rumori/`;

/** Il livello dei rumori, rispetto alla voce (che esce a 0,9 dal bus): ogni rumore è già portato alla sua misura dall'indice. */
const LIVELLO = 0.9;
/** Quanto la voce aspetta al massimo un rumore, e quanto lo sparo. Fra due rumori dello stesso turno, un respiro. */
const ATTESA = 1.0, ATTESA_LUNGA = 2.2, FRA_DUE = 0.08;
const LUNGHI = new Set(["sparo", "cane-crolla", "vito-crolla"]);

/** Gli oggetti: l'id del motore (senza articolo) → il rumore. */
const OGGETTI: Readonly<Record<string, string>> = {
  mappa: "mappa", orologio: "orologio", coltello: "coltello", filtro: "filtro", pastiglie: "pastiglie", damigiana: "damigiana",
  occhiali: "occhiali", batteria: "batteria", diario: "diario", cristalli: "cristalli", borsa: "borsa", stecca: "stecca",
  pistola: "pistola", cartucce: "cartucce", giubbotto: "giubbotto", benzina: "benzina", "chiave inglese": "chiave-inglese",
  medicine: "medicine", lasciapassare: "lasciapassare", giocattolo: "giocattolo", anello: "anello", santino: "santino",
  coperta: "coperta", fucile: "fucile",
  registro: "registro", lettera: "lettera", biglietto: "biglietto",
};
/** Posare un oggetto: lo stesso rumore, più basso. */
const POSATO = 0.6;

interface Voce { file: string; durata: number; livello: number }
interface Indice { formato: number; rumori: Record<string, Voce> }
type Fatto = { chiave: string; g?: number };

const senzaArticolo = (nome: string) => nome.trim().toLowerCase().replace(/^(il|lo|la|i|gli|le)\s+|^l['’]\s*/u, "");
const numero = (m: StatoMondo, k: string) => m.counters[k] ?? 0;
const stato = (m: StatoMondo, k: string) => m.stati?.[k];
const diventa = (a: StatoMondo, b: StatoMondo, k: string, v: string) => stato(a, k) !== v && stato(b, k) === v;
const ha = (m: StatoMondo, id: string) => m.inventory.some((n) => senzaArticolo(n) === id);

/**
 * Che cosa è successo in un turno, in rumori (al massimo due, nell'ordine in cui suonano). Pura: la prova
 * collaudo/rumori-node.mjs la chiama con stati veri del motore.
 */
export function rumoriDelTurno(comando: string, a: StatoMondo, b: StatoMondo): Fatto[] {
  const c = comando.trim().toLowerCase();
  const luogo = b.roomId ?? "";
  const inDialogo = !!a.dialog;
  const fatti: Fatto[] = [];
  const metti = (chiave: string, g?: number) => { if (fatti.length < 2 && !fatti.some((f) => f.chiave === chiave)) fatti.push({ chiave, g }); };

  // ── gli scontri: il cane della serra ──
  const colpoAlCane = numero(b, "vita del cane") < numero(a, "vita del cane");
  if (colpoAlCane) metti(ha(a, "coltello") ? "cane-coltello" : "cane-pugno");
  if (diventa(a, b, "stato del cane", "abbattuto")) metti("cane-crolla");
  if (diventa(a, b, "stato del cane", "sviato")) { metti("cane-scappa"); metti("conserve"); }
  if (diventa(a, b, "stato del ringhio", "dato")) metti("ringhio");
  const ferito = numero(b, "vita") < numero(a, "vita");
  if (ferito && luogo === "serra" && stato(a, "stato del cane") === "minaccioso" && stato(b, "stato del cane") === "minaccioso") metti("morso");

  // ── Vito al casello ──
  if (numero(b, "vita di vito") < numero(a, "vita di vito")) {
    metti(ha(a, "chiave inglese") ? "vito-chiave" : ha(a, "coltello") ? "vito-coltello" : "pugno");
  }
  if (numero(b, "vita di vito") <= 0 && numero(a, "vita di vito") > 0) metti("vito-crolla");
  else if (ferito && luogo === "casello" && numero(b, "vita di vito") > 0 && stato(b, "stato di vito") === "ostile") metti("tubo");
  if (diventa(a, b, "stato del bluff", "fatto")) metti("pistola-fuori");
  if (diventa(a, b, "stato del casello", "aperto")) metti("sbarra");

  // ── Cosimo al guado ──
  if (diventa(a, b, "stato di cosimo", "abbattuto")) metti("sparo");
  else if (diventa(a, b, "stato del riconoscimento", "veglia")) metti("fucile-aperto");
  else if (luogo === "guado" && diventa(a, b, "stato della veglia", "spenta")) {
    if (/\b(spara|pistola)\b/.test(c) && !/\bminaccia\b/.test(c) && ha(a, "pistola") && !ha(a, "fucile")) metti("clic");
    else if (/\b(attacca|colpisci|picchia|uccidi|ammazza|aggredisci)\b/.test(c)) metti("cosimo-mani");
  }

  // ── le cose della storia ──
  if (diventa(a, b, "stato della pompa", "attiva")) metti("pompa");
  if (diventa(a, b, "stato della grata", "aperta")) metti("grata");
  if (diventa(a, b, "stato della foto", "dritta")) metti("foto");
  if (diventa(a, b, "stato di pasquale", "curato")) metti("medicine-apre");
  if (/^curati\b/.test(c) && numero(b, "vita") > numero(a, "vita")) metti("medicine-apre");

  // ── gli oggetti: presi, posati, dati (prima dell'acqua: in un baratto l'oggetto va sul banco, poi viene l'acqua) ──
  const prima = new Set(a.inventory.map(senzaArticolo));
  const dopo = new Set(b.inventory.map(senzaArticolo));
  const qui = new Set((b.present ?? []).map((p) => p.id));
  for (const id of dopo) if (!prima.has(id) && OGGETTI[id]) metti(OGGETTI[id]);
  for (const id of prima) {
    if (dopo.has(id) || !OGGETTI[id]) continue;
    if (qui.has(id) || inDialogo) metti(OGGETTI[id], POSATO);   // posato nel luogo, o dato (Ciro, Vito, Nunzio)
  }
  // ── l'acqua e il cibo ──
  const acqua = numero(b, "acqua") - numero(a, "acqua");
  const cibo = numero(b, "cibo") - numero(a, "cibo");
  if (/^(bevi|bere)\b/.test(c) && !/salmastra/.test(c)) {
    if (acqua < 0) metti(acqua <= -3 ? "bevi-3" : acqua === -2 ? "bevi-2" : "bevi-1");
    else if (numero(a, "acqua") <= 0) metti("tanica-vuota");
  } else if (acqua > 0 && !fatti.some((f) => f.chiave === "pompa")) {
    metti(luogo === "pozzo" ? "pozzo" : luogo === "diga" ? "pompa" : luogo === "sorgente" ? "sorgente" : "versa");
  } else if (acqua < 0 && inDialogo) metti("versa");
  if (/^(mangia|mangiare)\b/.test(c) && cibo < 0) metti("mangia");
  else if (cibo > 0 && !fatti.some((f) => f.chiave === "conserve")) {
    metti(luogo === "serra" ? "conserve" : luogo === "pianoro" ? "formaggio" : "banco");
  } else if (cibo < 0 && inDialogo) metti("banco");

  if (/^usa (il )?biglietto su\b/.test(c) && luogo === "guado") metti(OGGETTI.biglietto);
  return fatti;
}

class Rumori {
  private ctx: AudioContext | null = null;
  private uscita: GainNode | null = null;
  private buffer = new Map<string, AudioBuffer>();
  private livelli = new Map<string, number>();
  private pronto: Promise<void> | null = null;

  private contesto(): AudioContext {
    if (!this.ctx) {
      this.ctx = new AudioContext();
      this.uscita = this.ctx.createGain();
      this.uscita.gain.value = LIVELLO;
      this.uscita.connect(canale(this.ctx, "effetti"));
    }
    if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
    return this.ctx;
  }

  /** Legge gli indici e decodifica tutti i rumori (alla prima partita). */
  prepara(): Promise<void> {
    this.pronto ??= (async () => {
      const ctx = this.contesto();
      const leggi = (url: string) => fetch(url).then((r) => (r.ok ? r.text() : null))
        .then((t) => (t && t.trimStart().startsWith("{") ? JSON.parse(t) : null)).catch(() => null);
      const ind = (await leggi(`${BASE}indice.json`)) as Indice | null;
      const voci: [string, string, number][] = Object.entries(ind?.rumori ?? {}).map(([k, v]) => [k, `${BASE}${v.file}`, v.livello]);
      await Promise.all(voci.map(async ([k, url, g]) => {
        try {
          const r = await fetch(url);
          if (!r.ok) return;
          this.buffer.set(k, await ctx.decodeAudioData(await r.arrayBuffer()));
          this.livelli.set(k, g);
        } catch { /* quel rumore tace */ }
      }));
    })();
    return this.pronto;
  }

  /** Suona i rumori di un turno e dice alla voce quanti millisecondi aspettare (0: niente da aspettare). */
  turno(comando: string, a: StatoMondo, b: StatoMondo): number {
    const fatti = rumoriDelTurno(comando, a, b).filter((f) => this.buffer.has(f.chiave));
    if (!fatti.length || !this.uscita) return 0;
    const ctx = this.contesto();
    let t = ctx.currentTime + 0.02;
    let attesa = 0;
    fatti.forEach((f, i) => {
      const buf = this.buffer.get(f.chiave)!;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const g = ctx.createGain();
      g.gain.value = (this.livelli.get(f.chiave) ?? 1) * (f.g ?? 1);
      src.connect(g).connect(this.uscita!);
      src.onended = () => { src.disconnect(); g.disconnect(); };
      src.start(t);
      if (i === 0) attesa = Math.min(buf.duration, LUNGHI.has(f.chiave) ? ATTESA_LUNGA : ATTESA);
      t += buf.duration + FRA_DUE;
    });
    return Math.round(attesa * 1000);
  }

  /** Per il collaudo in sviluppo e per l'autoverifica del pacchetto. */
  diagnosi() { return { caricati: this.buffer.size, stato: this.ctx?.state ?? null }; }
}

export const rumori = new Rumori();
