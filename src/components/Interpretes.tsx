import Image from "next/image";
import { interpretes } from "@/lib/conteudo";
import CenaSVG from "./Cenas";
import type { CenaId } from "@/lib/conteudo";
import s from "./Interpretes.module.css";

// Até chegarem as fotografias, cada voz tem uma cena da semana por trás do nome.
const cenas: CenaId[] = ["getsemani", "ceia", "calvario", "tumulo"];

export default function Interpretes() {
  return (
    <section className={s.secao}>
      <ul className={s.grelha}>
        {interpretes.map((p, i) => (
          <li key={p.nome} className={s.pessoa} data-revelar="" style={{ "--atraso": `${i * 90}ms` } as React.CSSProperties}>
            <div className={s.retrato}>
              {p.foto ? (
                <Image src={p.foto} alt={`${p.nome} ${p.apelido}`} fill preload sizes="(max-width: 900px) 50vw, 25vw" className={s.img} />
              ) : (
                <CenaSVG cena={cenas[i % cenas.length]} className={s.cena} />
              )}
              <span className={s.numero}>{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 className={`display ${s.nome}`}>
              {p.nome} <span>{p.apelido}</span>
            </h3>
            {p.bio && p.bio.map((t) => <p key={t} className={s.bio}>{t}</p>)}
          </li>
        ))}
      </ul>
    </section>
  );
}
