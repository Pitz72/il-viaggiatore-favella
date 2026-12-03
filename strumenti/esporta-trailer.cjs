// ====================================================================
//  Esporta il trailer in video (1080p e 720p) dal trailer vero, fotogramma
//  per fotogramma.
// --------------------------------------------------------------------
//  Uso (dalla cartella del progetto, col server di sviluppo su 5200):
//      desktop\node_modules\.bin\electron strumenti\esporta-trailer.cjs [fotogrammi] [--lingua en] [--senza-voce]
//  Apre una finestra Electron fuori schermo 1920×1080 sul server di sviluppo,
//  porta il trailer a ogni istante con window.__trailer.vai(t) (solo DEV) e
//  passa i pixel a ffmpeg. Scrive video/il-viaggiatore-intro.mp4 (1920×1080,
//  30 fps) e video/il-viaggiatore-intro-720p.mp4. La traccia audio è la colonna
//  del trailer resa offline da strumenti/trailer-mix.cjs: intro.mp3, i rumori e
//  la voce di Enzo, con la musica che scende sotto la voce (con --senza-voce,
//  musica e rumori soli).
//  Con un numero come argomento esporta solo i primi N fotogrammi (prova).
//  Con --lingua en (3/12/2026, per la distribuzione) i testi a schermo e la voce di Enzo sono inglesi e i file
//  si chiamano il-viaggiatore-intro-en.mp4 e il-viaggiatore-intro-en-720p.mp4. Le opzioni stanno in un profilo
//  temporaneo, come in strumenti/schermate.cjs: niente tocca quello di chi lavora.
// ====================================================================
const { app, BrowserWindow } = require("electron");
const os = require("node:os");
const { spawn, spawnSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");
const { mixOffline, wav } = require("./trailer-mix.cjs");

const RADICE = path.resolve(__dirname, "..");
const URL_DEV = "http://localhost:5200/";
const FPS = 30, DURATA = 88.5, L = 1920, A = 1080;   // DURATA come in app/src/trailer/scaletta.ts
const iL = process.argv.indexOf("--lingua"), LINGUA = iL >= 0 ? process.argv[iL + 1] : "it";
const SUFFISSO = LINGUA === "en" ? "-en" : "";
const totale = Number(process.argv.find((a) => /^\d+$/.test(a))) || Math.round(DURATA * FPS);
const FILE = path.join(RADICE, "video", `il-viaggiatore-intro${SUFFISSO}.mp4`);
const FILE_720 = path.join(RADICE, "video", `il-viaggiatore-intro${SUFFISSO}-720p.mp4`);
const TEMP = path.join(RADICE, "video", totale < DURATA * FPS ? "prova.mp4" : "_nuovo.mp4");
const IMMAGINI = path.join(RADICE, "video", "_immagini.mp4"), SUONO = path.join(RADICE, "video", "_suono.wav");
const VOCE = !process.argv.includes("--senza-voce");

const dormi = (ms) => new Promise((r) => setTimeout(r, ms));

app.setPath("userData", fs.mkdtempSync(path.join(os.tmpdir(), "viaggiatore-trailer-")));
app.commandLine.appendSwitch("disable-renderer-backgrounding");
app.commandLine.appendSwitch("ignore-gpu-blocklist");
app.commandLine.appendSwitch("force-device-scale-factor", "1");

app.whenReady().then(async () => {
  const win = new BrowserWindow({
    width: L, height: A, useContentSize: true, show: false, frame: false, enableLargerThanScreen: true, x: 0, y: 0,
    webPreferences: { offscreen: true, backgroundThrottling: false, contextIsolation: true },
  });
  win.setContentSize(L, A);
  win.webContents.setFrameRate(60);
  const js = (s) => win.webContents.executeJavaScript(s);
  await win.loadURL(URL_DEV);
  // la lingua e la voce prima che l'app le legga (la voce recitata: il trailer la legge sopra la musica)
  await js(`localStorage.clear(); localStorage.setItem("viaggiatore.opzioni", JSON.stringify({ lingua: "${LINGUA}", linguaScelta: true, voce: "${LINGUA === "en" ? "inglese" : "recitata"}" }))`);
  await win.loadURL(URL_DEV);

  // loghi e avviso si saltano con Esc; si smette appena il trailer esiste
  for (let i = 0; i < 200 && !(await js("!!window.__trailer")); i++) {
    await js(`window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }))`);
    await dormi(400);
  }
  if (!(await js("!!window.__trailer"))) throw new Error("il trailer non è partito");
  await js("window.__trailer.vai(0)");
  // le tele si dipingono a pezzi: finché c'è la scritta «PREPARO IL VIAGGIO» si aspetta
  for (let i = 0; i < 600 && (await js(`document.body.innerText.includes("PREPARO IL VIAGGIO")`)); i++) await dormi(500);
  await dormi(1500);

  const ff = spawn("ffmpeg", [
    "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "bgra", "-s", `${L}x${A}`, "-r", String(FPS), "-i", "pipe:0",
    "-c:v", "libx264", "-preset", "slow", "-crf", "20", "-maxrate", "12M", "-bufsize", "24M", "-pix_fmt", "yuv420p", "-profile:v", "high", IMMAGINI,
  ], { stdio: ["pipe", "inherit", "inherit"] });
  const fine = new Promise((r) => ff.on("close", r));

  const inizio = Date.now();
  for (let i = 0; i < totale; i++) {
    // due fotogrammi di attesa: il canvas e il livello dei testi si assestano sul tempo t
    await js(`window.__trailer.vai(${(i / FPS).toFixed(4)}); new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)))`);
    const img = await win.webContents.capturePage();
    const { width, height } = img.getSize();
    if (width !== L || height !== A) throw new Error(`dimensione inattesa ${width}×${height}`);
    if (!ff.stdin.write(img.toBitmap())) await new Promise((r) => ff.stdin.once("drain", r));
    if (i % 60 === 0) console.log(`${i}/${totale}  ${((Date.now() - inizio) / 1000).toFixed(0)} s`);
  }
  ff.stdin.end();
  await fine;

  // il suono: la colonna vera del trailer, resa offline sullo stesso tratto, poi immagini e suono insieme
  const mix = await mixOffline(win, 0, totale / FPS, { voce: VOCE, lingua: LINGUA });
  fs.writeFileSync(SUONO, wav(mix.pcm, mix.sr));
  console.log(`suono: ${mix.eventi} rumori, ${mix.frasi} frasi di voce`);
  const unisci = spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-i", IMMAGINI, "-i", SUONO, "-map", "0:v:0", "-map", "1:a:0",
    "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", TEMP], { stdio: "inherit" });
  if (unisci.status !== 0) throw new Error("ffmpeg non ha unito immagini e suono");
  fs.rmSync(IMMAGINI, { force: true }); fs.rmSync(SUONO, { force: true });
  if (totale >= DURATA * FPS) {
    fs.renameSync(TEMP, FILE);
    spawnSync("ffmpeg", ["-y", "-loglevel", "error", "-i", FILE, "-vf", "scale=1280:720:flags=lanczos", "-c:v", "libx264", "-preset", "slow", "-crf", "23",
      "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-c:a", "copy", FILE_720], { stdio: "inherit" });
  }
  console.log("fatto:", totale >= DURATA * FPS ? `${FILE} e ${FILE_720}` : TEMP);
  app.quit();
}).catch((e) => { console.error(e); app.exit(1); });
