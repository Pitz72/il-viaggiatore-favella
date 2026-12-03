// ====================================================================
//  La colonna sonora ufficiale (menu d'avvio → Extra), chiesta da Simone il
//  3 dicembre 2026: una schermata tutta sua. A sinistra la copertina del
//  disco, sotto il brano che suona (la barra si tocca per spostarsi) e
//  «Scarica tutta la colonna sonora»; a destra gli otto brani: toccarne uno
//  lo fa suonare (toccato di nuovo, si ferma), e finito un brano parte il
//  seguente. Accanto all'elenco, quando è scelta la canzone dei titoli di coda,
//  il suo testo: in italiano nel gioco in italiano; in inglese la traduzione,
//  detta per quel che è («Translation of the Italian lyrics»).
//  L'elenco, le durate e il testo vengono da public/colonna-sonora/album.json
//  (lo scrive strumenti/colonna-sonora.py). I brani suonano sul canale
//  «musica» del bus (lib/suono.ts): il cursore della musica vale anche qui.
//  Il brano si scarica e si decodifica intero, come la musica del gioco: sul
//  desktop i file arrivano dal protocollo dell'app. Il menu d'avvio intanto
//  tace (lo zittisce chi apre la pagina). Esc chiude; ↑ ↓ fra i brani.
// ====================================================================
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { scalaTesto } from "../lib/accessibilita";
import { useOpzioni } from "../lib/useOpzioni";
import { lingua, tr } from "../lib/lingua";
import { canale } from "../lib/suono";
import { scaricaColonnaSonora } from "../lib/colonnaSonora";
import { useDialogo } from "./useDialogo";
import "./colonna.css";

const BASE = `${import.meta.env.BASE_URL}colonna-sonora/`;
const ENTRA = 0.04, ESCE = 0.25;   // secondi: il brano entra ed esce senza «clic»

interface Brano { numero: number; titolo: string; zona: string; luogo: string; luogo_en: string; file: string; durata: number }
interface Album { titolo: string; autore: string; anno: string; brani: Brano[]; testo?: { brano: number; it: string; en: string } }

