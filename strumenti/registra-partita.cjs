// ====================================================================
//  Registra frammenti di partita, immagine e suono, per farli ascoltare.
// --------------------------------------------------------------------
//  Uso (dalla cartella del progetto, col server di sviluppo su 5200):
//      python strumenti/percorso-ascolto.py <percorso.json>
//      desktop\node_modules\.bin\electron strumenti\registra-partita.cjs <percorso.json> [z1 z3 …]
//  Apre il gioco vero in una finestra Electron 1280×720, passa la scelta della
//  lingua, i loghi e il trailer, parte dal menu d'avvio e rigioca i comandi del
//  percorso con window.__gioco.manda (solo DEV). Nei tratti dei FRAMMENTI qui
//  sotto registra la scheda stessa (immagine e suono del gioco, niente altro
//  del computer: chromeMediaSource «tab»), aspettando dopo ogni comando che il
//  narratore finisca; fuori dai frammenti va svelto e la registrazione resta in
//  pausa. Un frammento per zona: video/ascolto-<zona>.mp4 (H.264 e AAC, fuori
//  da git). Se il gioco finisce in un luogo diverso dal percorso, si ferma.
//  Nato il 2 dicembre 2026 per far sentire a Simone il mix di voce, musica e
//  ambienti senza che dovesse giocare (pre-produzione/13-ambienti.md).
//  Per i rumori di oggetti e azioni (pre-produzione/14-oggetti-e-azioni.md) il percorso porta i suoi frammenti:
//      python strumenti/percorso-ascolto.py --rumori <scena> <scena.json>
//      desktop\node_modules\.bin\electron strumenti\registra-partita.cjs <scena.json>
//  e i video sono video/rumori-<scena>-<frammento>.mp4.
//  Per la sequenza finale (3 dicembre 2026), la partita di un finale con gli ultimi passi e la sequenza (per N secondi, o
//  fino al menu d'avvio):
//      python strumenti/percorso-ascolto.py --finale <percorso> [N] <finale.json>
//      desktop\node_modules\.bin\electron strumenti\registra-partita.cjs <finale.json>
//  e il video è video/sequenza-finale-<percorso>.mp4.
// ====================================================================
const { app, BrowserWindow, session } = require("electron");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");

const RADICE = path.resolve(__dirname, "..");
const URL_DEV = "http://localhost:5200/";
const L = 1280, A = 720;
// il percorso: un elenco di comandi, o {comandi, frammenti} quando porta i suoi tratti (strumenti/percorso-ascolto.py --rumori)
const letto = JSON.parse(fs.readFileSync(process.argv.find((a) => a.endsWith(".json")), "utf-8"));
const percorso = Array.isArray(letto) ? letto : letto.comandi;
const scelte = process.argv.filter((a) => /^z\d$/.test(a));

// i tratti registrati di ogni zona: intervalli di comandi del percorso (strumenti/percorso-ascolto.py), estremi compresi
const FRAMMENTI_AMBIENTI = [
  { zona: "z1", nome: "acquaviva", menu: true, tratti: [[0, 2], [6, 8]] },      // dal menu: la stazione, il biglietto, piazza, casa; il bar e Nunzio
  { zona: "z2", nome: "piana", tratti: [[14, 19]] },                           // il margine, la piana, la masseria, il pozzo e Saverio
  { zona: "z3", nome: "invaso", tratti: [[28, 30], [36, 40], [42, 43]] },      // la conca, il relitto; fondale e torre; la diga e Iole
  { zona: "z4", nome: "statale", tratti: [[52, 54], [64, 66]] },               // la condotta, la rampa, il casello; la discesa e il sottopasso
  { zona: "z5", nome: "paese", tratti: [[68, 69], [87, 89]] },                 // la porta, la piazzetta; l'osteria e Rosaria
  { zona: "z6", nome: "colline", tratti: [[105, 107], [120, 123]] },           // la salita, il sentiero, la cappella; la sorgente, la grotta
  { zona: "z7", nome: "guado", tratti: [[140, 140], [143, 144], [155, 155]] }, // il valico, il guado e Cosimo; la strada di Acquamorta
];
const FRAMMENTI = (Array.isArray(letto) ? FRAMMENTI_AMBIENTI : letto.frammenti).filter((f) => !scelte.length || scelte.includes(f.zona));

const dormi = (ms) => new Promise((r) => setTimeout(r, ms));

// un profilo vuoto a ogni giro: niente salvataggi né scelte di una registrazione prima (il menu direbbe «Continua il viaggio»)
app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "registra-partita-")));
app.commandLine.appendSwitch("autoplay-policy", "no-user-gesture-required");
app.commandLine.appendSwitch("disable-renderer-backgrounding");
app.commandLine.appendSwitch("force-device-scale-factor", "1");

