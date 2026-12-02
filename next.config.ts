import type { NextConfig } from "next";

// Export estático: o site vai como ficheiros para o alojamento cPanel (pascoa.mitrindade.ao).
const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true, // /historia/ -> historia/index.html, servido pelo Apache/LiteSpeed sem regras
  images: { unoptimized: true }, // sem servidor Node não há otimização de imagens
};

export default nextConfig;
