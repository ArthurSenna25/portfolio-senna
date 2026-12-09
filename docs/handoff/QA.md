# QA — Portfólio Senna

O autoteste do protótipo (`qa.dc.html`, iframes em 8 tamanhos) cobria o protótipo com avatar 3D e não faz parte do repositório. A verificação do site Next.js é esta:

| Verificação | Resultado (08/12/2026) |
|---|---|
| `npx tsc --noEmit` | sem erros |
| `npm run lint` | sem avisos |
| `npm run build` | OK, 6 rotas estáticas |
| `npm audit` | 0 vulnerabilidades |

## Lighthouse (build de produção, local)

| | Desempenho | Acessibilidade | Boas práticas | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Mobile | 88 | 100 | 100 | 100 | 1,8 s | 380 ms | 0 |
| Desktop | 89 | 100 | 100 | 100 | 1,2 s | 10 ms | 0 |

Desempenho mobile fica abaixo de 90 por GSAP + avatar na thread principal (TBT). Decisão: manter (`DECISOES.md` nº 29).

## Ainda manual
iPhone Safari real (roteiro em `CHECKLIST-DEPLOY.md`), PageSpeed Insights na URL final, leitor de tela. Contraste: gelo/mudo sobre #04060C ≥ 7:1; #3A4560 sobre #EEF2FA ≈ 9:1; #0A1020 sobre âmbar ≈ 11:1.
