import type { Metadata } from "next";
import Pagina from "@/components/Pagina";
import CabecaPagina from "@/components/CabecaPagina";
import Interpretes from "@/components/Interpretes";
import Seguinte from "@/components/Seguinte";

export const metadata: Metadata = { title: "Intérpretes" };

export default function PaginaInterpretes() {
  return (
    <Pagina>
      <CabecaPagina
        compacta
        titulo="Os intérpretes"
        lead="Quatro vozes do musical angolano, nos ritmos de Angola"
      />
      <Interpretes />
      <Seguinte href="/musicas" rotulo="A seguir" titulo="Ouça o concerto" />
    </Pagina>
  );
}
