"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import s from "./Cabecalho.module.css";

const links = [
  { href: "/historia", texto: "A história" },
  { href: "/programa", texto: "O programa" },
  { href: "/interpretes", texto: "Intérpretes" },
  { href: "/musicas", texto: "Músicas" },
  { href: "/contacto", texto: "Contacto" },
];

export default function Cabecalho() {
  const caminho = usePathname();
  const [scroll, setScroll] = useState(0);
  const [alturaCena, setAlturaCena] = useState(600);
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    const f = () => {
      setScroll(window.scrollY);
      setAlturaCena(window.innerHeight - 80);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    window.addEventListener("resize", f);
    return () => {
      window.removeEventListener("scroll", f);
      window.removeEventListener("resize", f);
    };
  }, []);

  useEffect(() => setAberto(false), [caminho]);

  // Na página inicial o cabeçalho fica transparente e claro por cima dos slides.
  const sobreCena = caminho === "/" && scroll < alturaCena && !aberto;

  return (
    <header
      className={`${s.cabecalho} ${sobreCena ? s.sobreCena : ""} ${scroll > 8 ? s.comLinha : ""}`}
      data-aberto={aberto || undefined}
      style={{ viewTransitionName: "cabecalho" }}
    >
      <Link href="/" className={s.marca}>
        Ministério<b>Trindade</b>
      </Link>
      <nav className={s.nav} aria-label="Principal">
        {links.map((l) => (
          <Link key={l.href} href={l.href} aria-current={caminho === l.href ? "page" : undefined}>
            {l.texto}
          </Link>
        ))}
        <Link href="/participe" className={s.participe} aria-current={caminho === "/participe" ? "page" : undefined}>
          Participe
        </Link>
      </nav>
      <button
        className={s.menu}
        aria-label={aberto ? "Fechar menu" : "Abrir menu"}
        aria-expanded={aberto}
        onClick={() => setAberto((a) => !a)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}