let win = null;
app.whenReady().then(async () => {
  session.defaultSession.setPermissionRequestHandler((_wc, _perm, cb) => cb(true));
  session.defaultSession.setPermissionCheckHandler(() => true);
  win = new BrowserWindow({
    width: L, height: A, useContentSize: true, show: true, title: "Il Viaggiatore — registrazione",
    webPreferences: { backgroundThrottling: false, contextIsolation: true },
  });
  const js = (s) => win.webContents.executeJavaScript(s).catch((e) => {
    throw new Error(`nella pagina: ${e && e.message ? e.message : JSON.stringify(e)} — in: ${s.slice(0, 160).replace(/\s+/g, " ")}`);
  });
  const testo = () => js("document.body.innerText");
  await win.loadURL(URL_DEV);

  // la lingua (prima volta), poi loghi e trailer con Esc finché c'è il menu d'avvio
  // un clic vero del mouse (non un .click() da codice) al centro dell'elemento con quella scritta: un pulsante, se c'è
  const clicca = async (scritta) => {
    const r = await js(`(() => { const tutti = [...document.querySelectorAll("button, [role=button], div, span")];
      const e = tutti.find((x) => x.tagName === "BUTTON" && x.textContent.trim().toLowerCase().startsWith(${JSON.stringify(scritta.toLowerCase())}))
        || tutti.find((x) => x.children.length === 0 && x.textContent.trim() === ${JSON.stringify(scritta)});
      if (!e) return null; e.scrollIntoView({ block: "center" }); const b = e.getBoundingClientRect();
      return { x: Math.round(b.left + b.width / 2), y: Math.round(b.top + b.height / 2) }; })()`);
    if (!r) return false;
    for (const type of ["mouseMove", "mouseDown", "mouseUp"]) win.webContents.sendInputEvent({ type, x: r.x, y: r.y, button: "left", clickCount: 1 });
    return true;
  };
  for (let i = 0; i < 120; i++) {
    const t = await testo();
    if (t.includes("Inizia il viaggio")) break;
    if (!(await clicca("continua"))) await js(`window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }))`);
    await dormi(700);
  }
  if (!(await testo()).includes("Inizia il viaggio")) {
    const foto = path.join(os.tmpdir(), "registra-partita-fermo.png");
    fs.writeFileSync(foto, (await win.webContents.capturePage()).toPNG());
    throw new Error(`il menu d'avvio non è arrivato (la finestra: ${foto}; il testo: ${(await testo()).slice(0, 300)})`);
  }

  // --- la registrazione della scheda ---
  // il permesso di registrare la scheda scade in pochi secondi: lo si chiede ogni volta, subito prima
  const avvia = () => js(`(async () => {
    const id = ${JSON.stringify(win.webContents.getMediaSourceId(win.webContents))};
    const s = await navigator.mediaDevices.getUserMedia({
      audio: { mandatory: { chromeMediaSource: "tab", chromeMediaSourceId: id } },
      video: { mandatory: { chromeMediaSource: "tab", chromeMediaSourceId: id, maxWidth: ${L}, maxHeight: ${A}, maxFrameRate: 30 } } });
    const r = new MediaRecorder(s, { mimeType: "video/webm;codecs=vp8,opus", videoBitsPerSecond: 3000000, audioBitsPerSecond: 256000 });
    window.__reg = { r, s, pezzi: [] };
    r.ondataavailable = (e) => { if (e.data.size) window.__reg.pezzi.push(e.data); };
    r.start(1000);
    return true; })()`);
  const pausa = () => js("window.__reg.r.pause()");
  const riprendi = () => js("window.__reg.r.resume()");
  const chiudi = async (file) => {
    await js(`new Promise((ok) => { const g = window.__reg; g.r.onstop = async () => {
      g.s.getTracks().forEach((t) => t.stop());
      const b = new Blob(g.pezzi, { type: "video/webm" });
      g.b64 = await new Promise((fatto) => { const f = new FileReader(); f.onload = () => fatto(String(f.result).split(",")[1]); f.readAsDataURL(b); });
      ok(); }; g.r.stop(); })`);
    const n = await js("window.__reg.b64.length");
    const parti = [];
    for (let a = 0; a < n; a += 4_000_000) parti.push(Buffer.from(await js(`window.__reg.b64.slice(${a}, ${a + 4_000_000})`), "base64"));
    await js("window.__reg = null");
    const grezzo = path.join(os.tmpdir(), `registra-${Date.now()}.webm`);
    fs.writeFileSync(grezzo, Buffer.concat(parti));
    const r = spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-i", grezzo, "-c:v", "libx264", "-preset", "medium", "-crf", "22",
      "-pix_fmt", "yuv420p", "-r", "30", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", file]);
    if (r.status !== 0) throw new Error("ffmpeg: " + r.stderr);
    fs.rmSync(grezzo);
    console.log("scritto", path.relative(RADICE, file));
  };

  // aspetta che il narratore abbia finito (e almeno `minimo` ms dal comando), poi un respiro
  const parla = () => js("!!(window.__gioco && window.__gioco.parla())");
  const finisca = async (minimo, respiro) => {
    const t0 = Date.now();
    await dormi(minimo);
    while ((await parla()) && Date.now() - t0 < 45000) await dormi(250);
    await dormi(respiro);
  };
  const luogo = () => js("window.__gioco.mondo().roomId");
  let fatti = 0;   // i comandi del percorso già mandati
  // un comando del percorso: se il gioco chiede conferma (dare, gettare, lasciare…) si dice di sì; poi il luogo deve tornare
  const manda = async (i, lento) => {
    await js(`window.__gioco.manda(${JSON.stringify(percorso[i].c)})`);
    await dormi(450);
    if (await js("!!window.__gioco.richiesta()")) { await js("window.__gioco.conferma()"); await dormi(450); }
    let qui = await luogo();
    for (let k = 0; k < 16 && qui !== percorso[i].luogo; k++) { await dormi(250); qui = await luogo(); }
    if (qui !== percorso[i].luogo) throw new Error(`dopo «${percorso[i].c}» (comando ${i}) il gioco è in ${qui}, il percorso dice ${percorso[i].luogo}`);
    fatti = i + 1;
    if (lento) await finisca(2000, 1500); else await dormi(250);
  };

  const inizio = Date.now();
  if (!FRAMMENTI[0]?.menu) {                             // si parte dalla prima zona senza registrarla: la partita va avviata lo stesso
    await clicca("Inizia il viaggio");
    for (let i = 0; i < 40 && !(await js("!!window.__gioco")); i++) await dormi(250);
    await dormi(1500);
  }
  for (const f of FRAMMENTI) {
    const file = path.join(RADICE, "video", `${Array.isArray(letto) ? "ascolto" : letto.prefisso}-${f.zona}-${f.nome}.mp4`);
    let registra = false;
    if (f.menu) {
      await avvia(); registra = true;
      await dormi(5000);                                   // l'alba del menu
      await clicca("Inizia il viaggio");
      for (let i = 0; i < 40 && !(await js("!!window.__gioco")); i++) await dormi(250);
      await finisca(3000, 2000);                           // la stazione letta dal narratore
    }
    for (const [a, b] of f.tratti) {
      while (fatti < a) await manda(fatti, false);          // svelti fino al tratto
      await finisca(0, 300);                                // la voce dell'ultimo comando veloce tace
      if (!registra) { await avvia(); registra = true; } else await riprendi();
      for (let i = a; i <= b; i++) await manda(i, true);
      if (f.finale !== undefined) {                         // il riquadro del finale, poi la sequenza: per f.finale secondi o fino al menu
        const inSequenza = () => js(`!!document.querySelector('[aria-label="La sequenza finale"]')`);
        for (let k = 0; k < 240 && !(await inSequenza()); k++) await dormi(250);
        if (!(await inSequenza())) throw new Error("la sequenza finale non è partita");
        const t0 = Date.now();
        while ((await inSequenza()) && (f.finale === null || Date.now() - t0 < f.finale * 1000) && Date.now() - t0 < 240000) await dormi(250);
        if (f.finale === null) await dormi(4000);           // il menu d'avvio che torna
        continue;
      }
      await dormi(2500);                                    // l'aria del luogo, da sola
      let qui = await luogo();
      for (let k = 0; k < 20 && qui !== percorso[b].luogo; k++) { await dormi(250); qui = await luogo(); }
      if (qui !== percorso[b].luogo) throw new Error(`dopo «${percorso[b].c}» il gioco è in ${qui}, il percorso dice ${percorso[b].luogo}`);
      await pausa();
    }
    await chiudi(file);
    console.log(`  ${f.zona}: ${Math.round((Date.now() - inizio) / 1000)} s dall'inizio`);
  }
  app.quit();
}).catch(async (e) => {
  console.error(String(e && e.stack ? e.stack : e));
  if (win) {
    const foto = path.join(os.tmpdir(), "registra-partita-fermo.png");
    try { fs.writeFileSync(foto, (await win.webContents.capturePage()).toPNG()); console.error("la finestra:", foto); } catch { /* niente */ }
  }
  app.exit(1);
});
