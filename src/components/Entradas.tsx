import Link from "next/link";
import CenaSVG, { type CenaOuCoroa } from "./Cenas";
import { IconeSeta } from "./Icones";
import s from "./Entradas.module.css";

const entradas: { href: string; cena: CenaOuCoroa; titulo: string; texto: string }[] = [
  {
    href: "/historia",
    cena: "ressurreicao",
    titulo: "A história",
    texto: "Seis dias, do Domingo de Ramos ao túmulo vazio",
  },
  {
    href: "/programa",
    cena: "ceia",
    titulo: "O programa",
    texto: "O livro do concerto, para folhear página a página",
  },
  {
    href: "/interpretes",
    cena: "getsemani",
    titulo: "Os intérpretes",
    texto: "Quatro vozes do musical angolano",
  },
];

export default function Entradas() {
  return (
    <nav className={s.entradas} aria-label="Explorar">
      {entradas.map((e, i) => (
        <Link
          key={e.href}
          href={e.href}
          className={s.entrada}
          data-revelar=""
          style={{ "--atraso": `${i * 80}ms` } as React.CSSProperties}
        >
          <div className={s.cena}>
            <CenaSVG cena={e.cena} className={s.svg} />
          </div>
          <span className={`display ${s.titulo}`}>
            {e.titulo}
            <IconeSeta className={s.seta} />
          </span>
          <span className={s.texto}>{e.texto}</span>
        </Link>
      ))}
    </nav>
  );
}
