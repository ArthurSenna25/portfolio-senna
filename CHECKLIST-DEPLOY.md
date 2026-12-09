# Checklist de deploy

## 1. Variável de ambiente

| Variável | Obrigatória | Valor |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | **sim, em produção** | URL final com `https://`, sem barra no fim (ex.: `https://seudominio.com.br`) |

Sem ela, `lib/site.ts` cai em `http://localhost:3000` e **canonical, Open Graph, JSON-LD, sitemap e robots apontam para localhost**. Não há outras variáveis.

## 2. Vercel

1. Vercel → Add New → Project → importar o repositório do GitHub.
2. Framework Preset: **Next.js** (detectado sozinho). Build e output padrão; não mudar nada.
3. Environment Variables: só `NEXT_PUBLIC_SITE_URL`, em Production (e em Preview, se quiser OG correto nos previews).
4. Deploy.
5. Depois do primeiro deploy, confira `/sitemap.xml`, `/robots.txt` e o código-fonte da home: `<link rel="canonical">`, `og:url` e `og:image` devem trazer o domínio final. Se mostrarem localhost, a variável não estava definida no build; defina e faça Redeploy (ela é lida no build).

## 3. Domínio

1. Vercel → Project → Settings → Domains → Add.
2. No registrador: `A` do apex para `76.76.21.21` e `CNAME` de `www` para `cname.vercel-dns.com` (ou use os valores que a Vercel mostrar).
3. Escolha qual é o principal (apex ou `www`) e deixe o outro redirecionar.
4. Atualize `NEXT_PUBLIC_SITE_URL` para esse domínio principal e faça Redeploy.

## 4. Teste em iPhone Safari real

Em dispositivo físico, não só emulador:

- [ ] Loader: aparece e sobe sozinho, sem travar a hero.
- [ ] Hero: título, subtítulo e botões visíveis sem rolar; chips não cobrem o rosto.
- [ ] Avatar: aparece após o primeiro toque (ou após o load); toque no rosto troca a expressão.
- [ ] Lente (versão executiva): toque/arraste no peito revela a outra versão.
- [ ] Menu: abre, foco preso dentro, fecha no X e ao escolher um link; alvos de toque confortáveis.
- [ ] Carrossel de clientes: gira, arrasta, pausa ao tocar.
- [ ] Lightbox dos prints: abre, setas funcionam, fecha no X e ao tocar fora.
- [ ] Jornada e Projetos rolam sem salto; sem scroll horizontal em nenhuma seção.
- [ ] Botão WhatsApp abre o app com a mensagem pré-preenchida; link de e-mail abre o Mail; currículo baixa.

## 5. PageSpeed Insights na URL final

Rode em https://pagespeed.web.dev na URL de produção, mobile e desktop. Referência local (Lighthouse, build de produção, 08/12/2026):

| | Desempenho | Acessibilidade | Boas práticas | SEO | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| Mobile | 88 | 100 | 100 | 100 | 1,8 s | 380 ms | 0 |
| Desktop | 89 | 100 | 100 | 100 | 1,2 s | 10 ms | 0 |

Se o campo real divergir muito do local, o suspeito é GSAP + avatar na thread principal em celular fraco (TBT mobile); já decidido manter como está.

## 6. Pendências `//CONFIRMAR`

- [ ] **Currículo**: confirmar que `public/curriculo-arthur-de-senna.pdf` é a versão final (`RESUME_HREF` em `lib/content.ts`). O PDF é público e traz os contatos que ele contiver; revise antes de publicar.
- [ ] **Clientes**: Master Pet, Sujeito Homem e Fly Crew sem nome/foto/link até autorização por escrito de cada um. O carrossel só mostra barbearias.
- [ ] **PI-II · Time 8**: repositório é de um colega (link em `lib/content.ts`); confirmar que ele concorda com o link público e se o PI-II aparece como da PUC Campinas.
- [ ] **Links "ao vivo"** de Conta Comigo e Doctor Agenda, se existirem (hoje só "Ver código").
- [ ] **Repositórios** `conta-comigo` e `doctor-agenda`: públicos e com README.
- [ ] **Contatos públicos**: e-mail, LinkedIn e GitHub aparecem na página e no JSON-LD; WhatsApp só no link `wa.me`. Confirmar que o e-mail pode ficar público.
- [ ] **Datas da Jornada** (ETEC 2023–2025, nov/2026 Hack Brasil): conferir com o currículo.
- [ ] **Crédito do rodapé** ("Feito com Claude Design e Claude Code"): manter ou remover.
