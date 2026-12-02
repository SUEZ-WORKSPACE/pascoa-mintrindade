import { TresCruzes } from "./Icones";
import s from "./CabecaPagina.module.css";

// Abertura das páginas interiores: o título à esquerda e, à direita, a peça da página
// (um índice, uma cena, a lista de ritmos). Em modo compacto fica numa só faixa baixa,
// para o que vem a seguir (o livro, a lista) aparecer logo no primeiro ecrã.
export default function CabecaPagina({
  titulo,
  lead,
  lado,
  compacta = false,
}: {
  titulo: string;
  lead?: string;
  lado?: React.ReactNode;
  compacta?: boolean;
}) {
  return (
    <header className={`${s.cabeca} ${compacta ? s.compacta : ""} ${lado ? s.comLado : ""}`}>
      <div className={s.texto}>
        <TresCruzes tamanho={32} className={s.marca} />
        <h1 className={`display ${s.titulo}`}>{titulo}</h1>
        {lead && <p className={s.lead}>{lead}</p>}
      </div>
      {lado && <div className={s.lado}>{lado}</div>}
    </header>
  );
}
