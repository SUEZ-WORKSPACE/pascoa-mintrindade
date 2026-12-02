import type { Metadata } from "next";
import Pagina from "@/components/Pagina";
import CabecaPagina from "@/components/CabecaPagina";
import ListaMusicas from "@/components/ListaMusicas";
import ListaRitmos from "@/components/ListaRitmos";
import Seguinte from "@/components/Seguinte";
import { lerMusicas } from "@/lib/musicas";
import s from "./musicas.module.css";

export const metadata: Metadata = { title: "Músicas" };

export default function PaginaMusicas() {
  const faixas = lerMusicas();
  return (
    <Pagina>
      <CabecaPagina
        titulo="Ouça o concerto"
        lead="Cânticos tradicionais cristãos na linha gospel, nos ritmos da música popular angolana e africana"
        lado={<ListaRitmos />}
      />
      <section className={s.secao} aria-label="Faixas">
        <ListaMusicas faixas={faixas} />
      </section>
      <section className={s.citacao}>
        <blockquote>
          <p className="display">
            Através da voz, dos movimentos e da percussão, fazer dos ouvintes também intérpretes dos cânticos tradicionais
            cristãos
          </p>
          <cite>Do programa do Concerto de Páscoa</cite>
        </blockquote>
      </section>
      <Seguinte href="/participe" rotulo="A seguir" titulo="Faça parte do concerto" />
    </Pagina>
  );
}
