import type { Metadata } from "next";
import Pagina from "@/components/Pagina";
import CabecaPagina from "@/components/CabecaPagina";
import Capitulos from "@/components/Capitulos";
import IndiceDias from "@/components/IndiceDias";
import Seguinte from "@/components/Seguinte";
import TumuloVazio from "@/components/TumuloVazio";

export const metadata: Metadata = { title: "A história" };

export default function PaginaHistoria() {
  return (
    <Pagina>
      <CabecaPagina
        titulo="A semana que mudou a história"
        lead="Seis dias, da entrada em Jerusalém ao túmulo vazio, com as palavras das Escrituras"
        lado={<IndiceDias />}
      />
      <Capitulos />
      <TumuloVazio />
      <Seguinte href="/programa" rotulo="A seguir" titulo="O programa do concerto" />
    </Pagina>
  );
}
