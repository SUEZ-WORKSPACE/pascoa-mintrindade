import Pagina from "@/components/Pagina";
import Destaques from "@/components/Destaques";
import Manifesto from "@/components/Manifesto";
import Entradas from "@/components/Entradas";

export default function Inicio() {
  return (
    <Pagina>
      <Destaques />
      <Manifesto />
      <Entradas />
    </Pagina>
  );
}
