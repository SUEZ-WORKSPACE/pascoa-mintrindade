"use client";

import { useEffect, useState } from "react";
import type { Faixa } from "@/lib/conteudo";
import { IconePausa, IconePlay } from "./Icones";
import s from "./ListaMusicas.module.css";

// A lista não toca nada sozinha: pede ao leitor do site (que vive no layout) e mostra o que ele diz.
export default function ListaMusicas({ faixas }: { faixas: Faixa[] }) {
  const [estado, setEstado] = useState({ faixa: -1, tocar: false });

  useEffect(() => {
    const f = (e: Event) => setEstado((e as CustomEvent<{ faixa: number; tocar: boolean }>).detail);
    window.addEventListener("musica:estado", f);
    window.dispatchEvent(new Event("musica:pedir-estado"));
    return () => window.removeEventListener("musica:estado", f);
  }, []);

  if (!faixas.length) {
    return <p className={s.vazio}>As músicas do concerto vão aparecer aqui</p>;
  }

  return (
    <ol className={s.lista}>
      {faixas.map((f, i) => {
        const aTocar = estado.faixa === i && estado.tocar;
        return (
          <li key={f.src} className={s.faixa} data-atual={aTocar || undefined}>
            <button
              className={s.botao}
              onClick={() => window.dispatchEvent(new CustomEvent("musica:tocar", { detail: i }))}
              aria-label={aTocar ? `Pausar ${f.titulo}` : `Tocar ${f.titulo}`}
              aria-pressed={aTocar}
            >
              <span className={s.n}>{String(i + 1).padStart(2, "0")}</span>
              <span className={s.icone}>{aTocar ? <IconePausa /> : <IconePlay />}</span>
              <span className={`display ${s.titulo}`}>{f.titulo}</span>
              <span className={s.interprete}>{f.interprete}</span>
              <span className={s.estado}>{aTocar ? "A tocar" : ""}</span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
