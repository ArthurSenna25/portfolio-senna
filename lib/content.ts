// Todo o texto do site mora aqui. Edite à vontade; nenhum JSX precisa mudar.
// Regra: nada inventado. O que não tem origem no currículo/protótipo fica como //CONFIRMAR.

export type Link = { label: string; href: string };

export type Shot = { src: string; label: string; alt: string };

export const WHATSAPP_HREF =
  "https://wa.me/5514996361412?text=Oi%2C%20Senna!%20Vi%20seu%20portf%C3%B3lio%20e%20quero%20conversar.";

export const RESUME_HREF = "/curriculo-arthur-de-senna.pdf"; // //CONFIRMAR versão final do currículo

export const NAV_LINKS: readonly Link[] = [
  { label: "Sobre", href: "#sobre" },
  { label: "Resolvo", href: "#servicos" },
  { label: "Projetos", href: "#projetos" },
  { label: "Jornada", href: "#jornada" },
  { label: "Contato", href: "#contato" },
];

export const nav = { menu: "Menu", resume: "Currículo", skip: "Pular para o conteúdo" } as const;

export const hero = {
  greeting: "Oi, eu sou",
  name: "SENNA",
  // "resolve problema de verdade," vai em serifada itálica
  promiseBefore: "Software que ",
  promiseAccent: "resolve problema de verdade,",
  promiseAfter: " do primeiro rascunho ao deploy.",
  subtitle:
    "Estudante de Engenharia de Software na PUC Campinas. Crio soluções digitais com IA, agentes e automação.",
  badge: "Finalista Hack Brasil 2026",
  status: "Disponível para estágio e projetos",
  ctaProjects: "Ver projetos",
  ctaContact: "Falar comigo",
  softChips: ["Liderança", "Trabalho em equipe", "Comunicação", "Resolução de problemas"],
  stackChips: ["TypeScript", "Next.js", "Claude Code", "IA e agentes"],
} as const;

export const marqueeStack = [
  "Next.js",
  "TypeScript",
  "React",
  "Node",
  "PostgreSQL",
  "Supabase",
  "Python",
  "GSAP",
  "Gemini API",
] as const;

export const about = {
  eyebrow: "// 01 — Sobre · a conversa começa",
  // trechos { t, kind }: "serif" = Instrument Serif itálico, "cyan" = destaque ciano
  paragraphs: [
    [
      { t: "Desde criança eu quero ser " },
      { t: "empresário.", kind: "serif" },
      { t: " Quero criar coisas que mudem a vida das pessoas, ajudar, " },
      { t: "resolver problemas de verdade", kind: "cyan" },
      { t: " e deixar algo que dure." },
    ],
    [
      { t: "Eu sou bom em " },
      { t: "resolver as coisas.", kind: "serif" },
      {
        t: " Quando aparece um problema, eu vou atrás até resolver. Hoje faço isso com soluções digitais, e estou aprendendo e fazendo cada vez melhor.",
      },
    ],
  ],
  photo: {
    src: "/foto-sobre.webp",
    alt: "Senna sorrindo, sentado entre dois monitores, com as mãos juntas sobre a mesa",
    width: 900,
    height: 1200,
    caption: "FIG. 01 · Lins → Campinas",
  },
  cards: [
    {
      title: "Iniciativa",
      text: "Vejo o problema, monto o plano e começo. Prazo e escopo entram desde o primeiro dia.",
    },
    {
      title: "Entrega",
      text: "Ideia, design, código e deploy. Eu fecho o ciclo inteiro. Conta Comigo: finalista do Hack Brasil 2026, entregue no prazo, com o produto funcionando.",
    },
    {
      title: "IA como método",
      text: "Uso agentes e skills para ganhar velocidade e reviso tudo que sai deles.",
    },
  ],
  closing: "Meu objetivo é construir produtos e, um dia, empresas. Por enquanto, estou aprendendo fazendo.",
} as const;

