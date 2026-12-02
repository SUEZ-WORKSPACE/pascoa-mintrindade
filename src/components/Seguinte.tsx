import Link from "next/link";
import { IconeSeta } from "./Icones";
import s from "./Seguinte.module.css";

export default function Seguinte({ href, rotulo, titulo }: { href: string; rotulo: string; titulo: string }) {
  return (
    <div className={s.envolve}>
      <Link href={href} className={s.seguinte} data-revelar="">
        <span className={s.rotulo}>{rotulo}</span>
        <span className={`display ${s.titulo}`}>
          {titulo}
          <IconeSeta tamanho={32} className={s.seta} />
        </span>
      </Link>
    </div>
  );
}
