"use client";

import { useEffect, useRef, useState } from "react";
import type { Faixa } from "@/lib/conteudo";
import { nivelAudio } from "@/lib/audio";
import { IconePausa, IconePlay, IconeSeguinte } from "./Icones";
import s from "./Musica.module.css";

// Vive no layout: continua a tocar quando se muda de página.
export default function Musica({ faixas }: { faixas: Faixa[] }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const leitorRef = useRef<HTMLDivElement>(null);
  const barrasRef = useRef<HTMLSpanElement[]>([]);
  const analisador = useRef<AnalyserNode | null>(null);
  const contexto = useRef<AudioContext | null>(null);
  const pausadoPeloUtilizador = useRef(false);
  const [faixa, setFaixa] = useState(0);
  const [tocar, setTocar] = useState(false);
  const tocarAoMudar = useRef(false);

  // O analisador só pode nascer depois de um gesto do utilizador.
  const ligarAnalisador = () => {
    const el = audioRef.current;
    if (!el) return;
    if (contexto.current) {
      void contexto.current.resume();
      return;
    }
    try {
      const Ctx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new Ctx();
      const fonte = ctx.createMediaElementSource(el);
      const a = ctx.createAnalyser();
      a.fftSize = 64;
      a.smoothingTimeConstant = 0.8;
      fonte.connect(a);
      a.connect(ctx.destination);
      contexto.current = ctx;
      analisador.current = a;
    } catch {
      // sem Web Audio: a música toca na mesma, só sem as barras
    }
  };

  // Tenta tocar logo; se o browser bloquear, começa no primeiro clique, toque ou tecla.
  useEffect(() => {
    const el = audioRef.current;
    if (!el || !faixas.length) return;
    el.volume = 0.7;
    const arrancar = (e: Event) => {
      // um clique no próprio leitor é tratado pelo botão
      if (leitorRef.current?.contains(e.target as Node)) return limpar();
      if (pausadoPeloUtilizador.current) return limpar();
      ligarAnalisador();
      el.play()
        .then(limpar)
        .catch(() => undefined);
    };
    const eventos = ["pointerdown", "keydown", "touchstart"] as const;
    const limpar = () => eventos.forEach((e) => window.removeEventListener(e, arrancar));
    el.play().catch(() => eventos.forEach((e) => window.addEventListener(e, arrancar, { passive: true })));
    return limpar;
  }, [faixas.length]);

  useEffect(() => {
    let frame = 0;
    const dados = new Uint8Array(32);
    const loop = () => {
      frame = requestAnimationFrame(loop);
      const a = analisador.current;
      if (!a || !tocar) {
        nivelAudio.valor *= 0.9;
        barrasRef.current.forEach((b) => b && (b.style.transform = "scaleY(0.2)"));
        return;
      }
      a.getByteFrequencyData(dados);
      let soma = 0;
      for (let i = 0; i < 12; i++) soma += dados[i];
      nivelAudio.valor = Math.min(soma / (12 * 255), 1);
      barrasRef.current.forEach((b, i) => {
        if (b) b.style.transform = `scaleY(${0.2 + (dados[2 + i * 3] / 255) * 0.8})`;
      });
    };
    loop();
    return () => cancelAnimationFrame(frame);
  }, [tocar]);

  // Ao mudar de faixa por pedido, toca a nova assim que o <audio> a tiver.
  useEffect(() => {
    if (!tocarAoMudar.current) return;
    tocarAoMudar.current = false;
    void audioRef.current?.play().catch(() => undefined);
  }, [faixa]);

  // Conversa com a página /musicas: ela pede uma faixa, o leitor diz o que está a tocar.
  useEffect(() => {
    const anunciar = () =>
      window.dispatchEvent(new CustomEvent("musica:estado", { detail: { faixa: faixa % (faixas.length || 1), tocar } }));
    const pedir = (e: Event) => {
      const i = (e as CustomEvent<number>).detail;
      const el = audioRef.current;
      if (!el) return;
      ligarAnalisador();
      pausadoPeloUtilizador.current = false;
      if (i === faixa % faixas.length) {
        if (el.paused) void el.play().catch(() => undefined);
        else {
          pausadoPeloUtilizador.current = true;
          el.pause();
        }
      } else {
        tocarAoMudar.current = true;
        setFaixa(i);
      }
    };
    anunciar();
    window.addEventListener("musica:tocar", pedir);
    window.addEventListener("musica:pedir-estado", anunciar);
    return () => {
      window.removeEventListener("musica:tocar", pedir);
      window.removeEventListener("musica:pedir-estado", anunciar);
    };
  }, [faixa, tocar, faixas.length]);

  if (!faixas.length) return null;
  const atual = faixas[faixa % faixas.length];

  const alternar = () => {
    const el = audioRef.current;
    if (!el) return;
    ligarAnalisador();
    if (el.paused) {
      pausadoPeloUtilizador.current = false;
      void el.play().catch(() => undefined);
    } else {
      pausadoPeloUtilizador.current = true;
      el.pause();
    }
  };

  const seguinte = () => {
    tocarAoMudar.current = true;
    setFaixa((f) => (f + 1) % faixas.length);
  };

  return (
    <div ref={leitorRef} className={s.leitor} data-tocar={tocar || undefined} style={{ viewTransitionName: "leitor" }}>
      <audio
        ref={audioRef}
        src={atual.src}
        preload="auto"
        loop={faixas.length === 1}
        onPlay={() => setTocar(true)}
        onPause={() => setTocar(false)}
        onEnded={seguinte}
      />
      <button className={s.play} onClick={alternar} aria-label={tocar ? "Pausar música" : "Tocar música"}>
        {tocar ? <IconePausa /> : <IconePlay />}
      </button>
      <span className={s.barras} aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} ref={(el) => void (el && (barrasRef.current[i] = el))} />
        ))}
      </span>
      <span className={s.info}>
        <span className={s.titulo}>{atual.titulo}</span>
        <span className={s.autor}>{tocar ? atual.interprete : "Toque para ouvir"}</span>
      </span>
      {faixas.length > 1 && (
        <button className={s.proxima} onClick={seguinte} aria-label="Música seguinte">
          <IconeSeguinte tamanho={16} />
        </button>
      )}
    </div>
  );
}
