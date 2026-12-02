"use client";

import { useEffect, useRef } from "react";
import FiguraHairline from "./FiguraHairline";
import s from "./Manifesto.module.css";

const frase =
  "A Páscoa celebra a morte e a ressurreição de nosso Senhor Jesus Cristo, trazendo salvação para todos os que crêem nEle.";
const remate = "É a maior festa dos cristãos, e nós celebramo-la a cantar.";

// As palavras acendem-se, uma a uma, à medida que a página desce.
export default function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const palavras = Array.from(el.querySelectorAll<HTMLSpanElement>("span"));
    let frame = 0;
    const atualizar = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(Math.max((vh * 0.85 - r.top) / (r.height + vh * 0.35), 0), 1);
      const n = p * palavras.length;
      palavras.forEach((w, i) => {
        w.style.opacity = String(0.18 + Math.min(Math.max(n - i, 0), 1) * 0.82);
      });
    };
    const pedir = () => {
      if (!frame) frame = requestAnimationFrame(atualizar);
    };
    atualizar();
    window.addEventListener("scroll", pedir, { passive: true });
    window.addEventListener("resize", pedir);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
    };
  }, []);

  return (
    <section className={s.manifesto} aria-label="O que é a Páscoa">
      <div className={s.texto}>
      <p ref={ref} className={`display ${s.frase}`} aria-label={frase}>
        {frase.split(" ").map((w, i) => (
          <span key={i} aria-hidden="true">
            {w}{" "}
          </span>
        ))}
      </p>
      <p className={`display ${s.remate}`} data-revelar="">
        {remate}
      </p>
      <p className={s.ref}>Do programa do Concerto de Páscoa</p>
      </div>
      <div className={s.figura} data-revelar="" style={{ "--atraso": "120ms" } as React.CSSProperties}>
        <FiguraHairline
          nome="calvario"
          legenda="As três cruzes no Calvário; a que está mais perto ergue-se"
          leituras={{ central: "Jesus", esquerda: "Um malfeitor", direita: "O outro malfeitor" }}
        />
      </div>
    </section>
  );
}
