"use client";

import { useEffect, useRef, useState } from "react";
import s from "./FiguraHairline.module.css";

// Monta uma figura Hairline (motor @lucasmarkes/hairline, sem alterações, em /public/hairline)
// como a bancada da skill faz, sem os controlos: só o desenho e a leitura no canto.
type Figura = {
  name: string;
  means: string;
  range: [number, number, number];
  tour: ([number, number] | null)[] | null;
  mount: (
    ctx: { stage: HTMLElement; svg: SVGSVGElement; read: { textContent: string | null } },
    value: number,
  ) => { set: (v: number) => void; destroy: () => void };
};

type Janela = Window & {
  HL?: {
    inject: (root: Document) => void;
    mk: (tag: string, attrs: Record<string, string>, parent: Element) => SVGSVGElement;
    tour: (stage: Element, stops: unknown, onStop?: (i: number) => void) => { stop: () => void };
    LAP: unknown;
  };
  hairline?: (f: Figura) => void;
  __figuras?: Record<string, Figura>;
};

const carregar = (src: string) =>
  new Promise<void>((ok, falha) => {
    if (document.querySelector(`script[data-hl="${src}"]`)) return ok();
    const el = document.createElement("script");
    el.src = src;
    el.async = false;
    el.dataset.hl = src;
    el.onload = () => ok();
    el.onerror = () => falha(new Error(`não carregou ${src}`));
    document.head.appendChild(el);
  });

async function obterFigura(nome: string): Promise<Figura> {
  const w = window as Janela;
  w.__figuras ??= {};
  if (w.__figuras[nome]) return w.__figuras[nome];
  w.hairline = (f) => {
    w.__figuras![f.name] = f;
  };
  await carregar("/hairline/kernel.js");
  await carregar(`/hairline/${nome}.js`);
  return w.__figuras[nome];
}

export default function FiguraHairline({
  nome,
  legenda,
  leituras = {},
}: {
  nome: string;
  legenda?: string;
  leituras?: Record<string, string>;
}) {
  const palco = useRef<HTMLDivElement>(null);
  const [leitura, setLeitura] = useState("");

  useEffect(() => {
    let vivo = true;
    let destruir = () => {};
    obterFigura(nome).then((fig) => {
      const stage = palco.current;
      const HL = (window as Janela).HL;
      if (!vivo || !stage || !fig || !HL) return;
      HL.inject(document);
      stage.setAttribute("data-hairline", fig.name);
      stage.setAttribute("data-hairline-theme", "light");
      const svg = HL.mk("svg", { viewBox: "0 0 400 320", "aria-hidden": "true" }, stage);
      let texto: string | null = null;
      const read = {
        get textContent() {
          return texto;
        },
        set textContent(v: string | null) {
          texto = v == null ? "" : String(v);
          setLeitura(texto);
        },
      };
      const handle = fig.mount({ stage, svg, read }, fig.range[1]);
      if (texto === null) read.textContent = "rest";

      // A volta automática começa quando a figura entra no ecrã e cede a uma mão real.
      let volta: { stop: () => void } | null = null;
      const io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting && !volta && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          volta = HL.tour(stage, fig.tour ?? HL.LAP);
        }
        if (!e.isIntersecting && volta) {
          volta.stop();
          volta = null;
        }
      });
      io.observe(stage);
      destruir = () => {
        io.disconnect();
        volta?.stop();
        handle.destroy();
        svg.remove();
      };
    });
    return () => {
      vivo = false;
      destruir();
    };
  }, [nome]);

  return (
    <figure className={s.figura}>
      <div ref={palco} className={s.palco} role="img" aria-label={legenda} />
      <span className={s.leitura} aria-hidden="true">
        {leitura === "rest" ? "" : (leituras[leitura] ?? leitura)}
      </span>
      {legenda && <figcaption className={s.legenda}>{legenda}</figcaption>}
    </figure>
  );
}
