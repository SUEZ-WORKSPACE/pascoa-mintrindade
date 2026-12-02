import { ritmos } from "@/lib/conteudo";
import s from "./ListaRitmos.module.css";

// Os seis ritmos do programa, como um alinhamento impresso.
export default function ListaRitmos() {
  return (
    <ul className={s.ritmos} aria-label="Os ritmos do concerto">
      {ritmos.map((r) => (
        <li key={r} className="display">
          {r}
        </li>
      ))}
    </ul>
  );
}