// Números: todos conferidos contra o currículo (jul/2026).
export const numbers = {
  eyebrow: "// 02 — Prova",
  titleBefore: "Números, ",
  titleAccent: "não adjetivos.",
  items: [
    { value: 1000, format: "pt", suffix: "+", label: "testes automatizados no Conta Comigo" },
    { value: 8, unit: " dias", label: "do zero ao envio no Hack Brasil 2026, com o produto funcionando" },
    {
      value: 100,
      label: "no Lighthouse mobile em acessibilidade e SEO (landing do Conta Comigo)",
    },
    { value: 12, suffix: "/12", label: "casos de IA aprovados · 49/49 campos corretos" },
  ],
  source: "Fonte: currículo, projeto Conta Comigo, Hack Brasil 2026",
} as const;

export const services = {
  eyebrow: "// 03 — O que eu resolvo",
  title: "RESOLVO",
  lead: "Você traz o problema. Eu entrego uma solução digital que funciona.",
  items: [
    {
      n: "01",
      title: "Software sob medida",
      text: "Apps e sistemas que automatizam o que hoje se faz na mão.",
      tags: ["Next.js", "Node.js", "PostgreSQL", "TypeScript"],
    },
    {
      n: "02",
      title: "Soluções com IA",
      text: "Automações e assistentes que economizam tempo e dinheiro.",
      tags: ["Agentes", "Gemini API", "Zod", "Python"],
    },
    {
      n: "03",
      title: "Presença digital que vende",
      text: "Sites e landing pages que passam confiança e geram contato.",
      tags: ["Next.js", "GSAP", "SEO"],
    },
    {
      n: "04",
      title: "Do zero ao ar",
      text: "Ideia, design, código e deploy, com um responsável só.",
      tags: ["Design", "Código", "Deploy"],
    },
  ],
  cta: "Vamos conversar",
  ctaNote: "Sem tabela de preço: cada projeto começa com uma conversa",
} as const;

export type Project = {
  id: string;
  n: string;
  kind: string; // etiqueta do topo, quebra de linha com \n
  title: string;
  role: string;
  summary: string;
  highlight?: string; // primeira frase em destaque (serifada)
  extra?: string;
  results?: string;
  bullets?: readonly string[];
  stack: readonly string[];
  link?: Link;
  linkNote?: string;
  frame?: string; // legenda da "janela" do mockup
  // Moldura do mockup: proporção da imagem principal, fundo e grade de miniaturas (as demais shots).
  media?: { w: number; h: number; bg: string; thumbCols: number; thumbRatio: string };
  shots: readonly Shot[];
  disclaimer?: string;
};

export const projectsIntro = {
  eyebrow: "// 04 — Projetos · evidência > promessa",
  title: "PROJETOS",
  lead: "Projeto, stack, papel e resultado. Código aberto quando o repositório é meu.",
};

const DEMO_NOTE = "Dados fictícios de demonstração";

export const projectsUi = {
  demoNote: DEMO_NOTE,
  cnpemSlices: ["Original", "Limiar", "Região"],
  cnpemIllustrationLabel: "Ilustração sintética de três fatias: original, limiarizada e segmentada",
  carousel: { prev: "Imagem anterior", next: "Próxima imagem" },
  lightbox: { close: "Fechar", prev: "Anterior", next: "Próxima" },
} as const;

