import { igreja } from "@/lib/conteudo";
import { IconeEmail, IconeLocal, IconeWhatsapp } from "./Icones";
import s from "./Contactos.module.css";

export default function Contactos() {
  return (
    <div className={s.contactos}>
      <div className={s.principal} data-revelar="">
        <a href={igreja.whatsapp} className={s.primario} target="_blank" rel="noreferrer">
          <IconeWhatsapp />
          Falar pelo WhatsApp
        </a>
        <ul className={s.lista}>
          <li>
            <IconeWhatsapp />
            <a href={igreja.whatsapp} target="_blank" rel="noreferrer">
              {igreja.telefone}
            </a>
          </li>
          <li>
            <IconeEmail />
            <a href={`mailto:${igreja.email}`}>{igreja.email}</a>
          </li>
          <li>
            <IconeLocal />
            <span>
              {igreja.morada}
              <br />
              {igreja.cidade}
            </span>
          </li>
        </ul>
      </div>

      <section className={s.cultos} data-revelar="" style={{ "--atraso": "120ms" } as React.CSSProperties}>
        <h2 className={`display ${s.subtitulo}`}>Cultos</h2>
        <ul>
          {igreja.cultos.map((c) => (
            <li key={c.dia}>
              <span className={s.dia}>{c.dia}</span>
              <span className={s.hora}>{c.hora}</span>
              <span className={s.nome}>{c.nome}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
