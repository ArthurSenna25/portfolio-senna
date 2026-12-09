# Handoff — Portfólio Senna ("Senna — Noite Azul")

Referência de produto, motion e tokens que saiu do protótipo (Claude Design) e foi portada para este repositório Next.js. **A estrutura, o como rodar e o como editar estão no `README.md` da raiz.** Onde estes docs divergirem do código, vale o código e o `DECISOES.md`.

| Arquivo | Conteúdo |
|---|---|
| `DECISOES.md` | decisões e desvios do protótipo (avatar, copy, motion, performance, repositório) |
| `PRODUCT.md` | quem, objetivo, escopo, o que nunca usar |
| `MOTION.md` | regras e tabela de cenas |
| `tokens.json` | cores, tipografia, raios, vidro |
| `ASSETS.md` | arquivos de `public/` e fontes |
| `QA.md` | verificação e números do Lighthouse |
| `CONFIRMAR.md` | pendências `//CONFIRMAR` |

## Tokens (resumo)

Fundo `#04060C`, superfície `#0A1020`, superfície-2 `#101936`, gelo `#EAF1FF`, mudo `#8F9BB8`, azul `#4C7DFF`, ciano `#62E6FF`, âmbar `#FFB547` (só status/hover), clara `#EEF2FA`/`#0A1020`. Raios 14/22/28/999. Fontes: Bricolage Grotesque, Instrument Serif, Inter, JetBrains Mono (via `next/font`).

## Regras de motion (obrigatórias)

Scroll nativo; só `transform/opacity/clip-path`; sticky em vez de pin; sticky só em telas amplas fora do layout compacto; conteúdo visível por padrão com failsafe de 1,5 s; reduced-motion sem loops, parallax ou scrub. Detalhes em `MOTION.md`.