export const projects: readonly Project[] = [
  {
    id: "conta-comigo",
    n: "01",
    kind: "Finalista do Hack Brasil 2026\nTime de 4",
    title: "Conta Comigo",
    role: "Líder técnico · landing page, design e fundação do front-end, e apoio na parte de IA",
    highlight: "O contador, o financeiro e o CFO que todo pequeno negócio precisa e quase nunca tem.",
    summary:
      " Quem empreende sozinho perde tempo e dinheiro sem ninguém para organizar as contas. Você manda uma foto da nota, um áudio ou um print, e a IA organiza, explica e orienta, com base na legislação atual.",
    results:
      "Entregue em 8 dias · 1.000+ testes · Lighthouse mobile 100 em acessibilidade e SEO · 12/12 casos de IA e 49/49 campos",
    stack: ["Next.js", "TypeScript", "Supabase", "Gemini", "Vitest"],
    // Só o link do GitHub (exigência do regulamento do hackathon). Sem deploy.
    link: { label: "Ver código", href: "https://github.com/ArthurSenna25/conta-comigo" },
    frame: "conta-comigo · landing",
    media: { w: 932, h: 725, bg: "#04060C", thumbCols: 5, thumbRatio: "3 / 4" },
    disclaimer: DEMO_NOTE,
    shots: [
      {
        src: "/projetos/conta-comigo_hero.webp",
        label: "Landing",
        alt: "Landing do Conta Comigo: “Anote a venda. A gente cuida do resto.”, com o painel do app em modo demonstração",
      },
      { src: "/projetos/conta-comigo_app-painel.webp", label: "Painel", alt: "Painel do Conta Comigo em modo demonstração" },
      {
        src: "/projetos/conta-comigo_app-lancamentos.webp",
        label: "Lançamentos",
        alt: "Lista de lançamentos do Conta Comigo",
      },
      { src: "/projetos/conta-comigo_app-chat.webp", label: "Chat", alt: "Chat com IA do Conta Comigo" },
      {
        src: "/projetos/conta-comigo_app-adicionar.webp",
        label: "Adicionar lançamento",
        alt: "Tela para adicionar um lançamento no Conta Comigo",
      },
      {
        src: "/projetos/conta-comigo_app-audio.webp",
        label: "Gravação de áudio",
        alt: "Tela de gravação de áudio do Conta Comigo",
      },
    ],
  },
  {
    id: "doctor-agenda",
    n: "02",
    kind: "Projeto pessoal\nSaaS",
    title: "Doctor Agenda",
    role: "Desenvolvi do banco ao checkout",
    summary:
      "Gestão de clínicas: agendamentos por médico, cadastros, dashboard e assinatura com checkout e webhook do Stripe.",
    stack: ["Next.js", "Drizzle", "PostgreSQL", "better-auth", "Stripe"],
    link: { label: "Ver site", href: "https://doctor-agenda-sennadev.vercel.app" },
    frame: "doctor-agenda-sennadev.vercel.app",
    media: { w: 1366, h: 641, bg: "#FFFFFF", thumbCols: 3, thumbRatio: "16 / 9" },
    disclaimer: DEMO_NOTE,
    shots: [
      {
        src: "/projetos/doctor-agenda_print.webp",
        label: "Dashboard",
        alt: "Dashboard do Doctor Agenda com faturamento, agendamentos, pacientes e médicos",
      },
      { src: "/projetos/doctor-agenda_agendamentos.webp", label: "Agendamentos", alt: "Tela de agendamentos do Doctor Agenda" },
      { src: "/projetos/doctor-agenda_medicos.webp", label: "Médicos", alt: "Cadastro de médicos do Doctor Agenda" },
      { src: "/projetos/doctor-agenda_pacientes.webp", label: "Pacientes", alt: "Cadastro de pacientes do Doctor Agenda" },
    ],
  },
  {
    id: "pi-ii",
    n: "03",
    kind: "Projeto Integrador II\nAcadêmico",
    title: "PI II",
    role: "Líder do time · projeto integrador da universidade · PUC Campinas",
    summary:
      "Sistema de Acompanhamento de Demandas de Desenvolvimento (tarefas, defeitos, melhorias e documentação), feito para a disciplina Projeto Integrador II a partir de um Documento de Visão dos orientadores. Equipe de 5.",
    // Texto do backend conforme o currículo (o protótipo dizia "backend e banco em fases seguintes"; projeto finalizado).
    extra:
      "Banco Oracle em 3FN: 11 tabelas, 14 chaves estrangeiras e 13 índices. Front-end em HTML, CSS e JavaScript; API REST (Express + TypeScript) com autenticação por token, permissões por perfil, histórico de alterações e integração com Oracle.",
    stack: ["TypeScript", "Node.js", "Express", "Oracle", "HTML/CSS/JS"],
    link: { label: "GitHub", href: "https://github.com/murilocunha3103/PI-II-Time-8" },
    frame: "demandas pi-ii",
    media: { w: 800, h: 411, bg: "#F3EBE1", thumbCols: 4, thumbRatio: "16 / 9" },
    disclaimer: DEMO_NOTE,
    shots: [
      {
        src: "/projetos/pi-ii_listagem.webp",
        label: "Listagem de demandas",
        alt: "Listagem de demandas do sistema do PI II, com filtros, prioridade, status e responsável",
      },
      { src: "/projetos/pi-ii_login.webp", label: "Login", alt: "Tela de login do sistema do PI II" },
      { src: "/projetos/pi-ii_nova-demanda.webp", label: "Nova demanda", alt: "Formulário de nova demanda do PI II" },
      { src: "/projetos/pi-ii_dashboard.webp", label: "Dashboard", alt: "Dashboard do sistema do PI II" },
      {
        src: "/projetos/pi-ii_detalhe-demanda.webp",
        label: "Detalhe da demanda",
        alt: "Detalhe de uma demanda no sistema do PI II",
      },
    ],
  },
  {
    id: "cnpem",
    n: "04",
    kind: "Aprendizado · parceria CNPEM",
    title: "Análise e Segmentação de Imagens de MRI com IA e/ou Biomedisa",
    role: "2º semestre de 2026 · CNPEM Campinas × PUC Campinas",
    summary: "Orientação de mentor do CNPEM e relatórios semanais em grupo.",
    bullets: [
      "Leitura e apostilas sobre segmentação e métricas (Dice, IoU)",
      "Thresholding (Otsu) com relatório HTML automático, e K-means",
      "Crescimento de regiões com semente e tolerância por imagem, aplicado a 6 imagens (sintéticas, fantomas e MRI)",
      "Relatórios no padrão acadêmico; estudo de convoluções, U-Net e Biomedisa DL",
    ],
    stack: ["Python", "Processamento de imagens", "Relatórios técnicos"],
    disclaimer: "Ilustração sintética, não é dado real",
    shots: [], // visual é uma ilustração em CSS (três fatias: Original, Limiar, Região)
  },
  {
    id: "clientes",
    n: "05",
    kind: "Freelance\nNegócios reais",
    title: "Projetos para clientes",
    role: "Desenvolvi do levantamento ao deploy",
    // Frase definida pelo Senna: o carrossel só tem barbearias e não há autorização dos demais clientes.
    summary: "Sites e landing pages para negócios reais, como barbearias.",
    stack: ["Next.js", "Vite", "GSAP"],
    shots: [
      { src: "/projetos/barber_hero.webp", label: "Barber · página inicial", alt: "Página inicial do site Barber" },
      { src: "/projetos/barber_servicos.webp", label: "Barber · serviços", alt: "Seção de serviços do site Barber" },
      {
        src: "/projetos/sujeito_hero.webp",
        label: "Sua Barbearia · página inicial",
        alt: "Página inicial do site Sua Barbearia",
      },
      {
        src: "/projetos/sujeito_atendimento.webp",
        label: "Sua Barbearia · atendimento",
        alt: "Montagem do atendimento no site Sua Barbearia",
      },
    ],
  },
];

