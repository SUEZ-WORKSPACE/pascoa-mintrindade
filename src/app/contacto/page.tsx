import type { Metadata } from "next";
import Pagina from "@/components/Pagina";
import CabecaPagina from "@/components/CabecaPagina";
import Contactos from "@/components/Contactos";
import Moldura from "@/components/Moldura";

export const metadata: Metadata = { title: "Contacto" };

export default function PaginaContacto() {
  return (
    <Pagina>
      <CabecaPagina
        titulo="Celebre connosco"
        lado={<Moldura cena="ressurreicao" />}
        lead="Fale connosco para saber a data, o local e os convites do próximo Concerto de Páscoa"
      />
      <Contactos />
    </Pagina>
  );
}
