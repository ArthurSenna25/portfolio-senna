# Portfólio Senna

Site de portfólio de Arthur de Senna ("Senna"), estudante de Engenharia de Software (PUC Campinas) e dev full stack com IA aplicada. Página única, em português, pensada para estágio e projetos freelance.

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind 4 · GSAP. Sem backend, sem banco: build 100% estático.

## Como rodar

```bash
npm install
cp .env.example .env.local   # ajuste NEXT_PUBLIC_SITE_URL (obrigatório em produção)
npm run dev                  # http://localhost:3000
```

| Comando | O que faz |
|---|---|
| `npm run dev` | servidor de desenvolvimento |
| `npm run build` | build de produção (estático) |
| `npm start` | serve o build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `node scripts/gen-og.mjs` | regenera `public/og.png` (1200×630; usa o `sharp` que vem com o Next) |

## Estrutura

```
app/            layout (metadados, JSON-LD), page, sitemap, robots, fontes, estilos globais
components/     uma pasta por seção: hero, about, numbers, services, projects, journey,
                arsenal, ai, stack, contact, footer, nav, avatar, motion (loader, reveals)
lib/content.ts  TODO o texto do site
lib/site.ts     URL pública (NEXT_PUBLIC_SITE_URL)
lib/motion/     GSAP: kit comum, hero, reveals e cenas (jornada, carrossel)
public/         imagens (WebP), avatar (senna-avatar.js + quadros de expressão), og.png, currículo
docs/handoff/   decisões e referência do protótipo (ver DECISOES.md)
```

## Como editar o conteúdo

Todo texto, link e lista (hero, sobre, números, serviços, projetos, jornada, arsenal, contato, rodapé) está em `lib/content.ts`. Os componentes só renderizam; para trocar uma frase ou adicionar um projeto, edite esse arquivo.

- Currículo: substitua `public/curriculo-arthur-de-senna.pdf` (mesmo nome) ou mude `RESUME_HREF`.
- Imagens de projeto: coloque o WebP em `public/projetos/` e referencie em `lib/content.ts` (sempre com `alt`).
- WhatsApp: `WHATSAPP_HREF`. O número só existe dentro desse link; não o imprima em tela.
- O que não tem origem no currículo fica marcado `//CONFIRMAR`.

## Avatar

O rosto é uma imagem de fotos reais com expressões (`public/avatar-eyes*`), animada em canvas 2D por `public/senna-avatar.js`. Só monta depois do `load` ou do primeiro gesto, com poster otimizado para não competir com o primeiro paint. Passar o mouse no peito mostra a versão executiva; clicar no rosto muda a expressão.

## Deploy

Veja `CHECKLIST-DEPLOY.md`.
