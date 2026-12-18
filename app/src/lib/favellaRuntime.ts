// ====================================================================
//  Runtime FAVELLA nel browser, via Pyodide.
//  Carica il motore Python VERO (compilatore + gioco, puro Python +
//  Lark) e lo pilota con lo stesso contratto headless del sidecar IDE:
//  compila_mondo(entry) → mostra_stanza → elabora_comando(cmd), con
//  l'output catturato da redirect_stdout. Vedi favella_server.py.
//
//  Pyodide è pesante (qualche MB): si carica UNA volta, PIGRO, solo
//  quando si apre una cassetta-gioco. Il browser lo mette in cache.
// ====================================================================

// Pyodide e Lark sono DENTRO il progetto (public/pyodide, copiati da
// scripts/sincronizza.mjs dal pacchetto npm «pyodide» e da vendor/): niente CDN,
// il gioco funziona offline, anche nella versione desktop.
// Assoluto: Pyodide risolve da sé i propri file partendo da indexURL.
const PYODIDE_BASE = new URL(`${import.meta.env.BASE_URL}pyodide/`, location.href).href;
const RUOTA_LARK = "lark-1.3.1-py3-none-any.whl";

// I moduli del motore sono serviti come «.fav» PURO (strutture.fav, …): l'hosting
// del deploy reale risponde 403 ai file .py, e con «.py» in MEZZO al nome
// (strutture.py.fav) Apache valuta anche quell'estensione e prova a ESEGUIRE il
// file come script (HTTP 500). Quindi: niente «.py» nel nome servito, da
// nessuna parte. Nel FS di Pyodide il file è scritto col nome vero (.py),
// così gli import Python restano invariati.
// NB: dal motore 1.0.1 il modulo di utilità si chiama «favella_utils» (igiene del
// namespace nel pacchetto pip). Deve combaciare col file in /favella-engine/engine/.
const ENGINE_FILES = ["favella_utils.py", "strutture.py", "libreria_azioni.py", "compilatore.py", "gioco.py"];

// Progetto autonomo: motore e avventura vivono nella public dell'app
// (public/favella-engine, riempita da scripts/sincronizza.mjs), relativi a
// BASE_URL. fetchTesto diagnostica comunque l'eventuale HTML di un fallback
// SPA al posto del .fav.
const ENGINE_ROOT = `${import.meta.env.BASE_URL}favella-engine/`;
const asset = (p: string) => `${ENGINE_ROOT}${p}`;

// Fetch di un sorgente testuale con DIAGNOSI: se il server risponde male (403
// del hosting sui .py) o restituisce la pagina del sito al posto del file
// (riscrittura SPA sui percorsi inesistenti), fallire con un messaggio chiaro
// invece di scrivere HTML nel filesystem Python (che darebbe SyntaxError).
async function fetchTesto(url: string): Promise<string> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(tr(`Il server ha rifiutato «${url}» (HTTP ${res.status}).`, `The server refused “${url}” (HTTP ${res.status}).`));
  }
  const testo = await res.text();
  const inizio = testo.trimStart().slice(0, 15).toLowerCase();
  if (inizio.startsWith("<!doctype") || inizio.startsWith("<html")) {
    throw new Error(tr(`«${url}» non è stato trovato sul server (è arrivata una pagina HTML al suo posto).`,
      `“${url}” was not found on the server (an HTML page arrived instead).`));
  }
  return testo;
}

export type StatoPartita = "in_corso" | "vinta" | "persa" | "terminata" | string;
export interface TurnoEsito {
  text: string;
  continua: boolean;
  stato: StatoPartita;
  /** la partita è ripartita da capo (RICOMINCIA, «sì»): per chi gioca è un viaggio nuovo */
  ricominciata?: boolean;
}

// Il ponte Python fra interfaccia e motore (fav_boot, fav_step, fav_stato,
// fav_salva, fav_carica…): vive in ponte.py, un file Python vero, così lo
// stesso codice gira qui dentro Pyodide e nel collaudo (collaudo/salvataggi.py).
import PONTE_PY from "./ponte.py?raw";
import { tr } from "./lingua";

type OnStatus = (msg: string) => void;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
let pyodidePromise: Promise<any> | null = null;

const injectScript = (src: string) =>
  new Promise<void>((resolve, reject) => {
    if (document.querySelector(`script[src="${src}"]`)) return resolve();
    const s = document.createElement("script");
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error(`Impossibile caricare ${src}`));
    document.head.appendChild(s);
  });

