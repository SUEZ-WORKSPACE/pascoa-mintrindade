"use client";

import { useEffect, useState } from "react";
import { formatarData, proximaPascoa } from "@/lib/pascoa";
import s from "./Contagem.module.css";

// Calculada no browser, para usar a data do visitante e evitar diferenças de hidratação.
export default function Contagem() {
  const [info, setInfo] = useState<{ data: string; dias: number } | null>(null);

  useEffect(() => {
    const hoje = new Date();
    const p = proximaPascoa(hoje);
    const inicio = new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate());
    const dias = Math.round((p.getTime() - inicio.getTime()) / 86_400_000);
    setInfo({ data: formatarData(p), dias });
  }, []);

  return (
    <div className={s.contagem} data-pronto={info ? "" : undefined}>
      <span className={s.numero}>{info ? (info.dias === 0 ? "Hoje" : info.dias) : "—"}</span>
      <span className={s.texto}>
        {info?.dias === 0 ? "é Domingo de Páscoa" : info?.dias === 1 ? "dia para o Domingo de Páscoa" : "dias para o Domingo de Páscoa"}
        <small>{info?.data ?? " "}</small>
      </span>
    </div>
  );
}
