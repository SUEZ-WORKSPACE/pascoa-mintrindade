"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { historia } from "@/lib/conteudo";
import CenaSVG, { type CenaOuCoroa } from "./Cenas";
import Coroa3D from "./Coroa3D";
import Contagem from "./Contagem";
import s from "./Destaques.module.css";

type Slide = {
  id: CenaOuCoroa;
  dia: string;
  titulo: string;
  texto: string;
  versiculo?: string;
  referencia?: string;
};

const slides: Slide[] = [
  {
    id: "coroa",
    dia: "Ministério Trindade apresenta",
    titulo: "Concerto de Páscoa",
    texto: "A morte e a ressurreição de Jesus Cristo contadas em música, dança, poesia e teatro, nos ritmos de Angola",
  },
  ...historia,
];

// Dois dias de luz: o Domingo de Ramos e a manhã da ressurreição. Os outros são de noite.
const CLAROS = new Set<CenaOuCoroa>(["jerusalem", "ressurreicao"]);

const total = slides.length;
const TEMPO = 3000; // cada slide fica 3 segundos
const ABRIR = 1100;

type Abertura = { indice: number; clip: string };

export default function Destaques() {
  const [atual, setAtual] = useState(0);
  const [abertura, setAbertura] = useState<Abertura | null>(null);
  const [pausa, setPausa] = useState(false);
  const secRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const cartoesRef = useRef<Map<number, HTMLButtonElement>>(new Map());
  const antes = useRef<Map<number, DOMRect>>(new Map());
  const ocupado = useRef(false);

  const fila = Array.from({ length: total - 1 }, (_, k) => (atual + 1 + k) % total);

  // FLIP: depois de a fila rodar, cada cartão desliza do sítio antigo para o novo.
  useLayoutEffect(() => {
    const a = antes.current;
    if (!a.size) return;
    cartoesRef.current.forEach((el, i) => {
      const r0 = a.get(i);
      const r1 = el.getBoundingClientRect();
      if (!r0) {
        el.animate(
          [
            { opacity: 0, transform: "translateX(48px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 700, easing: "cubic-bezier(.22,1,.36,1)", delay: 120 },
        );
        return;
      }
      const dx = r0.left - r1.left;
      if (dx) el.animate([{ transform: `translateX(${dx}px)` }, { transform: "none" }], { duration: 800, easing: "cubic-bezier(.22,1,.36,1)" });
    });
    antes.current = new Map();
  }, [atual]);

  const abrir = useCallback(
    (indice: number) => {
      if (ocupado.current || indice === atual) return;
      const sec = secRef.current;
      if (!sec) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setAtual(indice);
        return;
      }
      ocupado.current = true;
      const origem = cartoesRef.current.get(indice);
      let clip = "inset(0px 0px 0px 0px round 0px)";
      if (origem) {
        const S = sec.getBoundingClientRect();
        const r = origem.getBoundingClientRect();
        clip = `inset(${r.top - S.top}px ${S.right - r.right}px ${S.bottom - r.bottom}px ${r.left - S.left}px round 14px)`;
      }
      setAbertura({ indice, clip });
    },
    [atual],
  );

  // O cartão cresce até ocupar a secção (clip-path), depois troca o fundo.
  useEffect(() => {
    const el = overlayRef.current;
    if (!abertura || !el) return;
    const anim = el.animate([{ clipPath: abertura.clip }, { clipPath: "inset(0px 0px 0px 0px round 0px)" }], {
      duration: ABRIR,
      easing: "cubic-bezier(.76,0,.24,1)",
      fill: "forwards",
    });
    anim.onfinish = () => {
      antes.current = new Map();
      cartoesRef.current.forEach((c, i) => antes.current.set(i, c.getBoundingClientRect()));
      setAtual(abertura.indice);
      setAbertura(null);
      ocupado.current = false;
    };
    return () => anim.cancel();
  }, [abertura]);

  // Pausa quando o separador está escondido.
  useEffect(() => {
    const f = () => setPausa(document.hidden);
    document.addEventListener("visibilitychange", f);
    return () => document.removeEventListener("visibilitychange", f);
  }, []);

  const slide = slides[atual];
  const ehCoroa = slide.id === "coroa";
  const claro = CLAROS.has(slide.id);

  // O cabeçalho (fora desta secção) lê o tom do slide para escolher a cor do texto.
  useEffect(() => {
    document.documentElement.dataset.slide = claro ? "claro" : "escuro";
    return () => {
      delete document.documentElement.dataset.slide;
    };
  }, [claro]);
  const coroaVisivel = ehCoroa || abertura?.indice === 0;

  return (
    <section
      ref={secRef}
      className={s.destaques}
      data-tema={claro ? "claro" : "escuro"}
      aria-roledescription="carrossel"
      aria-label="A semana da Páscoa"
      onMouseEnter={() => setPausa(true)}
      onMouseLeave={() => setPausa(false)}
    >
      <div className={s.fundo}>
        <CenaSVG cena={slide.id} comCoroa={false} className={s.svg} />
      </div>
      {abertura && (
        <div ref={overlayRef} className={s.fundo} style={{ clipPath: abertura.clip }}>
          <CenaSVG cena={slides[abertura.indice].id} comCoroa={false} className={s.svg} />
        </div>
      )}
      <div className={`${s.coroa} ${coroaVisivel ? s.coroaVisivel : ""}`}>
        <Coroa3D className={s.coroaCanvas} ativo={coroaVisivel} />
      </div>
      <div className={s.veu} />

      <div className={s.conteudo}>
        <article key={slide.id} className={s.texto} aria-live="polite">
          <span className={s.traco} />
          <p className={s.dia}>{slide.dia}</p>
          {ehCoroa ? (
            <h1 className={`display ${s.titulo} ${s.tituloGrande}`}>{slide.titulo}</h1>
          ) : (
            <h2 className={`display ${s.titulo}`}>{slide.titulo}</h2>
          )}
          <p className={s.corpo}>{slide.texto}</p>
          {slide.versiculo && (
            <blockquote className={s.versiculo}>
              <p className="display">{slide.versiculo}</p>
              <cite>{slide.referencia}</cite>
            </blockquote>
          )}
          <div className={s.acoes}>
            {ehCoroa ? (
              <>
                <Link href="/programa" className={s.primario}>
                  Folhear o programa
                </Link>
                <Link href="/historia" className={s.secundario}>
                  Conhecer a história
                </Link>
              </>
            ) : (
              <Link href={`/historia#${slide.id}`} className={s.secundario}>
                Ler este dia
              </Link>
            )}
          </div>
        </article>

        <div className={s.lado}>
          <div className={s.cartoes}>
            {fila.map((i) => {
              const c = slides[i];
              return (
                <button
                  key={c.id}
                  ref={(el) => {
                    if (el) cartoesRef.current.set(i, el);
                    else cartoesRef.current.delete(i);
                  }}
                  className={`${s.cartao} ${abertura?.indice === i ? s.aSair : ""}`}
                  onClick={() => abrir(i)}
                  aria-label={`Abrir: ${c.titulo}`}
                >
                  <CenaSVG cena={c.id} className={s.svg} />
                  <span className={s.cartaoTexto}>
                    <span className={s.cartaoDia}>{c.id === "coroa" ? "Início" : c.dia}</span>
                    <span className={`display ${s.cartaoTitulo}`}>{c.titulo}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className={s.controles}>
            <div className={s.progresso} data-pausa={pausa || abertura ? "" : undefined}>
              <span key={atual} onAnimationEnd={() => abrir((atual + 1) % total)} style={{ animationDuration: `${TEMPO}ms` }} />
            </div>
            <span className={s.numero}>
              {String(atual + 1).padStart(2, "0")}
              <small> / {String(total).padStart(2, "0")}</small>
            </span>
          </div>
        </div>
      </div>

      <div className={s.rodape}>
        <Contagem />
      </div>
    </section>
  );
}
