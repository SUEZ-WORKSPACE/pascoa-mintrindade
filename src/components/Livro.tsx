"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { igreja, interpretes, ritmos, textosPrograma } from "@/lib/conteudo";
import { IconeSeta, IconeSetaEsq, TresCruzes } from "./Icones";
import s from "./Livro.module.css";

function Marca({ claro = false }: { claro?: boolean }) {
  return (
    <span className={`${s.marca} ${claro ? s.marcaClara : ""}`}>
      Ministério<b>Trindade</b>
    </span>
  );
}

function Folio({ n }: { n: number }) {
  return <span className={s.folio}>{n}</span>;
}

const eduardo = interpretes.find((i) => i.nome === "Eduardo")!;

const paginas: React.ReactNode[] = [
  // 0 · capa
  <div key="capa" className={`${s.pagina} ${s.capa}`}>
    <Marca claro />
    <div className={s.capaTitulo}>
      <TresCruzes tamanho={56} className={s.capaCruzes} />
      <span className={s.capaConcerto}>Concerto de</span>
      <span className={s.capaPascoa}>Páscoa</span>
    </div>
    <div className={s.capaRodape}>
      <span className={s.capaRotulo}>Intérpretes</span>
      <span>{interpretes.map((i) => `${i.nome} ${i.apelido}`).join(" · ")}</span>
    </div>
  </div>,

  // 1 · verso de abertura
  <div key="verso" className={`${s.pagina} ${s.papel} ${s.centrada}`}>
    <TresCruzes tamanho={40} className={s.ornamento} />
    <p className={s.citacao}>
      Na verdade, na verdade vos digo que quem ouve a minha palavra e crê naquele que me enviou tem a vida eterna e não
      entrará em condenação, mas passou da morte para a vida.
    </p>
    <p className={s.referencia}>João 5:24</p>
    <Folio n={1} />
  </div>,

  // 2 · Páscoa
  <div key="pascoa" className={`${s.pagina} ${s.papel}`}>
    <h3 className={s.script}>Páscoa</h3>
    <p className={s.corpo}>{textosPrograma.pascoa}</p>
    <Folio n={2} />
  </div>,

  // 3 · o projecto
  <div key="projecto" className={`${s.pagina} ${s.papel}`}>
    <h3 className={s.script}>O Projecto</h3>
    <p className={s.corpo}>{textosPrograma.projecto}</p>
    <Folio n={3} />
  </div>,

  // 4 · o padrão
  <div key="padrao" className={`${s.pagina} ${s.papel}`}>
    <h3 className={s.script}>O Padrão</h3>
    <p className={s.corpo}>{textosPrograma.padrao}</p>
    <Folio n={4} />
  </div>,

  // 5 · ritmos
  <div key="ritmos" className={`${s.pagina} ${s.papel}`}>
    <h3 className={s.script}>Os Ritmos</h3>
    <ol className={s.ritmos}>
      {ritmos.map((r, i) => (
        <li key={r}>
          <span>{String(i + 1).padStart(2, "0")}</span>
          {r}
        </li>
      ))}
    </ol>
    <p className={s.nota}>Da Música Popular Angolana e Africana, na linha gospel</p>
    <Folio n={5} />
  </div>,

  // 6 · intérpretes
  <div key="interpretes" className={`${s.pagina} ${s.papel}`}>
    <h3 className={s.script}>Intérpretes</h3>
    <ul className={s.nomes}>
      {interpretes.map((i) => (
        <li key={i.nome}>
          {i.nome} <em>{i.apelido}</em>
        </li>
      ))}
    </ul>
    <Folio n={6} />
  </div>,

  // 7 · Eduardo Pinto, texto
  <div key="eduardo" className={`${s.pagina} ${s.papel}`}>
    <h3 className={s.script}>
      {eduardo.nome}
      <small>{eduardo.apelido}</small>
    </h3>
    <div className={s.bio}>
      {eduardo.bio?.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>
    <Folio n={7} />
  </div>,

  // 8 · Eduardo Pinto, retrato
  <div key="retrato" className={`${s.pagina} ${s.foto}`}>
    {eduardo.foto && (
      <Image src={eduardo.foto} alt="Eduardo Pinto" fill sizes="(max-width: 900px) 90vw, 500px" className={s.fotoImg} />
    )}
    <Folio n={8} />
  </div>,

  // 9 · contracapa
  <div key="contracapa" className={`${s.pagina} ${s.capa} ${s.contracapa}`}>
    <span />
    <Marca claro />
    <ul className={s.contactos}>
      <li>{igreja.telefone}</li>
      <li>{igreja.utilizador}</li>
      <li>{igreja.email}</li>
      <li>{igreja.morada}</li>
    </ul>
  </div>,
];

const PAPEL_VAZIO = <div className={`${s.pagina} ${s.papel}`} />;

export default function Livro() {
  const [simples, setSimples] = useState(false);
  const [virada, setVirada] = useState(0);
  const [virando, setVirando] = useState<number | null>(null);
  const toque = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 900px)");
    const f = () => {
      setSimples(mq.matches);
      setVirada(0);
    };
    f();
    mq.addEventListener("change", f);
    return () => mq.removeEventListener("change", f);
  }, []);

  // Em página dupla cada folha tem frente e verso; no telemóvel, uma página por folha.
  const folhas: [React.ReactNode, React.ReactNode][] = simples
    ? paginas.map((p) => [p, PAPEL_VAZIO])
    : Array.from({ length: Math.ceil(paginas.length / 2) }, (_, i) => [paginas[i * 2], paginas[i * 2 + 1] ?? PAPEL_VAZIO]);
  const L = folhas.length;

  const ir = (dir: 1 | -1) => {
    const alvo = virada + dir;
    if (alvo < 0 || alvo > (simples ? L - 1 : L)) return;
    const folha = dir === 1 ? virada : virada - 1;
    setVirando(folha);
    setVirada(alvo);
    window.setTimeout(() => setVirando((v) => (v === folha ? null : v)), 1000);
  };

  const estado = virada === 0 ? "fechado" : !simples && virada === L ? "fim" : "aberto";

  return (
    <section className={s.secao} aria-label="Programa do concerto">
      <div
        className={`${s.livro} ${simples ? s.simples : ""}`}
        data-estado={estado}
        tabIndex={0}
        role="group"
        aria-roledescription="livro"
        aria-label={`Página ${virada + 1}`}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") ir(1);
          if (e.key === "ArrowLeft") ir(-1);
        }}
        onPointerDown={(e) => (toque.current = e.clientX)}
        onPointerUp={(e) => {
          if (toque.current === null) return;
          const dx = e.clientX - toque.current;
          toque.current = null;
          if (Math.abs(dx) > 40) ir(dx < 0 ? 1 : -1);
          else {
            const r = e.currentTarget.getBoundingClientRect();
            const meio = simples ? r.left + r.width * 0.3 : r.left + r.width / 2;
            ir(e.clientX > meio ? 1 : -1);
          }
        }}
      >
        <div className={s.palco}>
          {folhas.map(([frente, verso], i) => {
            const v = i < virada;
            const z = virando === i ? L + 2 : v ? i + 1 : L - i;
            return (
              <div
                key={`${simples}-${i}`}
                className={`${s.folha} ${v ? s.virada : ""}`}
                style={{ zIndex: z }}
                aria-hidden={simples ? i !== virada : !(i === virada || i === virada - 1)}
              >
                <div className={s.frente}>{frente}</div>
                <div className={s.verso}>{verso}</div>
              </div>
            );
          })}
        </div>
      </div>

      <div className={s.controles}>
        <button className={s.botao} onClick={() => ir(-1)} disabled={virada === 0} aria-label="Página anterior">
          <IconeSetaEsq />
        </button>
        <span className={s.indicador}>
          {virada === 0 ? "Capa" : estado === "fim" || (simples && virada === L - 1) ? "Contracapa" : simples ? `Página ${virada}` : `Páginas ${virada * 2 - 1} e ${virada * 2}`}
        </span>
        <button
          className={s.botao}
          onClick={() => ir(1)}
          disabled={virada >= (simples ? L - 1 : L)}
          aria-label="Página seguinte"
        >
          <IconeSeta />
        </button>
      </div>
    </section>
  );
}
