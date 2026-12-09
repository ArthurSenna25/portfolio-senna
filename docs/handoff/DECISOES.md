# DECISÕES — Portfólio Senna

Decisões tomadas por padrão (o briefing não decidia, ou o ambiente exigiu) e desvios do protótipo. Cada uma é reversível. O protótipo era um Design Component único com libs em `vendor/`; o site de verdade é este repositório Next.js. Onde os docs do handoff e o código divergirem, vale o código e este arquivo.

## Arquitetura e protótipo → Next.js
1. **Stack:** Next.js (App Router) estático + TypeScript + Tailwind 4 + GSAP/ScrollTrigger. Sem Three.js, sem backend. Texto todo em `lib/content.ts`; fontes por `next/font`.
2. **SplitText não é carregado.** As palavras do Sobre e as linhas do Contato já vêm separadas no markup.
3. **"Pin" = CSS sticky.** Projetos e Jornada usam `position: sticky`; o ScrollTrigger só lê o progresso (scrub). Nenhum `pin: true`.
4. **Layout compacto** = `(max-width: 999px), (max-aspect-ratio: 11/10)`. Cobre 820×1180, 390×844, 360×740.
5. **QA do protótipo (`qa.dc.html`) não veio para o repositório.** A verificação do site é lint, typecheck, build, Lighthouse e teste manual (ver `QA.md` e `CHECKLIST-DEPLOY.md`).

## Avatar (desvio principal do protótipo)
6. **O protótipo tinha busto 3D procedural (Plano C, Three.js) e fallback SVG. Nada disso existe mais.** O avatar final é o Plano A: fotos reais com expressões, desenhadas em canvas 2D por `public/senna-avatar.js` (duas roupas: `avatar-eyes` e `avatar-eyes-suit`). Passar o mouse no peito mostra a versão executiva; clicar no rosto muda a expressão; os olhos seguem o ponteiro.
7. **Runtime v7.2**: a dica "Conheça o outro lado" só some após hover real (corrige a pílula que sumia após o peek automático). O arquivo foi usado sem edição; o comentário de cabeçalho ainda diz "v7". SHA-256 (v7.2, substituído): `56b627de88f8fb78eb19756f83fe50958a3a95edbbafbce641de48c9138470cf`.
    **v7.3 (atual)**: expressão pedida antes de os quadros carregarem fica pendente (`wantExp`) e só usa expressões presentes nas duas roupas. Copiado sem edição. SHA-256: `0acdc3e65b6606a956160df23995303de3aab0ca64dd995588ae4ef903b8287b`.
    **Clique no rosto (causa real):** o contêiner do `ChipArc` (`absolute inset-0`, ≥ hw) cobria o avatar e recebia o clique (`elementFromPoint` caía fora do `#avatar-wrap`); agora é `pointer-events-none`. Além disso, se o 1º gesto era o clique no rosto, o avatar só montava 400 ms depois e o clique se perdia: o `Avatar` guarda o clique e o reproduz após o mount.
8. **Não veio `avatar_curious`**: "curioso" usa a pose `smirk`.
9. **Montagem tardia (Fase 5):** o avatar só monta depois do `load` ou do primeiro gesto, com poster WebP otimizado no lugar até lá. O mount baixa o rosto e ~40 quadros e redesenha 2 canvas por frame; não compete com o primeiro paint.
10. **Vidro sem `backdrop-filter`** nas áreas sobre o canvas do avatar: o blur sobre um canvas redesenhado a cada frame custava segundos de CPU no mobile.
11. **Chips flutuantes do hero** ficam ocultos no mobile (cobriam o rosto). Na variante hw, chips com hit area de 44 px.

## Conteúdo e copy
12. **Hero:** "Oi, eu sou / SENNA"; promessa "Software que **resolve problema de verdade,** do primeiro rascunho ao deploy." (a frase "Eu construo software que parece vivo." do protótipo foi descartada). Selo "Finalista Hack Brasil 2026" e status "Disponível para estágio e projetos".
13. **WhatsApp:** só como botão. O número existe apenas dentro do link `wa.me` (`WHATSAPP_HREF`), com mensagem pré-preenchida; nunca é impresso em tela, no JSON-LD ou na documentação.
14. **Contatos públicos:** e-mail, LinkedIn e GitHub pessoal (`ArthurSenna25`). O GitHub acadêmico fica de fora por decisão do Senna.
15. **Serviços sem acordeão no mobile:** as 4 linhas ficam abertas. No desktop, hover preenche a linha e gira a seta (só transform).
16. **Números da seção clara** em gradiente #2F5BFF → #0E9CC4 (o ciano #62E6FF sobre #EEF2FA não passa contraste).
17. **PI-II** aparece como "Projeto Integrador II · Acadêmico"; diagrama ER em SVG com 11 tabelas e 14 ligações, nomes `tabela_01…11` (nomes reais não estão no kit).
18. **Clientes:** o carrossel mostra só barbearias; Master Pet, Sujeito Homem e Fly Crew não aparecem com nome/foto/link, pois não há autorização. A frase de contexto foi definida pelo Senna.
19. **Projetos 01 e 02** usam prints reais com a legenda "Dados fictícios de demonstração"; os prints viram miniaturas que abrem lightbox (setas, Esc).
20. **Jornada:** título "De Lins ao deploy."; "hoje" usa o ponto âmbar.
21. **Rodapé** inclui "Feito com Claude Design e Claude Code" (opcional; fácil de remover).
22. **Foto do Sobre:** WebP 900 px, tingida de azul (multiply 32%). O arquivo versionado é só essa versão otimizada; originais pessoais ficam fora do repositório.

