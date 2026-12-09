# MOTION — Portfólio Senna

**Regras:** scroll nativo, sem scroll-jacking · GSAP + ScrollTrigger · anima só `transform`, `opacity`, `clip-path` (e uniforms do shader) · cursor nativo · sticky CSS em vez de pin · sticky só em `(min-width:900px) and (min-height:720px)` e fora do compacto; palco sticky = `100svh` · conteúdo visível por padrão; estado oculto só para elemento abaixo da dobra; checagem por `getBoundingClientRect` no mount, no 1º gesto e no scroll; failsafe 1,5 s · easing `power3.out` entradas, `power3.inOut` transições, elástico só no avatar.
**Reduced-motion:** sem loader, sem loops (marquee parado, pulso/brilho/ponto de status parados), sem parallax, sem scrub (palavras e cards estáticos), contadores mostram o valor final, Jornada troca o ano sem tween, avatar fixo em `center` e troca instantânea para `wink/laugh` no clique, fundo CSS.
**Sem WebGL / saveData:** `#gl` oculto (gradiente radial CSS), avatar vira o SVG do markup (Plano B) com a mesma máquina de estados.

| # | Cena | Gatilho | Sticky | Desktop | Compacto |
|---|---|---|---|---|---|
| 0 | Loader | load | não | "Oi." sobe com máscara + contador 000→100 (1,0 s), sai por clip-path (.42 s); letras de SENNA sobem (stagger .06, .9 s) e avatar entra (scale .92→1, y 40→0, elástico .9 s); 600 ms depois, wink de apresentação | igual, contador 0,8 s |
| 1 | Hero | mouse; scroll | não | Avatar 3D: olhos seguem o cursor (±22°), cabeça ±14°/±8°, pescoço metade; centro do rosto ≥500 ms → curious, +1,6 s → smirk; clique alterna wink/laugh (900 ms) + bounce 1→1.04→1 + halo dá meia-volta; ocioso >4 s olha em volta, pisca a cada 3–6 s. Parallax: letras ×.3, chips ×1–1,8, wrapper rotateX/Y ±4/6° + ±10 px, brilho oposto. Scroll: avatar y −8vh + scale 1.06, título desce 10vh (scrub) | sem parallax; olhar segue o dedo (`touch-action: pan-y`) |
| 2 | Marquee | scroll velocity | não | loop `xPercent −50` (32 s), timeScale até 5× com a velocidade | igual |
| 3 | Sobre | scrub | não | palavras .15→1 (stagger, scrub .4); foto revela por clip-path inset (1,1 s) e faz parallax ±14 px | igual, empilhado |
| 4 | Números | entra (1×) | não | contadores 0→valor (1,4 s); valor final no markup | igual |
| 5 | Serviços | scroll; hover | não | seção abre de cápsula (inset 14% round 999) para tela cheia (scrub); hover/foco: fundo da linha scaleY 0→1, seta gira −45° | cápsula inset 5%; linhas abertas |
| 6 | Projetos | scrub | sim (CSS) | 5 cards sticky (`top 84px + 16px·i`, altura `min(100svh − 160px, 800px)`); o anterior vai a scale .94 e escurece (sombra .6) quando o próximo chega; visual inclina ±4° no hover | cards normais empilhados, sem inclinação |
| 7 | Jornada | scrub | sim (CSS, ≥900×720) | palco 100svh, seção `100svh + 7×36svh`; linha desenha (scaleY = progresso), nós acendem até o marco atual, ano gigante troca com slide (.16 s/.3 s) | marcos empilhados acendem ao entrar; linha por scrub |
| 8 | Arsenal | hover | não | chips com magnetismo (×.3, .4 s) | sem |
| 9 | Contato | entra | não | 3 linhas do título sobem com máscara (.9 s, stagger .12); botão WhatsApp magnético (raio 170 px, ×.28), anel de pulso (2,8 s) e brilho (1,1 s a cada 4,2 s); avatar volta com o mesmo comportamento e faz `happy` perto do botão | botão largura total; avatar acima do título |
| — | Nav | scroll | — | esconde descendo (>160 px), volta subindo | < 760 px: botão Menu |
| — | Fundo #gl | contínuo | — | fbm azul/ciano sobre #04060C, reage a ponteiro e scroll, ~30 fps, meia resolução | DPR ≤ 1,25 |
