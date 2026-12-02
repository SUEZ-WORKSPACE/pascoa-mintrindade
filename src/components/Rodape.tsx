import Link from "next/link";
import { igreja } from "@/lib/conteudo";
import { IconeFacebook, IconeInstagram, IconeYoutube, TresCruzes } from "./Icones";
import s from "./Rodape.module.css";

export default function Rodape() {
  return (
    <footer className={s.rodape}>
      <div className={s.topo}>
        <div className={s.marca}>
          <TresCruzes tamanho={28} className={s.cruzes} />
          <span className={s.nome}>
            Ministério<b>Trindade</b>
          </span>
          <small>{igreja.denominacao}</small>
        </div>
        <nav className={s.links} aria-label="Rodapé">
          <Link href="/historia">A história</Link>
          <Link href="/programa">O programa</Link>
          <Link href="/interpretes">Intérpretes</Link>
          <Link href="/musicas">Músicas</Link>
          <Link href="/participe">Participe</Link>
          <Link href="/contacto">Contacto</Link>
        </nav>
      </div>
      <div className={s.base}>
        <span>
          {igreja.morada}, {igreja.cidade} · {igreja.telefone}
        </span>
        <div className={s.redes}>
          <a href={igreja.redes.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
            <IconeInstagram />
          </a>
          <a href={igreja.redes.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
            <IconeFacebook />
          </a>
          <a href={igreja.redes.youtube} target="_blank" rel="noreferrer" aria-label="YouTube">
            <IconeYoutube />
          </a>
        </div>
      </div>
      <div className={s.creditos}>
        <span>
          Site oficial da igreja:{" "}
          <a href={igreja.site} target="_blank" rel="noreferrer">
            mitrindade.ao
          </a>
        </span>
        <span>
          Desenvolvido por{" "}
          <a href="https://suez.co.ao" target="_blank" rel="noreferrer">
            Suez Inovações
          </a>
        </span>
      </div>
    </footer>
  );
}
