import { historia } from "@/lib/conteudo";
import CenaSVG from "./Cenas";
import s from "./Capitulos.module.css";

export default function Capitulos() {
  return (
    <ol className={s.capitulos}>
      {historia.map((c, i) => (
        <li key={c.id} id={c.id} className={s.capitulo}>
          <div className={s.cena} data-revelar="">
            <CenaSVG cena={c.id} className={s.svg} />
          </div>
          <div className={s.texto}>
            <p className={s.numero} data-revelar="">
              {String(i + 1).padStart(2, "0")}
              <span>{c.dia}</span>
            </p>
            <h2 className={`display ${s.titulo}`} data-revelar="" style={{ "--atraso": "80ms" } as React.CSSProperties}>
              {c.titulo}
            </h2>
            <p className={s.corpo} data-revelar="" style={{ "--atraso": "160ms" } as React.CSSProperties}>
              {c.texto}
            </p>
            <blockquote className={s.versiculo} data-revelar="" style={{ "--atraso": "240ms" } as React.CSSProperties}>
              <p className="display">{c.versiculo}</p>
              <cite>{c.referencia}</cite>
            </blockquote>
          </div>
        </li>
      ))}
    </ol>
  );
}
