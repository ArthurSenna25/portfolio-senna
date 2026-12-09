# Handoff — Portfólio Senna ("Senna — Noite Azul")

Protótipo de referência para portar ao Claude Code. Tudo roda abrindo `portfolio/Senna Portfolio.dc.html`.

## Estrutura

```
portfolio/
  Senna Portfolio.dc.html   site (página única) — markup + estilos inline + lógica de layout
  Design System.dc.html     tokens, tipografia e componentes
  qa.dc.html                autoteste (?auto roda sozinho; ?only=1366x768,390x844; ?novar)
  js/senna-avatar.js        avatar Plano C (Three.js) + Plano B (SVG) + máquina de estados   ~29 KB
  js/senna-motion.js        cenas GSAP/ScrollTrigger                                         ~16 KB
  js/senna-gl.js            fundo de luz líquida (WebGL puro)                                ~4,5 KB
  vendor/                   gsap, ScrollTrigger, SplitText (não usado), three.bundle (window.THREE + RoomEnvironment)
  assets/foto-sobre.webp    foto do Sobre (900 px, ~68 KB)
  assets/Curriculo_Arthur_de_Senna.pdf
DECISOES.md                 decisões por padrão
docs/handoff/               este pacote
```

JS próprio ≈ 50 KB (meta ≤ 90 KB). Libs: GSAP+ST ≈ 118 KB, Three ≈ 750 KB (carregado por último, depois do conteúdo).

Parâmetros de URL úteis: `?noloader` · `?reduced` (força reduced-motion) · `?nogl` (força sem WebGL → Plano B + fundo CSS).

## Stack recomendada para o port

Next.js (App Router) + TypeScript + Tailwind + GSAP/ScrollTrigger. Three.js **só** no hero e no contato, com `import()` dinâmico depois do primeiro paint (`requestIdleCallback`). Fontes via `next/font` (Bricolage Grotesque, Instrument Serif, Inter, JetBrains Mono). Conteúdo em um `content.ts` tipado (projetos, jornada, arsenal).

Componentes sugeridos: `Nav`, `Loader`, `Hero`, `Avatar` (client, recebe `variant="hero"|"contact"`), `Marquee`, `About`, `Proof`, `Services`, `ProjectStack` + `ProjectCard`, `Journey`, `Arsenal`, `Contact`, `Footer`, `GLBackground`.

## Tokens

Ver `tokens.json`. Resumo: fundo `#04060C`, superfície `#0A1020`, superfície-2 `#101936`, gelo `#EAF1FF`, mudo `#8F9BB8`, azul `#4C7DFF`, ciano `#62E6FF`, âmbar `#FFB547` (só status/hover), clara `#EEF2FA`/`#0A1020`. Raios 14/22/28/999. Vidro: `rgba(255,255,255,.05–.07)` + `blur(18–20px) saturate(140%)` + borda `rgba(255,255,255,.12)` + `inset 0 1px 0 rgba(255,255,255,.14)`.

## Regras de motion (obrigatórias)

Ver `MOTION.md`. Em uma linha: scroll nativo, só `transform/opacity/clip-path`, sticky em vez de pin, sticky só ≥ 900×720 e fora do compacto, conteúdo visível por padrão com failsafe 1,5 s, reduced-motion sem loops/parallax/scrub, 3D pausa fora da tela.

## Trocar o avatar do Plano C pelo Plano A (9 imagens)

1. Gere as 9 poses (`03_AVATAR-INTERATIVO.md`), rode `scripts/process_avatar.py` e coloque `avatar_{center,left,right,up,down,curious,wink,laugh,smirk}.webp` em `public/avatar/`.
2. Dentro do wrapper `#avatar-wrap` troque `<canvas>` por duas `<img>` empilhadas (`alt=""`, `aria-hidden`), `center` com `<link rel="preload">` e `decode()` prévio em todas.
3. Reaproveite o `Brain` de `senna-avatar.js` (pointer, zona morta 6 px, curious/smirk, clique wink/laugh, idle, piscar). Crie um renderer `ImageAvatar` com o mesmo contrato `frame(brain)`:
   - pose de olhar a partir de `brain.gx/gy`: `|gx|>.22 && |gx|≥|gy|` → left/right; `|gy|>.22` → up/down; senão center; **histerese de 80 ms** antes de trocar;
   - `brain.target` (`curious`, `smirk`, `wink`, `laugh`, `happy`→`laugh`) tem prioridade sobre o olhar;
   - troca por crossfade de 120 ms entre as duas `<img>`.
4. Em `create()`, escolha `ImageAvatar` quando as imagens existirem; mantenha o SVG como fallback. Nada mais no site muda (halo de vidro: renderizar como PNG/SVG atrás das imagens, ou manter uma cena Three só com o anel).

## Pendências //CONFIRMAR

Ver `CONFIRMAR.md`.

## QA

Ver `QA.md` (gerado pelo `qa.dc.html`). Rodar de novo depois do port, nos 8 tamanhos, a 100% de zoom, e testar em iPhone real.
