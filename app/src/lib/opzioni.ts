// ====================================================================
//  Le opzioni di chi gioca (pre-produzione/09-opzioni-menu-pausa.md, §3).
// --------------------------------------------------------------------
//  Un deposito solo per tutta l'app, come nel Relitto: il menu, la partita,
//  il trailer, i loghi e il bus sonoro (lib/suono.ts) leggono le stesse
//  opzioni, e un cambio vale subito, senza riavviare. Stanno nel browser
//  dell'app (localStorage «viaggiatore.opzioni»): sono comodità di chi gioca,
//  non stato del gioco; se lo spazio non c'è valgono quelle di base, e un
//  valore guasto torna al suo valore di base senza toccare gli altri.
//  La prima volta si raccolgono le scelte della voce di prima (1.20 – 1.23,
//  «viaggiatore.voce»). Niente React qui: il gancio è in useOpzioni.ts, così
//  il collaudo prova questo file in Node (app/scripts/opzioni-node.mjs).
//  La lingua del testo e la voce si scelgono nella finestra che si apre prima
//  dei loghi, finché non c'è una scelta (linguaScelta); poi nelle opzioni. In
//  inglese i comandi sono soltanto i pulsanti: il parser capisce l'italiano.
// ====================================================================

/** La voce del gioco: il doppiaggio italiano, il doppiaggio inglese (il narratore, la voce di servizio e tutti i personaggi),
 *  nessuna voce, o nessuna voce e il diario letto dal
 *  lettore di schermo. */
export type ModoVoce = "recitata" | "inglese" | "nessuna" | "lettore";
export const MODI_VOCE: readonly ModoVoce[] = ["recitata", "inglese", "nessuna", "lettore"];
/** Con una voce del gioco (italiana o inglese) il diario non si annuncia: parla il doppiaggio. */
export const conVoce = (o: Pick<Opzioni, "voce">): boolean => o.voce === "recitata" || o.voce === "inglese";
/** La lingua dei testi: del racconto e dell'interfaccia. Il motore e i comandi restano in italiano. */
export type Lingua = "it" | "en";
export const LINGUE: readonly Lingua[] = ["it", "en"];
export type Qualita = "automatica" | "alta" | "media" | "bassa";
export const QUALITA: readonly Qualita[] = ["automatica", "alta", "media", "bassa"];
export type Movimento = "sistema" | "ridotto" | "pieno";
/** Come si danno i comandi (piano 09, §3.3): coi pulsanti, o scrivendo come in un'avventura testuale. Fino alla 1.36 c'era anche
 *  «entrambi» (pulsanti e riga insieme): chi l'aveva, e così ogni altro valore che non sia uno dei due, passa a «pulsanti». */
export type ModoComandi = "pulsanti" | "parole";
export const MODI_COMANDI: readonly ModoComandi[] = ["pulsanti", "parole"];

export interface Opzioni {
  /** la lingua dei testi */
  lingua: Lingua;
  /** la finestra della lingua all'avvio ha avuto una risposta: non si apre più */
  linguaScelta: boolean;
  /** pulsanti (niente riga da scrivere), o parole (l'avventura testuale pura: niente pulsanti) */
  comandi: ModoComandi;
  /** la voce del gioco: il doppiaggio (italiano o inglese), nessuna voce, o il lettore di schermo che legge il diario */
  voce: ModoVoce;
  /** il volume generale, da 0 a 1: moltiplica i tre canali */
  volume: number;
  /** il brano del trailer e del menu */
  volumeMusica: number;
  /** il doppiaggio in partita ed Enzo nel trailer */
  volumeVoce: number;
  /** i loghi sonori e i rumori del trailer */
  volumeEffetti: number;
  /** gli ambienti: sotto il menu d'avvio e, in partita, sotto la musica di ogni zona (dal 2 dicembre 2026) */
  volumeAmbiente: number;
  /** i due canali fusi in uno, per chi sente da un orecchio solo */
  mono: boolean;
  /** quando la finestra non è in primo piano (ridotta a icona, o un'altra davanti) */
  secondoPiano: "continua" | "silenzia";
  /** la risoluzione a cui si disegnano i paesaggi e il trailer: automatica è quella di sempre */
  qualita: Qualita;
  // l'accessibilità (piano 09, §3.4): cinque righe che l'interruttore «alta accessibilità» accende insieme
  /** testi pieni su fondi pieni, niente velature né sfocature dietro i pannelli */
  contrasto: "normale" | "alto";
  /** il diario e i pannelli più grandi */
  testo: "normale" | "grande";
  /** il carattere dei testi: Lora (quello del libro) o Atkinson Hyperlegible */
  carattere: "lora" | "atkinson";
  /** «sistema» segue l'impostazione di Windows; ridotto ferma ciò che si muove in partita e nei menu (non loghi e trailer) */
  movimento: Movimento;
  /** un contorno spesso e staccato su ciò che ha il fuoco della tastiera */
  fuoco: "normale" | "marcato";
}

