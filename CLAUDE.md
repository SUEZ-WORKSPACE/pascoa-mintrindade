# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Site for the Concerto de Páscoa of Ministério Trindade (Luanda), live at https://pascoa.mitrindade.ao. Code, comments, copy and the user conversation are in Portuguese (pt-AO); keep it that way.

@AGENTS.md — Next.js 16.5 / React 19.3: read the relevant guide in `node_modules/next/dist/docs/` before using a Next API (e.g. `next/image` uses `preload`, not `priority`).

## Commands

```bash
npm run dev            # http://localhost:3000
npm run build          # static export into out/ (output: "export")
npx tsc --noEmit -p .  # type-check (there is no lint or test suite)
npm run subir          # build + rsync out/ to the cPanel host (ssh alias `suez`, docroot ~/pascoa.mitrindade.ao)
```

Deploying is outward-facing: only run `npm run subir` when the user asks. DNS is on Cloudflare (proxied); a file requested mid-upload can stay cached as 404 for a few minutes.

## Hard constraints

- No UI kits, icon libraries or AI-generated components (no shadcn, no lucide). Icons are hand-drawn SVG in `src/components/Icones.tsx`; the only visual dependency is `three`.
- Static export only: no route handlers, server actions, rewrites, cookies or image optimisation (`images.unoptimized`). Everything must be computable at build time. `trailingSlash: true` so Apache serves `/rota/index.html`.
- The footer must keep "Site oficial da igreja: mitrindade.ao" and "Desenvolvido por Suez Inovações" (https://suez.co.ao).
- Never invent facts (concert date/venue, bios, numbers, quotes). Text of the programme in `src/lib/conteudo.ts` is transcribed from the printed booklet.

## Architecture

- **Content** lives in `src/lib/conteudo.ts` (church contacts, programme texts, rhythms, interpreters, the six days of `historia`). Pages are thin: `src/app/<rota>/page.tsx` composes `Pagina` (React `<ViewTransition>` wrapper) + `CabecaPagina` + section components.
- **Persistent shell** in `src/app/layout.tsx`: `Cabecalho`, `Rodape`, `Musica` (audio player) and `Revelador` live in the layout so the music keeps playing across navigation; `viewTransitionName` pins header and player during page transitions.
- **Music**: `lerMusicas()` (`src/lib/musicas.ts`) reads `public/musica/` with `fs` at build time; file name `Artista - Título.mp3`. Browsers block autoplay, so `Musica` starts on the first user gesture. `/musicas` talks to the player only through window events: `musica:tocar` (detail = track index), `musica:pedir-estado`, and the player's `musica:estado` ({faixa, tocar}). `nivelAudio` (`src/lib/audio.ts`) shares the analyser level with the 3D crown.
- **Home slideshow** (`Destaques.tsx`): slide 0 is the three.js crown (`Coroa3D.tsx`, paused via the `ativo` prop when hidden), then the six `historia` scenes. Autoplay is driven by the progress bar's CSS `animationend`, not a timer; cards expand with a clip-path animation + FLIP. Slides in `CLAROS` are daylight: the section gets `data-tema="claro"` and sets `html[data-slide]`, which `Cabecalho.module.css` reads via `:global(...)` to switch the header to dark ink.
- **Painted scenes** (`Cenas.tsx`): hand-built SVG per day, reused by the slideshow, chapters, cards and `Moldura`. Any trig-derived path values must be rounded (`toFixed`) or server/client markup mismatches (hydration error).
- **Reveal-on-scroll**: elements with `data-revelar` are hidden only under `html.js` (class added by an inline script in the layout), so content is visible without JS; `Revelador` flips them to `data-revelar="sim"`.
- **Styling**: CSS Modules + tokens in `src/app/globals.css` (`:root`). Every colour goes through a token (use `color-mix(...)` with tokens for alpha); no literal colours in component CSS. Display face is Bodoni Moda with `font-variation-settings: "opsz" 18` (high opsz makes the hairlines vanish); body is Instrument Sans, script Allura. CSS Module selectors must be pure (prefix attribute selectors with a class).

## Hairline figures

Interactive isometric line figures built with the global `hairline-create` / `hairline-adopt` skills:

- Source figures live in `hairline/<nome>.js` (`sepulcro` on /historia, `calvario` beside the home manifesto). After editing one, copy it to `public/hairline/<nome>.js`; the engine `public/hairline/kernel.js` is copied verbatim from the skill and must never be edited.
- `FiguraHairline.tsx` loads kernel + figure as scripts at runtime, mounts it, auto-plays the figure's `tour` while visible, maps read-out keys to Portuguese labels (`leituras` prop), and recolours it via `--hairline-*` variables tied to the site tokens.
- Check a figure from inside `hairline/` with `node ~/.claude/skills/hairline-create/look.mjs <nome>.js --answer=x,y,z --edge=x,y,z` (use `=` for negative coordinates). Generated PNGs there are git-ignored.