export const aiFlow = {
  eyebrow: "// 05 — IA no meu fluxo de trabalho",
  titleBefore: "IA no meu ",
  titleAccent: "fluxo.",
  lead: "Uso Claude e Claude Code para construir mais rápido, crio skills para automatizar o que se repete e reviso tudo que sai da IA.",
  items: [
    { n: "01", title: "Claude", text: "Assistente de IA que uso para construir mais rápido." },
    { n: "02", title: "Claude Code", text: "Desenvolvimento assistido por agente, do código ao deploy." },
    { n: "03", title: "Skills próprias", text: "Skills criadas para tarefas repetidas: copy, design, entrega." },
    { n: "04", title: "Agentes de IA", text: "Automação de tarefas com agentes, sempre com revisão minha." },
  ],
} as const;

export const journey = {
  eyebrow: "// 06 — Jornada",
  titleBefore: "De Lins ",
  titleAccent: "ao deploy.",
  items: [
    // Datas conferidas contra o currículo. Sabesp: o protótipo dizia 2023–2025; o currículo diz ago/2023 – jan/2025.
    { year: "2023", when: "ago/2023–jan/2025", text: "Jovem Aprendiz (Sabesp)." },
    // Período 2023–2025 informado pelo Senna (o currículo só diz "Concluído").
    {
      year: "2025",
      when: "2023–2025",
      text: "ETEC de Lins: Técnico em Desenvolvimento de Sistemas integrado ao Ensino Médio. Concluído.",
    },
    { year: "2025", when: "2025–2026", text: "Produtor de conteúdo digital: edição de vídeo e gestão de redes." },
    { year: "2026", when: "2026–2029", text: "Engenharia de Software na PUC Campinas." },
    { year: "2026", when: "mai/2026", text: "Freelancer: soluções digitais para clientes, do requisito ao deploy." },
    { year: "2026", when: "2026", text: "Finalista do Hack Brasil com o Conta Comigo." },
    { year: "Hoje", when: "hoje", text: "Buscando estágio em desenvolvimento, full stack, backend ou IA." },
  ],
} as const;

