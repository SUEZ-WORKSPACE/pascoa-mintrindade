import FiguraHairline from "./FiguraHairline";
import s from "./TumuloVazio.module.css";

export default function TumuloVazio() {
  return (
    <section className={s.secao} aria-label="O túmulo vazio">
      <div className={s.texto} data-revelar="">
        <p className={s.sobre}>Domingo de manhã</p>
        <h2 className="display">Aproxime-se do túmulo</h2>
        <p className={s.lead}>A pedra já foi removida. Leve o cursor até à porta e veja o que as mulheres encontraram</p>
      </div>
      <div className={s.figura} data-revelar="" style={{ "--atraso": "120ms" } as React.CSSProperties}>
        <FiguraHairline
          nome="sepulcro"
          legenda="O túmulo de pedra; a grande pedra rola para o lado"
          leituras={{ vazio: "Ele não está aqui", selado: "Selado" }}
        />
      </div>
    </section>
  );
}
