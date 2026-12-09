# Assets (`public/`)

| Arquivo | Uso |
|---|---|
| `avatar-eyes/` · `avatar-eyes-suit/` | quadros WebP do retrato (casual e executivo): base, `face_full`, olhar, piscadas e expressões |
| `senna-avatar.js` | runtime do avatar (v7.2, canvas 2D); ver `DECISOES.md` nº 7 |
| `projetos/` | prints dos projetos e das barbearias (WebP, todos com `alt` em `lib/content.ts`) |
| `foto-sobre.webp` | foto do Sobre (900 px, tingida de azul), `loading=lazy` |
| `og.png` | imagem Open Graph 1200×630, gerada por `scripts/gen-og.mjs` |
| `curriculo-arthur-de-senna.pdf` | currículo (nav e contato); versão final a confirmar |

Fontes: Bricolage Grotesque 600/700/800, Instrument Serif itálico, Inter 400/500/600, JetBrains Mono 400/500, carregadas por `next/font`. Bibliotecas: só GSAP + ScrollTrigger (npm). Fotos originais, uploads e capturas do processo não são versionados.
