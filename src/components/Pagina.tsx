import { ViewTransition } from "react";

// Cada página entra e sai com um pequeno fade; o cabeçalho e o leitor ficam parados.
export default function Pagina({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <ViewTransition enter="pagina-entra" exit="pagina-sai" default="none">
      <main className={className}>{children}</main>
    </ViewTransition>
  );
}
