import { readdirSync } from "node:fs";
import path from "node:path";
import type { Faixa } from "./conteudo";

const EXT = /\.(mp3|m4a|aac|ogg|oga|wav|webm|flac)$/i;

// Lê public/musica no build: basta largar ficheiros lá dentro.
// Nome "Artista - Título.mp3" vira { interprete: "Artista", titulo: "Título" }.
export function lerMusicas(): Faixa[] {
  const pasta = path.join(process.cwd(), "public", "musica");
  let ficheiros: string[] = [];
  try {
    ficheiros = readdirSync(pasta).filter((f) => EXT.test(f)).sort((a, b) => a.localeCompare(b, "pt"));
  } catch {
    return [];
  }
  return ficheiros.map((f) => {
    const nome = f.replace(EXT, "").trim();
    const [a, ...resto] = nome.split(" - ");
    const temArtista = resto.length > 0;
    return {
      titulo: temArtista ? resto.join(" - ") : nome,
      interprete: temArtista ? a : "Ministério Trindade",
      src: `/musica/${encodeURIComponent(f)}`,
    };
  });
}