// Carica Pyodide + Lark + i moduli del motore (una sola volta).
// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function caricaRuntime(onStatus: OnStatus): Promise<any> {
  if (pyodidePromise) return pyodidePromise;
  pyodidePromise = (async () => {
    onStatus(tr("Avvio dell'interprete…", "Starting the interpreter…"));
    await injectScript(`${PYODIDE_BASE}pyodide.js`);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const pyodide = await (window as any).loadPyodide({ indexURL: PYODIDE_BASE });

    onStatus(tr("Installazione di Lark…", "Installing Lark…"));
    // Lark è puro Python: il suo wheel si scompatta direttamente nei
    // site-packages, senza micropip né rete. Versione PINNATA (vendor/), la
    // stessa con cui il motore è testato.
    const ruota = await fetch(`${PYODIDE_BASE}${RUOTA_LARK}`);
    if (!ruota.ok) throw new Error(tr(`Manca ${RUOTA_LARK} (HTTP ${ruota.status}).`, `Missing ${RUOTA_LARK} (HTTP ${ruota.status}).`));
    pyodide.unpackArchive(await ruota.arrayBuffer(), "wheel");

    onStatus(tr("Caricamento del motore FAVELLA…", "Loading the FAVELLA engine…"));
    pyodide.FS.mkdirTree("/engine");
    for (const f of ENGINE_FILES) {
      // "strutture.py" è servito come "strutture.fav": niente «.py» nel nome remoto.
      const src = await fetchTesto(asset(`engine/${f.replace(/\.py$/, "")}.fav`));
      pyodide.FS.writeFile(`/engine/${f}`, src);
    }
    pyodide.runPython(PONTE_PY);
    return pyodide;
  })();
  pyodidePromise.catch(() => { pyodidePromise = null; });
  return pyodidePromise;
}

export interface GiocoSpec {
  gameId: string;
  entry: string; // nome del file d'ingresso (dentro favella-engine/<gameId>/)
  files: string[]; // tutti i .fav da scrivere nel FS
}

export interface StatoMondo {
  inventory: string[];
  counters: Record<string, number>;
  room: string | null;
  roomId: string | null;
  // [UI v2] opzionali: la pagina «Programma» del sito usa lo stesso tipo
  exits?: { dir: string; verso: string }[];
  present?: { nome: string; id: string; persona: boolean; prendibile: boolean }[];
  dialog?: { chi: string; opzioni: string[] } | null;
  capacity?: number | null;
  turn?: number;
  /** turni che ANNULLA può ancora disfare */
  undo?: number;
  /** la domanda (sì/no) del motore in attesa: «esci», «ricomincia» */
  conferma?: string | null;
  /** le voci che corrono su di te e che qualcuno ti ha riferito: «del sangue», «del bluff»… */
  voci?: string[];
  /** che cosa hai fatto a chi: {persona: [gesto, …]}, solo per chi ha un gesto da mostrare */
  gesti?: Record<string, string[]>;
  /** gli stati della storia che hanno un valore («stato di cosimo» → «riconosciuto»…): li leggono i trofei */
  stati?: Record<string, string>;
  /** i luoghi in cui si è stati (gli id del motore), compreso quello di adesso: la mappa si riempie con questi */
  visitate?: string[];
}

/** La carta di tutti i luoghi (vedi fav_mappa in ponte.py): il posto di ciascuno su una griglia con il nord in alto
 *  e l'est a destra, e le strade che li uniscono. Non dice quali sono stati visitati: lo dice `StatoMondo.visitate`. */
export interface Carta {
  luoghi: { id: string; nome: string; x: number | null; y: number | null }[];
  strade: [string, string][];
}

/** Che cosa farebbe un comando, senza farlo (vedi fav_anteprima in ponte.py). */
export interface Anteprima {
  ok: boolean;
  errore?: string | null;
  /** false: il motore non ha capito il comando (verbo ignoto, oggetto assente) */
  capito: boolean;
  testo: string;
  /** contatori che cambierebbero: {acqua: -3, sete: -8} */
  delta: Record<string, number>;
  /** stati (non numerici) che cambierebbero */
  stati: { nome: string; prima: unknown; dopo: unknown }[];
  /** ciò che ti esce dalla bisaccia (dato via, consumato), non ciò che posi per terra */
  perde: { id: string; nome: string }[];
  ottiene: { id: string; nome: string }[];
  /** i contatori dopo il comando e il suo turno di tetti e pavimenti: la tanica tiene 10 */
  dopo: Record<string, number>;
  /** quanto di ciò che il gesto dà il tetto rimanda indietro: {acqua: 2} */
  sprecato?: Record<string, number>;
  /** quanto il luogo si riprende a fine turno, oltre ai tetti: {sete: 2} sotto il sole del tratto */
  logorio?: Record<string, number>;
  esito: StatoPartita;
  dialogo: boolean;
}