## Motion e performance (Fases 4 e 5)
23. **Loader com failsafe de CSS:** a cortina cobre o hero no HTML e sobe sozinha em 1,5 s se o JS não assumir. O JS só toca o loader se chegar antes de 1,2 s; senão remove a cortina. Reduced-motion: sem loader.
24. **Estados ocultos só para o que está abaixo da dobra** (hero, reveals, foto, linhas do contato, contadores), com checagem por `getBoundingClientRect` no mount, no 1º gesto e no scroll; `sure()` força o estado final se o rAF estiver pausado.
25. **Fundo `senna-gl.js` NÃO portado; fica o gradiente CSS fixo.** O avatar já redesenha dois canvases 2D (896×1200) a cada frame; um shader em tela cheia seria carga contínua de GPU competindo com o rosto. Reabrir só se medir folga em dispositivo fraco.
26. **Sem parallax por ponteiro** (letras, chips, halo) e sem tilt do visual dos cards. Ficam a entrada do hero e o título descendo 10% no scroll (só `transform`).
27. **Jornada fixa por CSS sticky** (variante `pin`: ≥1000 px, aspecto ≥1,1, altura ≥720 px), sem pin do ScrollTrigger: sem salto de layout (CLS ≤ 0,003). Marcos acendem por `opacity`, ano por `transform/opacity`, linha por `scaleY`. Abaixo disso, lista estática; marcos apagados com contraste AA.
28. **Carrossel de clientes** gira a cada 5 s, pausa no hover, no foco e com o lightbox aberto, e fica parado com prefers-reduced-motion. `aria-live` fica `off` enquanto gira.
29. **GSAP não foi adiado nem usou `content-visibility`** (decisão da Fase 5): mantidos os números atuais (mobile 88, TBT ~380 ms; desktop 89, TBT ~10 ms).
30. **Acessibilidade (Fase 5):** `main` envolve o hero, hit areas de 44 px, menu mobile com foco preso e Esc devolvendo o foco, `alt` nas capturas, sem `aria-label` inválido.

## Repositório e publicação
31. **Repositório público:** não versiona fotos originais, `uploads/`, `shots/`, `scratch/`, `vendor/`, `.env*`, `.claude`, `_ambiente-global` nem `AGENTS.md` (gerado pelo `next dev`; está no `.gitignore`). O currículo em `public/` é público por natureza.
32. **`NEXT_PUBLIC_SITE_URL`** é obrigatória em produção, senão canonical e OG apontam para localhost (ver `CHECKLIST-DEPLOY.md`).

## Cards de projeto no compacto (v7.3)
33. **Pilha de cards também < 1000 px:** `position: sticky` com topo 80 px (abaixo da barra de 68 px) + degrau de 12 px. Só liga (`data-stack`, marcado em `scenes.ts` a cada `refreshInit`) nos cards que cabem na viewport; card mais alto rola normalmente. O anterior encolhe a .94 e escurece (só `transform`/`opacity`, scrub) quando o próximo passa por cima, mesmo que o próximo seja alto demais para fixar. Reduced-motion: empilha sem encolher. Nenhum ancestral tem overflow ≠ visible (o `body` usa `overflow-x: clip`).

## Botões (v7.3)
34. **Grupos de botões:** mínimo de 12 px entre botões (hero `gap-3`, miniaturas das capturas `gap-3`, link do card com respiro acima), mesma altura (52 px) e mesmo raio (pílula) nos CTAs do hero, 28 px entre a insígnia e os CTAs no compacto (antes 0), hit area ≥ 44 px. Miniaturas usam `auto-fit` com largura mínima derivada da hit area (antes 4 miniaturas se sobrepunham 3 px em 390 px). Itens dentro da pílula da barra de navegação e do menu móvel ficam colados de propósito (linhas de 44–48 px dentro de um único vidro).