export type RigaAccessibile = "contrasto" | "testo" | "carattere" | "movimento" | "fuoco";
/** Che cosa accende l'alta accessibilità, e com'è spenta. */
export const ACCESSIBILE: Readonly<Pick<Opzioni, RigaAccessibile>> = { contrasto: "alto", testo: "grande", carattere: "atkinson", movimento: "ridotto", fuoco: "marcato" };
export const NON_ACCESSIBILE: Readonly<Pick<Opzioni, RigaAccessibile>> = { contrasto: "normale", testo: "normale", carattere: "lora", movimento: "sistema", fuoco: "normale" };
const RIGHE_ACCESSIBILI = Object.keys(ACCESSIBILE) as RigaAccessibile[];
/** L'interruttore: «sì» se le cinque righe sono tutte accese, «no» se sono tutte spente, se no «personalizzata». */
export function altaAccessibilita(o: Opzioni): "si" | "no" | "personalizzata" {
  if (RIGHE_ACCESSIBILI.every((k) => o[k] === ACCESSIBILE[k])) return "si";
  if (RIGHE_ACCESSIBILI.every((k) => o[k] === NON_ACCESSIBILE[k])) return "no";
  return "personalizzata";
}

export const OPZIONI_DI_BASE: Readonly<Opzioni> = {
  lingua: "it",
  linguaScelta: false,
  comandi: "pulsanti",
  voce: "recitata",
  volume: 1,
  volumeMusica: 1,
  volumeVoce: 1,
  volumeEffetti: 1,
  volumeAmbiente: 1,
  mono: false,
  secondoPiano: "continua",
  qualita: "automatica",
  ...NON_ACCESSIBILE,
};

const CHIAVE = "viaggiatore.opzioni";
/** 1.20 – 1.23: { modo, volume }, con il volume da 0 a 1 e 0,9 di base. Il 100% di adesso è quel 0,9
 *  (lib/suono.ts, TARATURA): chi l'aveva lasciato com'era lo ritrova al 100%. */
const VECCHIA_VOCE = "viaggiatore.voce";
const VOCE_DI_PRIMA = 0.9;

/** Un livello da 0 a 1, a passi di 0,05 come i cursori; altrimenti quello di base. */
const livello = (x: unknown, base: number) =>
  typeof x === "number" && Number.isFinite(x) && x >= 0 && x <= 1 ? Math.round(x * 20) / 20 : base;

