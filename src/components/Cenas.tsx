"use client";

// As seis cenas da semana da Páscoa, pintadas em SVG.
// Cada cena preenche o contentor (slice), por isso serve de fundo e de cartão.
import { useId } from "react";
import type { CenaId } from "@/lib/conteudo";

export type CenaOuCoroa = CenaId | "coroa";

function aleatorio(s: number) {
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function Estrelas({ n, seed, alturaMax = 520 }: { n: number; seed: number; alturaMax?: number }) {
  const r = aleatorio(seed);
  return (
    <g fill="#fff">
      {Array.from({ length: n }, (_, i) => (
        <circle key={i} cx={r() * 1600} cy={r() * alturaMax} r={0.6 + r() * 1.4} opacity={0.25 + r() * 0.6} />
      ))}
    </g>
  );
}

// Folha de palmeira: nervura curva com folíolos.
function Palma({ x, y, ang, comp, lado = 1, cor }: { x: number; y: number; ang: number; comp: number; lado?: number; cor: string }) {
  const folios: string[] = [];
  const n = 26;
  const rad = (ang * Math.PI) / 180;
  for (let i = 2; i < n; i++) {
    const t = i / n;
    const curva = Math.sin(t * Math.PI * 0.9) * comp * 0.18 * lado;
    const px = x + Math.cos(rad) * comp * t - Math.sin(rad) * curva;
    const py = y + Math.sin(rad) * comp * t + Math.cos(rad) * curva;
    const tam = comp * 0.32 * Math.sin(t * Math.PI) + 10;
    for (const s of [-1, 1]) {
      const a = rad + s * 1.05 + 0.35;
      const ex = px + Math.cos(a) * tam;
      const ey = py + Math.sin(a) * tam + tam * 0.25;
      folios.push(`M${px.toFixed(1)} ${py.toFixed(1)} Q${((px + ex) / 2 + 4).toFixed(1)} ${((py + ey) / 2 - 6).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`);
    }
  }
  // arredondado: o seno do servidor e o do browser podem diferir no último dígito
  const r1 = (v: number) => v.toFixed(1);
  const fim = { x: x + Math.cos(rad) * comp, y: y + Math.sin(rad) * comp };
  const cx = (x + fim.x) / 2 - Math.sin(rad) * comp * 0.2 * lado;
  const cy = (y + fim.y) / 2 + Math.cos(rad) * comp * 0.2 * lado;
  return (
    <g stroke={cor} fill="none" strokeLinecap="round">
      <path d={`M${x} ${y} Q${r1(cx)} ${r1(cy)} ${r1(fim.x)} ${r1(fim.y)}`} strokeWidth={5} />
      <path d={folios.join(" ")} strokeWidth={4} />
    </g>
  );
}

function Oliveira({ x, y, escala = 1, cor, folha }: { x: number; y: number; escala?: number; cor: string; folha: string }) {
  const r = aleatorio(Math.round(x));
  const copa = Array.from({ length: 22 }, () => ({
    cx: (r() - 0.5) * 360,
    cy: -250 - r() * 150 + Math.abs(r() - 0.5) * 60,
    rx: 50 + r() * 70,
    ry: 26 + r() * 30,
  }));
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <path
        d="M-40 0 C-30 -60 -70 -110 -40 -170 C-20 -210 -60 -250 -90 -280 M-40 0 C-10 -40 10 -60 0 -120 C-8 -170 30 -210 70 -250 M0 -120 C30 -150 80 -160 120 -200 M-40 -170 C-80 -190 -120 -200 -150 -240"
        stroke={cor}
        strokeWidth={26}
        strokeLinecap="round"
        fill="none"
      />
      <path d="M-75 0 C-60 -30 -40 -40 -20 -30 C0 -40 20 -20 30 0 Z" fill={cor} />
      {copa.map((c, i) => (
        <ellipse key={i} cx={c.cx} cy={c.cy} rx={c.rx} ry={c.ry} fill={cor} />
      ))}
      {copa.slice(0, 14).map((c, i) => (
        <ellipse key={`f${i}`} cx={c.cx + 10} cy={c.cy - 8} rx={c.rx * 0.6} ry={c.ry * 0.35} fill={folha} opacity={0.5} />
      ))}
    </g>
  );
}

