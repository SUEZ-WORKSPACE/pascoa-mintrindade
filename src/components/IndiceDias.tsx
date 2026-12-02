import { historia } from "@/lib/conteudo";
import s from "./IndiceDias.module.css";

// O índice da semana, ao lado do título de /historia: cada dia salta para o seu capítulo.
export default function IndiceDias() {
  return (
    <nav aria-label="Os seis dias">
      <ol className={s.indice}>
        {historia.map((c, i) => (
          <li key={c.id}>
            <a href={`#${c.id}`}>
              <span className={s.n}>{String(i + 1).padStart(2, "0")}</span>
              <span className={s.dia}>{c.dia}</span>
              <span className={`display ${s.titulo}`}>{c.titulo}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
