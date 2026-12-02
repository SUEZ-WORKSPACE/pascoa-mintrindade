"use client";

import { useEffect } from "react";

// Observa todos os elementos com data-revelar e acende-os quando entram no ecrã.
// Um MutationObserver apanha os que chegam com cada nova página.
export default function Revelador() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).dataset.revelar = "sim";
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -10% 0px" },
    );
    const ver = () =>
      document.querySelectorAll<HTMLElement>("[data-revelar]:not([data-revelar='sim'])").forEach((el) => io.observe(el));
    ver();
    const mo = new MutationObserver(ver);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
