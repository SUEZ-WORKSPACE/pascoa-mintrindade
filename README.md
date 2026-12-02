# Concerto de Páscoa · Ministério Trindade

Site em Next.js (App Router) para o Concerto de Páscoa do Ministério Trindade, Luanda.
Sem bibliotecas de componentes nem de ícones: a única dependência visual é o `three` para a coroa 3D.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Páginas

`/` slides automáticos (coroa 3D + os seis dias; Domingo de Ramos e Páscoa são claros) · `/historia` · `/programa` (o livro) · `/interpretes` · `/musicas` (as faixas de `public/musica`, tocam no leitor do site) · `/participe` (formulário que abre o WhatsApp com a mensagem pronta) · `/contacto`

## Onde mudar as coisas

| O quê | Onde |
| --- | --- |
| Textos, contactos, cultos, intérpretes, cenas da história | `src/lib/conteudo.ts` |
| Músicas | basta largar os ficheiros em `public/musica/` (nome `Artista - Título.mp3`) |
| Tempo de cada slide | `TEMPO` em `src/components/Destaques.tsx` |
| Fotos dos intérpretes | `public/interpretes/` + campo `foto` em `src/lib/conteudo.ts` |
| Coroa de espinhos 3D | `src/components/Coroa3D.tsx` |
| Cenas pintadas (SVG) | `src/components/Cenas.tsx` |
| Figura do túmulo (Hairline) | `hairline/sepulcro.js`, copiada para `public/hairline/` |

Tipografia: Bodoni Moda (títulos), Instrument Sans (texto), Allura (livro).

Os browsers só deixam tocar som depois de um gesto: a música começa no primeiro clique ou toque na página.

Site desenvolvido por [Suez Inovações](https://suez.co.ao).

## Publicar

O site é exportado como ficheiros estáticos (`out/`) e enviado para o alojamento cPanel:

```bash
npm run subir   # next build + rsync para suez:pascoa.mitrindade.ao/
```
