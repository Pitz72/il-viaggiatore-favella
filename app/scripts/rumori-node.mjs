// ====================================================================
//  Prova dei rumori di oggetti e azioni (src/gioco/rumori.ts) dentro Node.
// --------------------------------------------------------------------
//  Gioca col motore vero, dal ponte dell'app, le scene di collaudo/rumori-scene.py (il percorso del finale A, il cane
//  ucciso, lo sparo, Vito battuto, il bluff…) e passa ogni turno a rumoriDelTurno: a ogni azione il suo rumore, e nessun
//  rumore dove non succede niente. Poi qualche caso a mano (la tanica vuota, tre sorsi).
//  Uso: node app/scripts/rumori-node.mjs   (servono `npm ci --prefix app`, Python e lark)
// ====================================================================
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

const qui = path.dirname(fileURLToPath(import.meta.url));
const radice = path.join(qui, "..", "..");
let sorgente = fs.readFileSync(path.join(qui, "..", "src", "gioco", "rumori.ts"), "utf8");
// il bus sonoro e Vite non servono: solo la funzione pura
sorgente = sorgente.replace(/import \{ canale \} from "\.\.\/lib\/suono";/, "const canale = () => null;")
  .replace(/import\.meta\.env\.BASE_URL/g, '"/"');
const js = ts.transpileModule(sorgente, { compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 } }).outputText;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "rumori-"));
const file = path.join(tmp, "rumori.mjs");
fs.writeFileSync(file, js);
let R;
try { R = await import(pathToFileURL(file).href); } finally { fs.rmSync(tmp, { recursive: true, force: true }); }

const scene = JSON.parse(execFileSync(process.platform === "win32" ? "python" : "python3",
  [path.join(radice, "collaudo", "rumori-scene.py")], { cwd: radice, maxBuffer: 64 * 1024 * 1024, encoding: "utf8" }));

let prove = 0;
const ok = (nome) => { prove++; console.log(`ok  ${nome}`); };
const chiavi = (t) => R.rumoriDelTurno(t.c, t.prima, t.dopo).map((f) => f.chiave);
const turno = (nome, comando, dove) => {
  const t = scene[nome].find((x) => x.c === comando && (!dove || x.dopo.roomId === dove));
  assert.ok(t, `${nome}: manca il turno «${comando}»`);
  return t;
};
const suona = (nome, comando, attesi, dove) => assert.deepEqual(chiavi(turno(nome, comando, dove)), attesi, `${nome}, «${comando}»`);

// 1. gli oggetti: presi, posati, dati
suona("A_peppe", "prendi mappa", ["mappa"]);
suona("A_peppe", "prendi coltello", ["coltello"]);
suona("A_peppe", "prendi giocattolo", ["giocattolo"]);
suona("A_peppe", "prendi lettera", ["lettera"]);
const posata = R.rumoriDelTurno(...(({ c, prima, dopo }) => [c, prima, dopo])(turno("A_peppe", "lascia mappa")));
assert.deepEqual(posata, [{ chiave: "mappa", g: 0.6 }], "posare la mappa: lo stesso rumore, più basso");
suona("A_peppe", "batteria", ["batteria", "versa"], "mercato");
suona("A_peppe", "usa il biglietto su Cosimo", ["biglietto"]);
ok("gli oggetti presi, posati (più piano) e dati sul banco di Ciro, prima dell'acqua");

// 2. l'acqua e il cibo
for (const t of scene.A_peppe.filter((x) => x.c === "bevi" && x.dopo.counters.acqua === x.prima.counters.acqua - 1)) {
  assert.deepEqual(chiavi(t), ["bevi-1"], `un sorso in ${t.dopo.roomId}`);
}
suona("A_peppe", "attingi", ["pozzo"], "pozzo");
suona("A_peppe", "attingi", ["sorgente"], "sorgente");
suona("A_peppe", "usa le pastiglie su la pompa", ["pompa"]);
suona("A_peppe", "formaggio", ["versa", "formaggio"]);
suona("A_peppe", "mangia qualcosa", ["mangia"], "diga");
const vuota = { inventory: ["La tanica"], counters: { acqua: 0, sete: 8 }, roomId: "tratto", room: "Il tratto", stati: {} };
assert.deepEqual(R.rumoriDelTurno("bevi", vuota, vuota).map((f) => f.chiave), ["tanica-vuota"]);
const piena = { ...vuota, counters: { acqua: 6, sete: 12 } };
assert.deepEqual(R.rumoriDelTurno("bevi tre sorsi", piena, { ...piena, counters: { acqua: 3, sete: 0 } }).map((f) => f.chiave), ["bevi-3"]);
ok("i sorsi, la tanica vuota, il pozzo, la sorgente, la pompa, il formaggio di Tore, il mangiare");

// 3. il cane della serra
suona("A_peppe", "sud", ["ringhio"], "serra");
suona("A_peppe", "getta cibo", ["cane-scappa", "conserve"]);
const colpi = scene.H_veglia.filter((x) => x.c === "attacca il cane").map(chiavi);
assert.ok(colpi.every((k) => k[0] === "cane-coltello"), "col coltello");
assert.ok(colpi.some((k) => k.includes("cane-crolla")), "il cane crolla");
assert.equal(chiavi(turno("cane_mani", "attacca il cane"))[0], "cane-pugno");
suona("cane_mani", "raddrizza la foto", ["foto"]);
ok("il ringhio, il boccone e le conserve, il coltello, i pugni, il cane che crolla; la foto raddrizzata");

// 4. Vito
const vito = scene.vito_chiave.filter((x) => x.c === "attacca Vito").map(chiavi).filter((k) => k.length);   // a terra, non suona più
assert.deepEqual(vito[0], ["vito-chiave", "tubo"]);
assert.deepEqual(vito[vito.length - 1], ["vito-chiave", "vito-crolla"]);
suona("vito_mani", "attacca Vito", ["pugno", "tubo"]);
suona("vito_mani", "aspetta", ["tubo"]);
suona("bluff", "minaccia Vito", ["pistola-fuori", "sbarra"]);
ok("la chiave inglese, il tubo di ferro, Vito a terra, il cazzotto, il bluff e la sbarra");

// 5. Cosimo
suona("E_fucile", "attacca Cosimo", ["sparo"]);
assert.ok(scene.H_veglia.some((x) => chiavi(x).includes("fucile-aperto")), "Cosimo scarica il fucile");
ok("lo sparo; Cosimo che scarica il fucile alla fine della veglia");

// 6. dove non succede niente, niente rumori
for (const t of scene.A_peppe) {
  if (/^(nord|sud|est|ovest|guarda|esamina|stato|inventario|parla con)/.test(t.c) && t.dopo.roomId !== "serra") {
    assert.deepEqual(chiavi(t), [], `«${t.c}» in ${t.dopo.roomId}`);
  }
}
ok("camminare, guardare, esaminare, parlare: nessun rumore");

console.log(`\n${prove} prove superate`);
