// Ícones desenhados à mão: 24×24, traço 1.5, cor herdada do texto.
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement> & { tamanho?: number };

function Base({ tamanho = 18, children, ...rest }: P & { children: React.ReactNode }) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const IconeSeta = (p: P) => (
  <Base {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Base>
);

export const IconeSetaEsq = (p: P) => (
  <Base {...p}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </Base>
);

export const IconePlay = (p: P) => (
  <Base {...p}>
    <path d="M8 5.5v13l10.5-6.5L8 5.5z" fill="currentColor" stroke="none" />
  </Base>
);

export const IconePausa = (p: P) => (
  <Base {...p}>
    <path d="M8.5 5.5v13M15.5 5.5v13" strokeWidth={2.5} />
  </Base>
);

export const IconeSeguinte = (p: P) => (
  <Base {...p}>
    <path d="M6 6l9 6-9 6V6z" fill="currentColor" stroke="none" />
    <path d="M18 6v12" strokeWidth={2} />
  </Base>
);

export const IconeLivro = (p: P) => (
  <Base {...p}>
    <path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5z" />
    <path d="M12 6.5v13" />
  </Base>
);

export const IconeWhatsapp = (p: P) => (
  <Base {...p}>
    <path d="M4.5 19.5l1.2-3.6A8 8 0 1 1 8.4 18.6L4.5 19.5z" />
    <path d="M9.2 9.1c.2 2.4 3.1 5.4 5.6 5.7l1.1-1.2-1.7-1-1 .7c-1-.4-1.9-1.3-2.3-2.3l.7-1-1-1.7-1.4.8z" />
  </Base>
);

export const IconeInstagram = (p: P) => (
  <Base {...p}>
    <rect x="4" y="4" width="16" height="16" rx="4.5" />
    <circle cx="12" cy="12" r="3.6" />
    <circle cx="16.9" cy="7.1" r=".6" fill="currentColor" />
  </Base>
);

export const IconeFacebook = (p: P) => (
  <Base {...p}>
    <path d="M13.5 20v-7h2.3l.4-2.8h-2.7V8.6c0-.8.3-1.4 1.4-1.4h1.4V4.7c-.6-.1-1.4-.2-2.2-.2-2.2 0-3.5 1.3-3.5 3.7v2h-2.3V13h2.3v7" />
  </Base>
);

export const IconeYoutube = (p: P) => (
  <Base {...p}>
    <rect x="3.5" y="6" width="17" height="12" rx="3.5" />
    <path d="M10.5 9.5v5l4.2-2.5-4.2-2.5z" fill="currentColor" stroke="none" />
  </Base>
);

export const IconeEmail = (p: P) => (
  <Base {...p}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
    <path d="M4.5 7l7.5 6 7.5-6" />
  </Base>
);

export const IconeLocal = (p: P) => (
  <Base {...p}>
    <path d="M12 20.5s6.5-5.6 6.5-10.5a6.5 6.5 0 1 0-13 0c0 4.9 6.5 10.5 6.5 10.5z" />
    <circle cx="12" cy="10" r="2.3" />
  </Base>
);

// Marca da casa: as três cruzes sobre o monte, como no "O" de Páscoa do livreto.
export function TresCruzes({ tamanho = 28, ...rest }: P) {
  return (
    <svg
      width={tamanho}
      height={tamanho}
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      {...rest}
    >
      <rect x="15" y="5" width="2" height="18" rx=".5" />
      <rect x="11.5" y="9" width="9" height="2" rx=".5" />
      <rect x="7" y="11" width="1.6" height="12" rx=".5" />
      <rect x="4.6" y="14" width="6.4" height="1.6" rx=".5" />
      <rect x="23.4" y="11" width="1.6" height="12" rx=".5" />
      <rect x="21" y="14" width="6.4" height="1.6" rx=".5" />
      <path d="M2 27c4-4 9-5.5 14-5.5S26 23 30 27z" />
    </svg>
  );
}