/** I verbi d'autore che qui e adesso hanno un effetto (vedi fav_azioni in ponte.py).
 *  Le combinazioni «usa X su Y» non ci sono: offrirle sarebbe dare la soluzione. */
export interface AzioniContesto {
  soli: string[];
  bersagli: { verbo: string; id: string; nome: string }[];
}

/** Il cuore di un salvataggio, prodotto dal ponte (vedi ponte.py). */
export interface PartitaSalvata {
  comandi: string[];
  impronta: string;   // impronta dello stato del mondo
  avventura: string;  // impronta di avventura + motore
  motore: string;
  turno: number;
  ultimo: string | null;
}

export interface EsitoCaricamento {
  ok: boolean;
  errore?: string;
  text: string;
  impronta: string;
  identica: boolean;
  stato: StatoPartita;
  comandi: number;
  annullabili: number;
}

export interface SessioneGioco {
  boot: () => TurnoEsito;
  step: (cmd: string) => TurnoEsito;
  salva: () => PartitaSalvata;
  carica: (p: Pick<PartitaSalvata, "comandi" | "impronta" | "ultimo">) => EsitoCaricamento;
  motore: () => string;
  stato: () => StatoMondo;
  anteprima: (cmd: string) => Anteprima;
  azioni: () => AzioniContesto;
  mappa: () => Carta;
}

// Prepara una sessione di gioco: scrive i .fav nel FS e ritorna boot/step.
export async function avviaGioco(spec: GiocoSpec, onStatus: OnStatus): Promise<SessioneGioco> {
  const pyodide = await caricaRuntime(onStatus);

  onStatus(tr("Caricamento dell'avventura…", "Loading the adventure…"));
  const dir = `/games/${spec.gameId}`;
  pyodide.FS.mkdirTree(dir);
  for (const nome of spec.files) {
    const src = await fetchTesto(asset(`${spec.gameId}/${nome}`));
    pyodide.FS.writeFile(`${dir}/${nome}`, src);
  }

  const entryPath = `${dir}/${spec.entry}`;
  // Gli argomenti passano per variabili globali di Python col prefisso «_js_»: il ponte gira nello stesso
  // namespace e ha le sue (_entry, _registro…), che non vanno toccate da qui.
  const parse = (jsonStr: string): TurnoEsito => {
    const d = JSON.parse(jsonStr);
    return { text: d.text ?? "", continua: !!d.continua, stato: d.stato ?? "in_corso", ricominciata: !!d.ricominciata };
  };

  return {
    boot: () => {
      pyodide.globals.set("_js_entry", entryPath);
      return parse(pyodide.runPython("fav_boot(_js_entry)"));
    },
    step: (cmd: string) => {
      pyodide.globals.set("_js_cmd", cmd);
      return parse(pyodide.runPython("fav_step(_js_cmd)"));
    },
    stato: () => JSON.parse(pyodide.runPython("fav_stato()")) as StatoMondo,
    salva: () => JSON.parse(pyodide.runPython("fav_salva()")) as PartitaSalvata,
    carica: (p) => {
      pyodide.globals.set("_js_entry", entryPath);
      pyodide.globals.set("_js_comandi", JSON.stringify(p.comandi));
      pyodide.globals.set("_js_impronta", p.impronta ?? "");
      pyodide.globals.set("_js_ultimo", p.ultimo ?? null);
      return JSON.parse(pyodide.runPython("fav_carica(_js_entry, _js_comandi, _js_impronta, _js_ultimo)")) as EsitoCaricamento;
    },
    motore: () => (JSON.parse(pyodide.runPython("fav_info()")) as { motore: string }).motore,
    anteprima: (cmd: string) => {
      pyodide.globals.set("_js_cmd", cmd);
      return JSON.parse(pyodide.runPython("fav_anteprima(_js_cmd)")) as Anteprima;
    },
    azioni: () => JSON.parse(pyodide.runPython("fav_azioni()")) as AzioniContesto,
    mappa: () => JSON.parse(pyodide.runPython("fav_mappa()")) as Carta,
  };
}