interface Props {
  base: number;
  accento?: string;
  onChiudi: () => void;
}

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export default function PaginaColonnaSonora({ base, accento = "#f0b77e", onChiudi }: Props) {
  const [opz] = useOpzioni();
  const en = lingua() === "en";
  const dialogo = useDialogo<HTMLDivElement>(onChiudi);
  const [album, setAlbum] = useState<Album | null>(null);
  const [errore, setErrore] = useState<string | null>(null);
  const [scelto, setScelto] = useState(0);
  const [suona, setSuona] = useState(false);
  const [carica, setCarica] = useState(false);
  const [tempo, setTempo] = useState(0);
  const [nota, setNota] = useState<string | null>(null);

  useEffect(() => {
    let vivo = true;
    fetch(`${BASE}album.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((a: Album) => vivo && setAlbum(a))
      .catch(() => vivo && setErrore(tr("La colonna sonora non c'è.", "The soundtrack is missing.")));
    return () => { vivo = false; };
  }, []);

  // ── il suono: un contesto, il brano decodificato di adesso, la sorgente che suona ──
  const audio = useRef<{ ac: AudioContext; uscita: GainNode } | null>(null);
  const decodificato = useRef<{ numero: number; buf: AudioBuffer } | null>(null);
  const sorgente = useRef<{ src: AudioBufferSourceNode; g: GainNode; partito: number; da: number } | null>(null);
  const giro = useRef(0);   // cresce a ogni comando: un caricamento vecchio non suona
  const albumRef = useRef(album);
  albumRef.current = album;

  const contesto = () => {
    if (!audio.current) {
      const ac = new AudioContext();
      audio.current = { ac, uscita: canale(ac, "musica") };
    }
    return audio.current;
  };
  const posizione = () => {
    const s = sorgente.current, a = audio.current;
    return s && a ? s.da + (a.ac.currentTime - s.partito) : 0;
  };
  const ferma = () => {
    const s = sorgente.current, a = audio.current;
    sorgente.current = null;
    if (!s || !a) return;
    const ora = a.ac.currentTime;
    s.src.onended = null;
    s.g.gain.cancelScheduledValues(ora);
    s.g.gain.setValueAtTime(s.g.gain.value, ora);
    s.g.gain.linearRampToValueAtTime(0, ora + ESCE);
    s.src.stop(ora + ESCE + 0.02);
  };
  /** Suona il brano `i` da `da` secondi; finito, parte il seguente (dopo l'ultimo, si ferma). */
  const suonaBrano = async (i: number, da = 0) => {
    const al = albumRef.current;
    if (!al) return;
    const b = al.brani[i];
    const g0 = ++giro.current;
    ferma();
    setScelto(i);
    setSuona(true);
    setTempo(da);
    const { ac, uscita } = contesto();
    if (ac.state === "suspended") await ac.resume().catch(() => {});
    let buf = decodificato.current?.numero === b.numero ? decodificato.current.buf : null;
    if (!buf) {
      setCarica(true);
      try {
        const r = await fetch(BASE + encodeURI(b.file));
        if (!r.ok || (r.headers.get("content-type") ?? "").includes("text/html")) throw new Error(b.file);
        buf = await ac.decodeAudioData(await r.arrayBuffer());
      } catch {
        if (g0 === giro.current) { setCarica(false); setSuona(false); setNota(tr(`Non si riesce a suonare «${b.titolo}».`, `“${b.titolo}” cannot be played.`)); }
        return;
      }
      if (g0 !== giro.current) return;
      decodificato.current = { numero: b.numero, buf };
      setCarica(false);
    }
    const src = ac.createBufferSource();
    src.buffer = buf;
    const g = ac.createGain();
    const ora = ac.currentTime;
    g.gain.setValueAtTime(0, ora);
    g.gain.linearRampToValueAtTime(1, ora + ENTRA);
    src.connect(g).connect(uscita);
    const inizio = Math.max(0, Math.min(da, buf.duration - 0.05));
    src.start(ora, inizio);
    src.onended = () => {
      if (sorgente.current?.src !== src) return;
      sorgente.current = null;
      if (i + 1 < al.brani.length) void suonaBrano(i + 1);
      else { setSuona(false); setTempo(0); }
    };
    sorgente.current = { src, g, partito: ora, da: inizio };
  };
  const pausa = () => { giro.current++; setTempo(posizione()); ferma(); setSuona(false); setCarica(false); };
  const tocca = (i: number) => {
    if (i === scelto && suona) pausa();
    else void suonaBrano(i, i === scelto ? tempo : 0);
  };

  // la barra del tempo segue il brano
  useEffect(() => {
    if (!suona) return;
    let r = 0;
    const passo = () => { if (sorgente.current) setTempo(posizione()); r = requestAnimationFrame(passo); };
    r = requestAnimationFrame(passo);
    return () => cancelAnimationFrame(r);
  }, [suona]);

  // chiudendo la pagina il brano esce in dissolvenza e il contesto si chiude
  useEffect(() => () => {
    giro.current++;
    ferma();
    const a = audio.current;
    audio.current = null;
    if (a) window.setTimeout(() => { a.ac.close().catch(() => {}); }, ESCE * 1000 + 100);
  }, []);

  const scarica = () => {
    setNota(tr("Un momento…", "One moment…"));
    scaricaColonnaSonora()
      .then((e) => setNota(e.tipo === "cartella" ? tr(`Salvata in ${e.dove}`, `Saved in ${e.dove}`) : e.tipo === "zip" ? tr(`Scaricata: ${e.nome}`, `Downloaded: ${e.nome}`) : null))
      .catch((err) => setNota(tr("Non è stato possibile: ", "It could not be done: ") + (err instanceof Error ? err.message : String(err))));
  };

  // ↑ ↓ (e Inizio, Fine) fra i brani
  const elenco = useRef<HTMLOListElement>(null);
  const frecce = (e: KeyboardEvent) => {
    const tutti = [...(elenco.current?.querySelectorAll<HTMLButtonElement>("button") ?? [])];
    const i = tutti.indexOf(document.activeElement as HTMLButtonElement);
    if (i < 0) return;
    const j = e.key === "ArrowDown" ? Math.min(tutti.length - 1, i + 1) : e.key === "ArrowUp" ? Math.max(0, i - 1)
      : e.key === "Home" ? 0 : e.key === "End" ? tutti.length - 1 : -1;
    if (j < 0) return;
    e.preventDefault();
    tutti[j].focus();
  };

  const brano = album?.brani[scelto];
  const conTesto = !!album?.testo && brano?.numero === album.testo.brano;
  const strofe = conTesto ? (en ? album!.testo!.en : album!.testo!.it).split(/\n\s*\n/) : [];
  const durataScelto = brano?.durata ?? 0;

  return (
    <div ref={dialogo} tabIndex={-1} role="dialog" aria-modal="true" aria-label={tr("La colonna sonora ufficiale", "The official soundtrack")}
      style={{ ["--cs-acc" as string]: accento, outline: "none", fontSize: base * scalaTesto(opz), position: "absolute", inset: 0, zIndex: 70,
        display: "flex", alignItems: "center", justifyContent: "center",
        background: "rgba(4,4,8,.78)", backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)", animation: "kf-launch .3s ease both", pointerEvents: "auto" }}
      onClick={onChiudi}>
      <div onClick={(e) => e.stopPropagation()} className="cs-pannello">
        <div className="cs-testa">
          <div>
            <p className="cs-sopra">{tr("la colonna sonora ufficiale", "the official soundtrack")}</p>
            <h2 className="cs-titolo">Il Viaggiatore</h2>
            <p className="cs-autore">{album ? `${album.autore} · ${album.anno} · ${tr("otto brani", "eight tracks")}` : " "}</p>
          </div>
          <button type="button" className="cs-chiudi" onClick={onChiudi} aria-label={tr("Chiudi la colonna sonora", "Close the soundtrack")}>{tr("chiudi", "close")} <b>Esc</b></button>
        </div>

        <div className="cs-corpo">
          <div className="cs-disco">
            <div className="cs-copertina" style={{ backgroundImage: `url("${BASE}copertina.jpg")` }} role="img"
              aria-label={tr("La copertina: i due fratelli al guado di Acquamorta", "The cover: the two brothers at the ford of Acquamorta")} />
            <div className="cs-suona" aria-live="polite">
              <button type="button" className="cs-tasto" disabled={!album} onClick={() => tocca(scelto)}
                aria-label={suona ? tr("Pausa", "Pause") : tr("Ascolta", "Play")}>
                <svg viewBox="0 0 24 24" width="1.1em" height="1.1em" aria-hidden="true">
                  {suona ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" /> : <path d="M8 5l11 7-11 7z" fill="currentColor" />}
                </svg>
              </button>
              <div className="cs-ora">
                <p className="cs-ora-titolo">{brano ? `${brano.numero}. ${brano.titolo}` : " "}</p>
                <input type="range" className="cs-barra" min={0} max={Math.max(1, durataScelto)} step={0.1} value={Math.min(tempo, durataScelto)}
                  disabled={!album} aria-label={tr("Punto del brano", "Position in the track")} aria-valuetext={`${mmss(tempo)} / ${mmss(durataScelto)}`}
                  style={{ ["--cs-pieno" as string]: `${durataScelto ? (Math.min(tempo, durataScelto) / durataScelto) * 100 : 0}%` }}
                  onChange={(e) => { const t = Number(e.target.value); if (suona) void suonaBrano(scelto, t); else setTempo(t); }} />
                <p className="cs-tempi"><span>{carica ? tr("si carica…", "loading…") : mmss(tempo)}</span><span>{mmss(durataScelto)}</span></p>
              </div>
            </div>
            <button type="button" className="cs-scarica" onClick={scarica}>
              {tr("Scarica tutta la colonna sonora", "Download the whole soundtrack")}
              <span>{tr("otto brani in MP3, la copertina, LEGGIMI e README", "eight MP3 tracks, the cover, LEGGIMI and README")}</span>
            </button>
            {nota && <p className="cs-nota" role="status">{nota}</p>}
          </div>

          <div className={"cs-destra" + (conTesto ? " cs-con-testo" : "")}>
            {errore && <p className="cs-nota">{errore}</p>}
            <ol ref={elenco} className="cs-elenco" aria-label={tr("I brani", "The tracks")} onKeyDown={frecce}>
              {album?.brani.map((b, i) => (
                <li key={b.numero}>
                  <button type="button" className={"cs-brano" + (i === scelto ? " cs-scelto" : "")} aria-current={i === scelto ? "true" : undefined}
                    onClick={() => tocca(i)}>
                    <span className="cs-numero">{i === scelto && suona ? "♪" : String(b.numero).padStart(2, "0")}</span>
                    <span className="cs-nomi">
                      <span className="cs-nome">{b.titolo}</span>
                      <span className="cs-luogo">{en ? b.luogo_en : b.luogo}</span>
                    </span>
                    <span className="cs-durata">{mmss(b.durata)}</span>
                  </button>
                </li>
              ))}
            </ol>
            {conTesto ? (
              <div className="cs-testo" tabIndex={0} aria-label={en ? "Translation of the Italian lyrics" : "Il testo della canzone"}>
                <p className="cs-testo-titolo">{en ? "Translation of the Italian lyrics" : "Il testo"}</p>
                {strofe.map((s, k) => <p key={k} className="cs-strofa">{s}</p>)}
              </div>
            ) : (
              <p className="cs-piede">{tr("Un brano per ognuna delle sette zone del viaggio, e la canzone dei titoli di coda. Tocca un brano per ascoltarlo.",
                "One track for each of the seven zones of the journey, and the song of the end credits. Choose a track to listen to it.")}</p>
            )}
          </div>
        </div>
        <p className="cs-aiuto">{tr("↑ ↓ scegli · Invio ascolta · Esc chiude", "↑ ↓ choose · Enter plays · Esc closes")}</p>
      </div>
    </div>
  );
}
