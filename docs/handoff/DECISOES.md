# DECISÕES — Portfólio Senna

Decisões tomadas por padrão (o briefing não decidia, ou o ambiente exigiu). Cada uma é reversível.

## Arquitetura
1. **Formato:** o site é um Design Component único (`portfolio/Senna Portfolio.dc.html`), estilos inline, com três módulos JS próprios em `portfolio/js/` (avatar, fundo WebGL, motion). Bibliotecas do kit em `portfolio/vendor/`, carregadas por `<script src>` em sequência garantida (gsap → ScrollTrigger → motion → three → avatar). Sem CDN (só Google Fonts).
2. **SplitText não é carregado.** As palavras do Sobre e as linhas do Contato já vêm separadas no markup; economiza 8 KB e evita mexer no DOM do React. O arquivo segue em `vendor/` caso queira usar no port.
3. **"Pin" = CSS sticky.** Projetos e Jornada usam `position: sticky` + ScrollTrigger só para ler o progresso (scrub). Nenhum `pin: true` do GSAP. Sticky só quando `(min-width:900px) and (min-height:720px)` e fora do layout compacto.
4. **Layout compacto** = `(max-width: 999px), (max-aspect-ratio: 11/10)`. Cobre 820×1180, 390×844, 360×740. 1024×768 usa a composição de notebook.
5. **QA como DC:** o autoteste está em `portfolio/qa.dc.html` (o pedido dizia `qa.html`; todo arquivo de design aqui é DC). Abra com `?auto` para rodar sozinho.

## Avatar
6. **Plano C** (não existe `anexos/avatar/`). Busto 3D procedural em Three.js, material "argila" (MeshPhysical com sheen), olhos com pálpebras reais, óculos redondos finos, topete, boca paramétrica (`smile L/R`, `open`, `width`). Plano B (SVG no markup) entra sozinho sem WebGL.
7. **Suavização do olhar** por amortecimento exponencial no loop de render (equivale ao `quickTo` .18–.35 s; olhos k=16, cabeça k=5,5), não por `gsap.quickTo`: o loop já roda a 60 fps e isso evita dezenas de tweens por segundo.
8. **Halo de vidro dentro da cena do avatar** (não no `#gl`). Assim fica atrás da cabeça e na frente do título, inclina com o cursor, dá meia-volta no clique e "volta no contato" porque o avatar do contato tem o próprio halo. O `#gl` ficou só com a luz líquida.
9. **Avatar do contato** é uma segunda instância (mesmo módulo, canvas próprio). Cada instância pausa fora da viewport e com a aba oculta. Pose final: `happy` quando o cursor chega a ~170 px do botão do WhatsApp.
10. **Wink do clique** fecha o olho esquerdo dele (direita de quem olha), como na spec.

## Conteúdo e copy
11. **Hero:** "Oi, eu sou / SENNA", promessa "Eu construo software que parece vivo." (alternativa do briefing descartada).
12. **WhatsApp:** `wa.me/5514996361412` com mensagem pré-preenchida "Oi, Senna! Vi seu portfólio e quero conversar."
13. **Serviços sem acordeão no mobile:** as 4 linhas ficam abertas (são curtas; esconder atrás de toque não ajuda). No desktop o hover preenche a linha e gira a seta (só transform).
14. **Números da seção clara** em gradiente #2F5BFF → #0E9CC4 (o ciano #62E6FF sobre #EEF2FA não passa contraste).
15. **PI-II** aparece como "Projeto Integrador II · Acadêmico" (o briefing não diz a instituição do PI). Sem link, selo "Repositório em validação".
16. **Clientes:** um card só, sem nome/foto/link, selo "Autorização em validação". Mockups de todos os projetos são ilustrações em CSS, rotuladas "Ilustração".
17. **Barra "Limite MEI"** no mockup é ilustrativa, sem número.
18. **Jornada:** título "De Lins ao deploy."; datas e textos exatamente da Mensagem 3. "hoje" usa o ponto âmbar.
19. **Rodapé** inclui "Feito por mim, com Claude Design e Claude Code" (era opcional; fácil de remover).
20. **Foto do Sobre:** `foto_mesa_04_maos_juntas`, convertida para WebP 900 px, tingida de azul (multiply 32%) para integrar ao fundo.