/** Le opzioni lette da qualunque cosa: ogni voce valida resta, ogni voce guasta torna a quella di base. */
export function pulisci(grezzo: unknown): Opzioni {
  const d = (grezzo && typeof grezzo === "object" ? grezzo : {}) as Record<string, unknown>;
  const b = OPZIONI_DI_BASE;
  return {
    lingua: LINGUE.includes(d.lingua as Lingua) ? (d.lingua as Lingua) : b.lingua,
    linguaScelta: typeof d.linguaScelta === "boolean" ? d.linguaScelta : b.linguaScelta,
    comandi: MODI_COMANDI.includes(d.comandi as ModoComandi) ? (d.comandi as ModoComandi) : b.comandi,
    voce: MODI_VOCE.includes(d.voce as ModoVoce) ? (d.voce as ModoVoce) : b.voce,
    volume: livello(d.volume, b.volume),
    volumeMusica: livello(d.volumeMusica, b.volumeMusica),
    volumeVoce: livello(d.volumeVoce, b.volumeVoce),
    volumeEffetti: livello(d.volumeEffetti, b.volumeEffetti),
    volumeAmbiente: livello(d.volumeAmbiente, b.volumeAmbiente),
    mono: typeof d.mono === "boolean" ? d.mono : b.mono,
    secondoPiano: d.secondoPiano === "continua" || d.secondoPiano === "silenzia" ? d.secondoPiano : b.secondoPiano,
    qualita: QUALITA.includes(d.qualita as Qualita) ? (d.qualita as Qualita) : b.qualita,
    contrasto: d.contrasto === "normale" || d.contrasto === "alto" ? d.contrasto : b.contrasto,
    testo: d.testo === "normale" || d.testo === "grande" ? d.testo : b.testo,
    carattere: d.carattere === "lora" || d.carattere === "atkinson" ? d.carattere : b.carattere,
    movimento: d.movimento === "sistema" || d.movimento === "ridotto" || d.movimento === "pieno" ? d.movimento : b.movimento,
    fuoco: d.fuoco === "normale" || d.fuoco === "marcato" ? d.fuoco : b.fuoco,
  };
}

function scrivi(o: Opzioni): boolean {
  try {
    localStorage.setItem(CHIAVE, JSON.stringify(o));
    return true;
  } catch {
    return false;   // niente spazio: le opzioni valgono fino alla chiusura
  }
}

function leggi(): Opzioni {
  try {
    const testo = localStorage.getItem(CHIAVE);
    if (testo !== null) return pulisci(JSON.parse(testo));
    const vecchia = JSON.parse(localStorage.getItem(VECCHIA_VOCE) ?? "null") as { modo?: unknown; volume?: unknown } | null;
    if (vecchia && typeof vecchia === "object") {
      const o = pulisci({
        voce: vecchia.modo,
        volumeVoce: typeof vecchia.volume === "number" ? Math.min(1, vecchia.volume / VOCE_DI_PRIMA) : undefined,
      });
      if (scrivi(o)) localStorage.removeItem(VECCHIA_VOCE);
      return o;
    }
  } catch {
    /* JSON guasto o spazio negato: quelle di base */
  }
  return { ...OPZIONI_DI_BASE };
}

// Un deposito solo per tutta l'app.
let attuali: Opzioni | null = null;
const ascoltatori = new Set<(o: Opzioni) => void>();

/** Le opzioni di adesso. */
export const opzioni = (): Opzioni => (attuali ??= leggi());

/** Cambia alcune opzioni: si scrivono, e chi ascolta lo sa subito. */
export function cambiaOpzioni(cambio: Partial<Opzioni>) {
  attuali = pulisci({ ...opzioni(), ...cambio });
  scrivi(attuali);
  for (const a of ascoltatori) a(attuali);
}

/** Come si danno davvero i comandi: in inglese soltanto coi pulsanti (il parser capisce l'italiano). La scelta
 *  «avventura testuale» resta nel deposito, e torna valida tornando all'italiano. */
export const comandiEffettivi = (o: Opzioni): ModoComandi => (o.lingua === "en" ? "pulsanti" : o.comandi);

/** Tutte le opzioni di nuovo come al primo avvio, tranne la lingua e la voce: sono le risposte alla prima finestra,
 *  e chi gioca in inglese, o col lettore di schermo, non deve ritrovarsi in un gioco che non capisce. */
export const ripristinaOpzioni = () => {
  const { lingua, linguaScelta, voce } = opzioni();
  cambiaOpzioni({ ...OPZIONI_DI_BASE, lingua, linguaScelta, voce });
};

/** Ascolta i cambi; restituisce come smettere. */
export function ascoltaOpzioni(f: (o: Opzioni) => void): () => void {
  ascoltatori.add(f);
  return () => { ascoltatori.delete(f); };
}

/** Solo per il collaudo: dimentica ciò che è in memoria, così la prossima lettura torna al deposito. */
export function _dimentica() { attuali = null; }
