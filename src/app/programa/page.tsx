import type { Metadata } from "next";
import Pagina from "@/components/Pagina";
import CabecaPagina from "@/components/CabecaPagina";
import Livro from "@/components/Livro";
import Seguinte from "@/components/Seguinte";

export const metadata: Metadata = { title: "O programa" };

export default function PaginaPrograma() {
  return (
    <Pagina>
      <CabecaPagina
        compacta
        titulo="Folheie o livro do concerto"
        lead="Clique na página, use as setas do teclado ou deslize com o dedo"
      />
      <Livro />
      <Seguinte href="/interpretes" rotulo="A seguir" titulo="Os intérpretes" />
    </Pagina>
  );
}
