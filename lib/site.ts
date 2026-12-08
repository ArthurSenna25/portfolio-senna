// URL pública. Em produção vem de NEXT_PUBLIC_SITE_URL (ver CHECKLIST-DEPLOY.md).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

export const SITE = {
  name: "Senna",
  fullName: "Arthur de Senna Nardi Cortina",
  title: "Senna — Desenvolvedor Full Stack",
  description:
    "Arthur de Senna: estudante de Engenharia de Software na PUC Campinas e finalista do Hack Brasil 2026. Desenvolvo produtos com IA, agentes e automação, do protótipo ao ar.",
  ogTitle: "Senna — Software que resolve problema de verdade",
  ogDescription:
    "Estudante de Engenharia de Software na PUC Campinas. Finalista Hack Brasil 2026. Disponível para estágio e projetos.",
} as const;
