import type { Metadata, Viewport } from "next";
import { Allura, Bodoni_Moda, Instrument_Sans } from "next/font/google";
import Cabecalho from "@/components/Cabecalho";
import Rodape from "@/components/Rodape";
import Musica from "@/components/Musica";
import Revelador from "@/components/Revelador";
import { lerMusicas } from "@/lib/musicas";
import "./globals.css";

// Títulos: Bodoni Moda, serifa de alto contraste com tamanho óptico (cartaz, programa de concerto)
const display = Bodoni_Moda({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--f-display",
  display: "swap",
});

const ui = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--f-ui",
  display: "swap",
});

const script = Allura({
  subsets: ["latin"],
  weight: "400",
  variable: "--f-script",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Concerto de Páscoa · Ministério Trindade",
    template: "%s · Concerto de Páscoa",
  },
  description:
    "A morte e a ressurreição de Jesus Cristo contadas em música, dança, poesia e teatro, nos ritmos de Angola. Concerto de Páscoa do Ministério Trindade, Luanda.",
  openGraph: {
    title: "Concerto de Páscoa · Ministério Trindade",
    description: "A Páscoa contada em música, nos ritmos de Angola",
    locale: "pt_AO",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f3ec",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const faixas = lerMusicas();
  return (
    <html lang="pt-AO" className={`${display.variable} ${ui.variable} ${script.variable}`} suppressHydrationWarning>
      <head>
        {/* marca o html com .js antes de pintar: as animações de entrada só escondem conteúdo se houver scripts */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <Cabecalho />
        {children}
        <Rodape />
        <Musica faixas={faixas} />
        <Revelador />
      </body>
    </html>
  );
}
