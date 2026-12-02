import CenaSVG, { type CenaOuCoroa } from "./Cenas";
import s from "./Moldura.module.css";

// Uma cena pintada num quadro, para o lado direito das aberturas.
export default function Moldura({ cena }: { cena: CenaOuCoroa }) {
  return (
    <div className={s.moldura}>
      <CenaSVG cena={cena} className={s.svg} />
    </div>
  );
}