## Atualização 2 (imagens reais)
25. Avatar trocado para o **Plano A** (fotos ultrarrealistas): fundo removido por flood-fill da cor do fundo, 720×964 WebP em `assets/avatar/`. Crossfade de 120 ms entre duas `<img>`, histerese de 80 ms no olhar, `center` em preload. O motor 3D (Plano C) continua no código como reserva, mas o Three.js não é mais carregado.
26. **Não veio `avatar_curious`**: o estado "curioso" usa a pose `smirk`. Quando você mandar a imagem, basta salvar `assets/avatar/avatar_curious.webp` e tirar o alias `curious → smirk` no código.
27. Projetos 01 e 02 usam os prints reais com a legenda "Dados fictícios de demonstração"; os prints do Doctor Agenda (agendamentos, médicos, pacientes) viram miniaturas que abrem um lightbox (setas, Esc).
28. Projeto 03: placeholder discreto até chegar a imagem sintética. Projeto 04: diagrama ER em SVG com 11 tabelas e 14 ligações; os nomes reais das tabelas não estão no kit, então aparecem como `tabela_01…11` e o selo diz "nomes em validação".
29. Nova seção "Sites para barbearias" entre Projetos e Jornada: Athus (prospecto, selo "Autorização em validação"), Barber e Sua Barbearia (demos genéricas). Descrições só com o que aparece nos prints.
30. No mobile os chips flutuantes do hero ficam ocultos (cobriam o rosto da foto).

## Motion e performance
21. Loader "Oi." + contador 000→100 em 1,0 s (0,8 s no compacto), saída por clip-path 0,42 s; failsafe em 1,5 s força loader fora e título no lugar. Reduced-motion pula o loader.
22. Fundo `#gl` em WebGL puro (sem Three), meia resolução, ~30 fps, pausa com aba oculta. Sem WebGL, saveData ou reduced-motion: fundo CSS estático (gradiente radial).
23. DPR do avatar ≤ 1,75 (≤ 1,25 no compacto); geometria com 40 segmentos no compacto, 72 no desktop.
24. Reveals que escondem conteúdo (foto do Sobre, linhas do Contato, contadores) só aplicam o estado oculto se o elemento estiver abaixo da dobra, checam a posição real no mount, no 1º gesto e no scroll, e forçam o estado final se o rAF estiver pausado.

## Fase 3 — avatar (Next.js)
31. **Runtime do avatar v7.2: a dica só some após hover real.** `public/senna-avatar.js` substituído pelo arquivo corrigido, sem edição (o comentário de cabeçalho do arquivo ainda diz "v7"). SHA-256: `56b627de88f8fb78eb19756f83fe50958a3a95edbbafbce641de48c9138470cf`. Corrige a pílula "Conheça o outro lado" que sumia sozinha após o peek automático. Os `face_full.webp` seguem idênticos ao protótipo (`avatar-eyes` 8b657c8e…, `avatar-eyes-suit` 0e299968…).

## Fase 4 — motion (Next.js)
32. **Fundo `senna-gl.js` NÃO portado; fica o gradiente CSS fixo.** O avatar já redesenha dois canvases 2D (896×1200) a cada frame; um shader fbm em tela cheia, mesmo a meia resolução e 30 fps, seria carga contínua de GPU competindo com o rosto, em troco de um efeito de fundo que o resto da página não precisa. Reabrir só se medir folga em dispositivo fraco.
33. **Sem parallax por ponteiro** (letras, chips, halo): o pedido foi não animar nada sobre o avatar além da entrada. Ficam a entrada do hero e o título descendo 10% no scroll (atrás do rosto, só `transform`). Também ficou de fora o tilt do visual dos cards (não estava na lista do bloco).
34. **Loader com failsafe de CSS**: a cortina cobre o hero no HTML e sobe sozinha em 1,5 s (animação `clip-path`) se o JS não assumir. O JS só toca o loader se chegar antes de 1,2 s; senão remove a cortina e não esconde nada. Reduced-motion: sem loader. Os estados ocultos (hero, reveals, foto, linhas do contato, contadores) só são aplicados para o que está abaixo da dobra ou atrás do loader, com checagem por `getBoundingClientRect` no mount, no 1º gesto e no scroll, e `sure()` força o estado final se o rAF estiver pausado.
35. **Jornada fixa por CSS sticky** (variante `pin`: ≥1000 px, aspecto ≥1,1 e altura ≥720 px, o que cobre ≥900×720 fora do compacto), sem pin do ScrollTrigger: sem salto de layout (CLS ≤ 0,003 medido). Marcos acendem por `opacity`, o ano troca por `transform/opacity`, a linha por `scaleY`. Abaixo disso, lista estática com marcos acendendo ao entrar.
36. **Carrossel de clientes** gira a cada 5 s, pausa no hover, no foco e com o lightbox aberto, e fica parado com prefers-reduced-motion. `aria-live` fica `off` enquanto gira, para não narrar a troca automática.