function Passaros({ x, y, cor }: { x: number; y: number; cor: string }) {
  const p = [
    [0, 0, 1],
    [46, -22, 0.8],
    [84, 8, 0.65],
  ];
  return (
    <g stroke={cor} strokeWidth={3} fill="none" strokeLinecap="round">
      {p.map(([dx, dy, s], i) => (
        <path key={i} d={`M${x + dx} ${y + dy} q${10 * s} ${-9 * s} ${20 * s} 0 q${10 * s} ${-9 * s} ${20 * s} 0`} />
      ))}
    </g>
  );
}

function Cruz({ x, y, h, cor }: { x: number; y: number; h: number; cor: string }) {
  const w = h * 0.075;
  return (
    <g fill={cor}>
      <rect x={x - w / 2} y={y - h} width={w} height={h} rx={2} />
      <rect x={x - h * 0.3} y={y - h * 0.78} width={h * 0.6} height={w * 0.9} rx={2} />
    </g>
  );
}

function Jerusalem({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dfe3e2" />
          <stop offset=".5" stopColor="#f4ead8" />
          <stop offset=".78" stopColor="#f3d29e" />
          <stop offset="1" stopColor="#eab877" />
        </linearGradient>
        <radialGradient id={`${id}s`} cx=".62" cy=".7" r=".35">
          <stop offset="0" stopColor="#fff6e2" stopOpacity=".95" />
          <stop offset="1" stopColor="#ffe2a8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill={`url(#${id}c)`} />
      <rect width="1600" height="900" fill={`url(#${id}s)`} />
      <circle cx="990" cy="560" r="70" fill="#fffaf0" />
      <path d="M0 640 C300 590 520 620 800 600 S1300 560 1600 610 V900 H0Z" fill="#c9a77c" opacity=".9" />
      {/* cidade sobre o monte */}
      <g fill="#9c7350">
        <path d="M380 700 C600 640 1000 630 1300 690 V900 H380Z" />
        <rect x="520" y="590" width="560" height="90" />
        {Array.from({ length: 28 }, (_, i) => (
          <rect key={i} x={520 + i * 20} y={578} width={11} height={14} />
        ))}
        <rect x="500" y="540" width="60" height="150" />
        <rect x="1060" y="530" width="64" height="160" />
        <rect x="760" y="520" width="170" height="80" />
        <path d="M770 522 C770 430 920 430 920 522Z" />
        <rect x="838" y="410" width="14" height="40" />
        <rect x="640" y="560" width="70" height="40" />
        <rect x="960" y="555" width="80" height="45" />
        <path d="M800 690 v-70 a45 45 0 0 1 90 0 v70z" fill="#4e3424" />
      </g>
      <path d="M0 760 C400 700 900 740 1600 700 V900 H0Z" fill="#86603e" />
      <Palma x={-30} y={940} ang={-58} comp={520} lado={1} cor="#4a4a2c" />
      <Palma x={-60} y={760} ang={-18} comp={430} lado={-1} cor="#4a4a2c" />
      <Palma x={1650} y={950} ang={-122} comp={560} lado={-1} cor="#4a4a2c" />
      <Palma x={1660} y={720} ang={-165} comp={420} lado={1} cor="#4a4a2c" />
    </>
  );
}

