# QA — Portfólio Senna

Gerado pelo `portfolio/qa.dc.html` (abrir com `?auto`). O teste carrega o site num iframe em cada tamanho, a 100%, rola por 15+ paradas (cada seção, cada card da pilha, Jornada a 50% e 98%, fim) e mede: overflow horizontal, texto cortado/fora da viewport, sobreposição entre irmãos de `[data-qa-group]`, texto do hero sobre o avatar, palcos sticky ≤ viewport e CLS (layout-shift buffered).

Data da última rodada: 2026-12-05.

| Teste | Resultado | Detalhe |
|---|---|---|
| 1366×768 | OK | CLS 0,000 · avatar Plano C |
| 1440×900 | OK | CLS 0,000 · avatar Plano C |
| 1920×1080 | OK | CLS 0,000 · avatar Plano C |
| 2560×1440 | OK | CLS 0,000 · avatar Plano C |
| 1024×768 | OK | CLS 0,003 · avatar Plano C |
| 820×1180 | OK | CLS 0,000 · avatar Plano C |
| 390×844 | OK | CLS 0,000 · avatar Plano C |
| 360×740 | OK após correção | falhou 1× ("Ilustração · sem imagem médica" cortado no card 3); rótulo encurtado e com quebra de linha |
| reduced-motion · 1366×768 | OK | sem loops infinitos, loader pulado, título no lugar |
| reduced-motion · 390×844 | OK | idem |
| sem WebGL · 1366×768 | OK | `#gl` oculto, avatar SVG (Plano B) visível, sem overflow |
| sem WebGL · 390×844 | OK | idem |

## Corrigido durante o QA
- Contato em 2560×1440: o avatar estourava a coluna e cobria o texto → largura limitada à coluna (`min(100%, 60svh)`).
- Hero compacto: linhas do grid esticavam e afastavam avatar do título → `align-content: start`; chips ficavam fora da viewport → posições internas no compacto.
- Reveals do contato e contadores não disparavam com rAF pausado → checagem por posição real no scroll (sem depender de rAF) + estado final forçado após a duração.
- Botões "Ver código" e rótulos quebravam no compacto → `nowrap` / largura definida.

## Não coberto por este autoteste
Lighthouse (rodar no deploy), iPhone real (Safari), leitor de tela, contraste medido por ferramenta (as combinações foram escolhidas para AA: gelo/mudo sobre #04060C ≥ 7:1; #3A4560 sobre #EEF2FA ≈ 9:1; #0A1020 sobre âmbar ≈ 11:1).