export const arsenal = {
  eyebrow: "// 07 — Arsenal",
  title: "ARSENAL",
  lead: "Tudo do currículo, nada de enfeite. Java está marcado como em aprendizado.",
  groups: [
    {
      title: "Linguagens",
      items: [{ t: "TypeScript" }, { t: "JavaScript" }, { t: "Python" }, { t: "SQL" }, { t: "C" }, { t: "Java", note: "em aprendizado" }],
    },
    {
      title: "Front-end",
      items: [
        { t: "Next.js" },
        { t: "React" },
        { t: "HTML5" },
        { t: "CSS3" },
        { t: "Tailwind CSS" },
        { t: "shadcn/ui" },
        { t: "GSAP" },
        { t: "PWA mobile-first" },
        { t: "Acessibilidade e SEO" },
      ],
    },
    {
      title: "Backend e APIs",
      items: [
        { t: "Node.js" },
        { t: "Express" },
        { t: "REST" },
        { t: "Better Auth" },
        { t: "Supabase Auth" },
        { t: "Zod" },
        { t: "Stripe" },
      ],
    },
    {
      title: "IA e agentes",
      items: [
        { t: "Gemini API · texto, imagem, áudio" },
        { t: "Saída validada por schema" },
        { t: "Avaliação de respostas" },
        { t: "Segmentação de imagens" },
        { t: "MONAI e U-Net", note: "estudo" },
      ],
    },
    {
      title: "Bancos",
      items: [
        { t: "PostgreSQL · Supabase, Neon" },
        { t: "Oracle" },
        { t: "Drizzle ORM" },
        { t: "Modelagem relacional (3FN)" },
        { t: "RLS" },
        { t: "Migrations" },
      ],
    },
    {
      title: "Qualidade e DevOps",
      items: [
        { t: "Vitest" },
        { t: "GitHub Actions (CI)" },
        { t: "ESLint" },
        { t: "Git e GitHub" },
        { t: "Vercel" },
        { t: "Lighthouse" },
      ],
    },
    {
      title: "Engenharia",
      items: [
        { t: "Requisitos (IEEE 830)" },
        { t: "SCRUM e XP" },
        { t: "ADRs" },
        { t: "Arquitetura em camadas" },
        { t: "Segurança e LGPD" },
      ],
    },
  ],
} as const;

export const contact = {
  eyebrow: "// 08 — Contato",
  titleLines: ["Me conta", "o problema.", "Eu vou atrás", "da solução."],
  lead: "Estágio, projeto ou uma ideia que ainda é só um rascunho: me chama.",
  whatsappCta: "Chamar no WhatsApp",
  // WhatsApp só como botão (sem imprimir o número). GitHub acadêmico fica de fora (decisão do Senna).
  links: [
    { label: "E-mail", value: "sennaarthur954@gmail.com", href: "mailto:sennaarthur954@gmail.com" },
    {
      label: "LinkedIn",
      value: "linkedin.com/in/arthurdesenna",
      href: "https://www.linkedin.com/in/arthurdesenna",
    },
    { label: "GitHub", value: "github.com/ArthurSenna25", href: "https://github.com/ArthurSenna25" },
  ],
  resumeLabel: "Baixar currículo (PDF)",
} as const;

export const footer = {
  copyright: "© 2026 Arthur de Senna Nardi Cortina · Campinas-SP",
  credit: "Feito com Claude Design e Claude Code",
  backToTop: "Voltar ao topo",
} as const;

export const avatarLabels = {
  hero: "Retrato do Senna. Passe o mouse no peito para ver a versão executiva; clique no rosto para uma expressão.",
  contact: "Retrato do Senna. Clique no rosto para uma expressão.",
} as const;
