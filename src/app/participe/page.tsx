import type { Metadata } from "next";
import Link from "next/link";
import Pagina from "@/components/Pagina";
import CabecaPagina from "@/components/CabecaPagina";
import Moldura from "@/components/Moldura";
import Participar from "@/components/Participar";
import Seguinte from "@/components/Seguinte";
import s from "./participe.module.css";

export const metadata: Metadata = { title: "Participe" };

export default function PaginaParticipe() {
  return (
    <Pagina>
      <CabecaPagina
        titulo="Faça parte do concerto"
        lead="Diga-nos como quer participar e falamos consigo pelo WhatsApp"
        lado={<Moldura cena="jerusalem" />}
      />
      <section className={s.secao}>
        <div className={s.form} data-revelar="">
          <Participar />
        </div>
        <aside className={s.lado} data-revelar="" style={{ "--atraso": "120ms" } as React.CSSProperties}>
          <blockquote>
            <p className="display">Fazer dos ouvintes também intérpretes dos cânticos</p>
            <cite>Do programa do Concerto de Páscoa</cite>
          </blockquote>
          <p className={s.texto}>
            No concerto, a música, a dança, a poesia e o teatro interagem. Há lugar para quem sobe ao palco e para quem
            serve nos bastidores.
          </p>
          <Link href="/contacto" className={s.link}>
            Prefere telefonar ou escrever um email?
          </Link>
        </aside>
      </section>
      <Seguinte href="/contacto" rotulo="A seguir" titulo="Celebre connosco" />
    </Pagina>
  );
}
