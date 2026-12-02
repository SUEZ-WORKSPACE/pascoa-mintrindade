"use client";

import { useId, useState } from "react";
import { igreja } from "@/lib/conteudo";
import { IconeWhatsapp } from "./Icones";
import s from "./Participar.module.css";

const formas = [
  { id: "assistir", texto: "Assistir ao concerto", frase: "assistir ao Concerto de Páscoa" },
  { id: "cantar", texto: "Cantar ou tocar", frase: "cantar ou tocar no Concerto de Páscoa" },
  { id: "palco", texto: "Dança, poesia ou teatro", frase: "participar com dança, poesia ou teatro no Concerto de Páscoa" },
  { id: "servir", texto: "Servir como voluntário", frase: "servir como voluntário no Concerto de Páscoa" },
  { id: "apoiar", texto: "Apoiar o projecto", frase: "apoiar o projecto Concerto de Páscoa" },
];

// Não há servidor: o formulário monta a mensagem e abre o WhatsApp da igreja com ela pronta.
export default function Participar() {
  const uid = useId();
  const [forma, setForma] = useState("");
  const [nome, setNome] = useState("");
  const [nota, setNota] = useState("");

  const escolhida = formas.find((f) => f.id === forma);

  const enviar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!escolhida) return;
    const linhas = [
      `Olá, Ministério Trindade.${nome.trim() ? ` Chamo-me ${nome.trim()}.` : ""}`,
      `Gostava de ${escolhida.frase}.`,
      nota.trim(),
    ].filter(Boolean);
    window.open(`${igreja.whatsapp}?text=${encodeURIComponent(linhas.join("\n"))}`, "_blank", "noopener");
  };

  return (
    <form className={s.form} onSubmit={enviar}>
      <fieldset className={s.grupo}>
        <legend className={s.rotulo}>Como quer participar?</legend>
        <div className={s.opcoes}>
          {formas.map((f) => (
            <label key={f.id} className={s.opcao}>
              <input
                type="radio"
                name="forma"
                value={f.id}
                checked={forma === f.id}
                onChange={() => setForma(f.id)}
              />
              <span>{f.texto}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className={s.campo}>
        <label htmlFor={`${uid}-nome`} className={s.rotulo}>
          O seu nome
        </label>
        <input
          id={`${uid}-nome`}
          name="nome"
          autoComplete="name"
          className={s.entrada}
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
      </div>

      <div className={s.campo}>
        <label htmlFor={`${uid}-nota`} className={s.rotulo}>
          Quer dizer mais alguma coisa? <span>(opcional)</span>
        </label>
        <textarea
          id={`${uid}-nota`}
          name="nota"
          rows={3}
          className={s.entrada}
          value={nota}
          onChange={(e) => setNota(e.target.value)}
        />
      </div>

      <div className={s.fim}>
        <button type="submit" className={s.enviar} disabled={!escolhida}>
          <IconeWhatsapp />
          Enviar pelo WhatsApp
        </button>
        <p className={s.ajuda}>
          {escolhida ? "Abre o WhatsApp com a mensagem pronta. Nada fica guardado neste site." : "Escolha primeiro como quer participar"}
        </p>
      </div>
    </form>
  );
}