function Ceia({ id }: { id: string }) {
  return (
    <>
      <defs>
        <radialGradient id={`${id}l`} cx=".5" cy=".62" r=".6">
          <stop offset="0" stopColor="#7a4a22" />
          <stop offset=".45" stopColor="#2e1a10" />
          <stop offset="1" stopColor="#0c0806" />
        </radialGradient>
        <linearGradient id={`${id}j`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d1638" />
          <stop offset="1" stopColor="#24346e" />
        </linearGradient>
        <radialGradient id={`${id}v`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#ffd38a" stopOpacity=".7" />
          <stop offset="1" stopColor="#ffd38a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}p`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e4a45a" />
          <stop offset="1" stopColor="#8a5226" />
        </linearGradient>
        <linearGradient id={`${id}t`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a2c18" />
          <stop offset="1" stopColor="#140a06" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill={`url(#${id}l)`} />
      {/* janela em arco com a noite */}
      <path d="M680 470 V260 a120 120 0 0 1 240 0 V470Z" fill={`url(#${id}j)`} />
      <circle cx="850" cy="250" r="30" fill="#e9e4d0" opacity=".9" />
      <Estrelas n={14} seed={4} alturaMax={0} />
      <path d="M680 470 V260 a120 120 0 0 1 240 0 V470Z M800 140 V470 M680 330 H920" stroke="#1a0f0a" strokeWidth="10" fill="none" />
      {/* mesa */}
      <path d="M0 640 H1600 V900 H0Z" fill={`url(#${id}t)`} />
      <path d="M0 640 H1600" stroke="#9a6438" strokeWidth="3" opacity=".7" />
      {/* vela */}
      <circle cx="1060" cy="520" r="200" fill={`url(#${id}v)`} />
      <rect x="1046" y="540" width="28" height="104" rx="4" fill="#e9dcc0" />
      <path d="M1060 492 C1076 512 1072 532 1060 538 C1048 532 1044 512 1060 492Z" fill="#ffd27a" />
      <path d="M1060 508 C1066 518 1065 530 1060 534 C1055 530 1054 518 1060 508Z" fill="#fff4d6" />
      {/* pão */}
      <ellipse cx="620" cy="650" rx="190" ry="26" fill="#000" opacity=".35" />
      <path d="M440 648 C440 560 800 560 800 648 C700 662 540 662 440 648Z" fill={`url(#${id}p)`} />
      <path d="M520 600 q20 -18 40 -4 M600 588 q22 -16 44 -2 M684 592 q20 -14 40 2" stroke="#6b3a18" strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* cálice */}
      <ellipse cx="880" cy="648" rx="80" ry="12" fill="#000" opacity=".35" />
      <path d="M820 520 H940 C936 580 906 600 888 604 V632 C900 636 920 640 930 648 H830 C840 640 860 636 872 632 V604 C854 600 824 580 820 520Z" fill="#c69a4c" />
      <path d="M826 528 H934" stroke="#5a1a1a" strokeWidth="10" />
      <path d="M836 540 C842 570 860 588 880 594" stroke="#f3d79a" strokeWidth="4" fill="none" opacity=".6" />
    </>
  );
}

function Getsemani({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050818" />
          <stop offset=".7" stopColor="#16224c" />
          <stop offset="1" stopColor="#2a3a6a" />
        </linearGradient>
        <radialGradient id={`${id}h`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#cfd8ff" stopOpacity=".45" />
          <stop offset="1" stopColor="#cfd8ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dfe6ff" stopOpacity=".22" />
          <stop offset="1" stopColor="#dfe6ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill={`url(#${id}c)`} />
      <Estrelas n={120} seed={11} />
      <circle cx="1160" cy="250" r="260" fill={`url(#${id}h)`} />
      <circle cx="1160" cy="250" r="96" fill="#eef0f8" />
      <circle cx="1132" cy="228" r="18" fill="#d5d9e8" />
      <circle cx="1190" cy="280" r="12" fill="#d5d9e8" />
      <path d="M0 620 C260 560 520 590 760 560 S1260 540 1600 580 V900 H0Z" fill="#141c3c" />
      <path d="M0 700 C300 660 600 690 900 660 S1400 650 1600 680 V900 H0Z" fill="#0c1230" />
      {/* feixe de luz sobre a pedra da oração */}
      <path d="M700 0 L940 0 L900 720 L740 720Z" fill={`url(#${id}f)`} />
      <path d="M690 760 C700 700 760 680 820 690 C880 680 920 720 930 760 Z" fill="#2a3350" />
      <path d="M700 735 C740 712 800 706 860 714" stroke="#8f9ac4" strokeWidth="3" fill="none" opacity=".5" />
      <Oliveira x={300} y={800} escala={1.25} cor="#060918" folha="#4a5a7a" />
      <Oliveira x={1360} y={820} escala={1.05} cor="#060918" folha="#4a5a7a" />
      <path d="M0 800 C400 770 1100 790 1600 770 V900 H0Z" fill="#04060f" />
    </>
  );
}

function Calvario({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c0506" />
          <stop offset=".55" stopColor="#4a1612" />
          <stop offset=".85" stopColor="#b2502a" />
          <stop offset="1" stopColor="#e08a4a" />
        </linearGradient>
        <linearGradient id={`${id}r`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd7a0" stopOpacity=".35" />
          <stop offset="1" stopColor="#ffd7a0" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill={`url(#${id}c)`} />
      {/* nuvens pesadas */}
      <g fill="#1a0808" opacity=".85">
        <path d="M0 160 C200 120 300 180 480 150 S800 90 1000 140 S1400 110 1600 150 V0 H0Z" />
        <path d="M0 300 C220 260 360 320 560 280 S900 240 1100 290 S1450 250 1600 280 V200 C1300 230 1100 180 900 210 S500 190 300 230 S100 220 0 240Z" opacity=".6" />
      </g>
      <path d="M760 0 L860 0 L1120 760 L560 760Z" fill={`url(#${id}r)`} />
      <path d="M0 760 C300 700 560 560 800 545 C1040 560 1300 700 1600 760 V900 H0Z" fill="#170707" />
      <Cruz x={800} y={560} h={330} cor="#0a0303" />
      <Cruz x={590} y={622} h={230} cor="#0a0303" />
      <Cruz x={1010} y={622} h={230} cor="#0a0303" />
      <path d="M0 820 C500 790 1100 800 1600 820 V900 H0Z" fill="#090303" />
    </>
  );
}

function Rocha({ id, aberto }: { id: string; aberto: boolean }) {
  return (
    <>
      <path d="M760 900 C740 640 820 360 1000 290 C1180 230 1420 300 1600 270 V900Z" fill={`url(#${id}k)`} />
      <path d="M840 520 C900 480 980 470 1040 500 M1120 360 C1200 340 1300 350 1380 330 M1300 520 C1360 500 1450 510 1520 490 M900 760 C980 740 1060 750 1120 730" stroke="#000" strokeOpacity=".25" strokeWidth="5" fill="none" />
      <ellipse cx="1170" cy="640" rx="150" ry="170" fill={aberto ? `url(#${id}i)` : "#08070a"} />
    </>
  );
}

function Tumulo({ id }: { id: string }) {
  return (
    <>
      <defs>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#05070f" />
          <stop offset="1" stopColor="#1c2440" />
        </linearGradient>
        <linearGradient id={`${id}k`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a4650" />
          <stop offset="1" stopColor="#1a1820" />
        </linearGradient>
        <radialGradient id={`${id}p`} cx=".38" cy=".35" r=".7">
          <stop offset="0" stopColor="#7a7480" />
          <stop offset=".7" stopColor="#3a3640" />
          <stop offset="1" stopColor="#1a1820" />
        </radialGradient>
        <radialGradient id={`${id}t`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#ffb25a" stopOpacity=".5" />
          <stop offset="1" stopColor="#ffb25a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill={`url(#${id}c)`} />
      <Estrelas n={90} seed={21} alturaMax={400} />
      <Rocha id={id} aberto={false} />
      {/* a grande pedra, selada */}
      <circle cx="1130" cy="660" r="205" fill={`url(#${id}p)`} />
      <circle cx="1130" cy="660" r="205" fill="none" stroke="#0b0a0e" strokeWidth="6" />
      <path d="M940 600 C1040 640 1220 640 1330 590" stroke="#7a2a1a" strokeWidth="5" fill="none" />
      <circle cx="1132" cy="632" r="20" fill="#8a2e1c" />
      <circle cx="1132" cy="632" r="11" fill="#5a1a10" />
      {/* tocha dos guardas */}
      <circle cx="360" cy="560" r="180" fill={`url(#${id}t)`} />
      <rect x="352" y="570" width="12" height="200" fill="#160d08" />
      <path d="M358 520 C376 544 372 566 358 574 C344 566 340 544 358 520Z" fill="#ffbe62" />
      <path d="M470 900 L520 420 L530 420 L500 900Z" fill="#06070c" />
      <path d="M516 420 l9 -40 l9 40z" fill="#06070c" />
      <path d="M0 800 C300 770 700 790 1000 780 S1400 800 1600 790 V900 H0Z" fill="#040509" />
    </>
  );
}

function Ressurreicao({ id }: { id: string }) {
  const raios = Array.from({ length: 14 }, (_, i) => -80 + i * 12);
  return (
    <>
      <defs>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ece6dc" />
          <stop offset=".45" stopColor="#f6e4c6" />
          <stop offset=".75" stopColor="#f8d9a2" />
          <stop offset="1" stopColor="#fff0c8" />
        </linearGradient>
        <linearGradient id={`${id}k`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#dcc2a2" />
          <stop offset="1" stopColor="#9c7a58" />
        </linearGradient>
        <radialGradient id={`${id}i`} cx=".45" cy=".55" r=".6">
          <stop offset="0" stopColor="#fff2cc" />
          <stop offset=".5" stopColor="#d49a50" />
          <stop offset="1" stopColor="#3a2414" />
        </radialGradient>
        <radialGradient id={`${id}p`} cx=".38" cy=".35" r=".7">
          <stop offset="0" stopColor="#e6d2b8" />
          <stop offset=".7" stopColor="#b39270" />
          <stop offset="1" stopColor="#806246" />
        </radialGradient>
        <radialGradient id={`${id}s`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#fff6dc" stopOpacity="1" />
          <stop offset=".25" stopColor="#ffe2a0" stopOpacity=".6" />
          <stop offset="1" stopColor="#ffd080" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill={`url(#${id}c)`} />
      <g transform="translate(420 640)" fill="#fffaf0" opacity=".5">
        {raios.map((a) => (
          <path key={a} d="M0 0 L1400 -40 L1400 40Z" transform={`rotate(${a - 90})`} />
        ))}
      </g>
      <circle cx="420" cy="640" r="320" fill={`url(#${id}s)`} />
      <circle cx="420" cy="640" r="80" fill="#fff8e6" />
      <path d="M0 700 C200 640 420 650 640 690 S1000 720 1200 700 V900 H0Z" fill="#d2b08c" opacity=".9" />
      <Passaros x={560} y={250} cor="#7a6450" />
      <Rocha id={id} aberto />
      {/* pedra removida para o lado */}
      <circle cx="1440" cy="760" r="160" fill={`url(#${id}p)`} />
      <path d="M0 800 C300 760 700 780 1000 770 S1400 790 1600 780 V900 H0Z" fill="#a98660" />
      <g stroke="#7d8a4a" strokeWidth="4" strokeLinecap="round">
        {Array.from({ length: 60 }, (_, i) => {
          const x = i * 27 + 8;
          const h = 20 + ((i * 37) % 40);
          return <path key={i} d={`M${x} 810 q${(i % 3) - 1 * 6} ${-h / 2} ${(i % 2 ? 8 : -8)} ${-h}`} fill="none" />;
        })}
      </g>
      <g fill="#fff2d0">
        {[180, 260, 620, 900, 980].map((x, i) => (
          <circle key={x} cx={x} cy={790 - (i % 2) * 14} r="6" />
        ))}
      </g>
    </>
  );
}

// Fundo do slide da coroa: madrugada azul-tinta com o primeiro ouro no horizonte.
// A coroa 2D só aparece no cartão; no slide aberto a coroa é 3D.
function Coroa({ id, comCoroa = true }: { id: string; comCoroa?: boolean }) {
  const espinhos = Array.from({ length: 46 }, (_, i) => {
    const a = (i / 46) * Math.PI * 2;
    const x = 800 + Math.cos(a) * 330;
    const y = 470 + Math.sin(a) * 112;
    const dx = Math.cos(a) * 34 + ((i * 37) % 21) - 10;
    const dy = Math.sin(a) * 30 - 16 + ((i * 13) % 17) - 8;
    return `M${x.toFixed(1)} ${y.toFixed(1)} l${dx.toFixed(1)} ${dy.toFixed(1)}`;
  }).join(" ");
  return (
    <>
      <defs>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#06070f" />
          <stop offset=".6" stopColor="#141a3c" />
          <stop offset=".86" stopColor="#4a3150" />
          <stop offset="1" stopColor="#b9774a" />
        </linearGradient>
        <radialGradient id={`${id}h`} cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#ffd9a0" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffd9a0" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill={`url(#${id}c)`} />
      <Estrelas n={110} seed={77} alturaMax={560} />
      <circle cx="800" cy="460" r="420" fill={`url(#${id}h)`} />
      <path d="M0 820 C400 790 1200 800 1600 820 V900 H0Z" fill="#07080f" />
      {comCoroa && (
        <g stroke="#7a4a26" strokeLinecap="round" fill="none">
          <ellipse cx="800" cy="470" rx="330" ry="112" strokeWidth="26" />
          <ellipse cx="800" cy="466" rx="318" ry="104" strokeWidth="10" stroke="#b07a46" />
          <ellipse cx="800" cy="478" rx="342" ry="118" strokeWidth="8" stroke="#4a2a14" />
          <path d={espinhos} strokeWidth="5" stroke="#d9b07a" />
        </g>
      )}
    </>
  );
}

const mapa: Record<CenaOuCoroa, (p: { id: string; comCoroa?: boolean }) => React.ReactElement> = {
  coroa: Coroa,
  jerusalem: Jerusalem,
  ceia: Ceia,
  getsemani: Getsemani,
  calvario: Calvario,
  tumulo: Tumulo,
  ressurreicao: Ressurreicao,
};

export default function CenaSVG({
  cena,
  className,
  comCoroa = true,
}: {
  cena: CenaOuCoroa;
  className?: string;
  comCoroa?: boolean;
}) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const Comp = mapa[cena];
  return (
    <svg className={className} viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <Comp id={id} comCoroa={comCoroa} />
    </svg>
  );
}
