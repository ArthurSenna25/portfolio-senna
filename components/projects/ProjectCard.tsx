import type { CSSProperties } from "react";
import type { Project } from "@/lib/content";
import { CARD_STEP_M, CARD_TOP_M } from "@/lib/motion/kit";
import { ClientsCarousel } from "./ClientsCarousel";
import { CnpemVisual } from "./CnpemVisual";
import { ShotGallery } from "./ShotGallery";

const MONO_11 = "font-mono text-[11px] tracking-[.12em] uppercase";

function Media({ p }: { p: Project }) {
  if (p.media) return <ShotGallery title={p.title} shots={p.shots} frame={p.frame} media={p.media} disclaimer={p.disclaimer} />;
  if (p.shots.length) return <ClientsCarousel title={p.title} shots={p.shots} />;
  return <CnpemVisual disclaimer={p.disclaimer} />;
}

export function ProjectCard({ p, index }: { p: Project; index: number }) {
  const labelId = `proj-${p.id}`;
  const cnpem = !!p.bullets;
  const style = {
    "--card-h": "min(calc(100svh - 160px), 800px)",
    "--card-top": `calc(84px + ${index * 16}px)`,
    "--card-top-m": `calc(${CARD_TOP_M}px + ${index * CARD_STEP_M}px)`, // compacto: logo abaixo da barra (68 px) + degrau
  } as CSSProperties;
  return (
    <article
      data-card=""
      aria-labelledby={labelId}
      style={style}
      className={`relative origin-top overflow-hidden rounded-lg border border-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,.14),0_-24px_60px_rgba(0,0,0,.35)] data-stack:sticky data-stack:top-(--card-top-m) ncmp:sticky ncmp:top-(--card-top) ncmp:h-(--card-h) ${
        cnpem ? "bg-[#0B0F1C]" : "bg-[linear-gradient(160deg,#111a38_0%,#0A1020_62%)]"
      }`}
    >
      <div className="grid h-full grid-cols-[minmax(0,1fr)] gap-[clamp(24px,3vw,48px)] p-[clamp(22px,3vw,44px)] ncmp:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div className="flex min-w-0 flex-col gap-[clamp(10px,1.8svh,18px)]">
          <div className="flex items-start justify-between gap-4">
            <span
              aria-hidden
              className="bg-[linear-gradient(135deg,var(--color-blue),var(--color-cyan))] bg-clip-text font-display text-[clamp(64px,11svh,128px)] leading-[.82] font-extrabold tracking-[-.05em] text-transparent"
            >
              {p.n}
            </span>
            {cnpem ? (
              <span className="inline-flex items-center gap-2 rounded-full border border-amber/40 bg-amber/10 px-3 py-2 font-mono text-[11px] tracking-[.12em] whitespace-nowrap text-[#FFCF85] uppercase">
                <span aria-hidden className="size-1.5 rounded-full bg-amber" />
                {p.kind}
              </span>
            ) : (
              <span className="text-right font-mono text-[11px] leading-[1.6] tracking-[.14em] text-muted uppercase">
                {p.kind.split("\n").map((l, i) => (
                  <span key={i} className="block">{l}</span>
                ))}
              </span>
            )}
          </div>
          <h3 id={labelId} className="m-0 font-display text-[clamp(28px,3vw,50px)] leading-[.95] font-extrabold tracking-[-.035em] text-balance">
            {p.title}
          </h3>
          <p className="m-0 font-mono text-[12px] tracking-[.12em] text-cyan uppercase">{p.role}</p>
          <p className={`m-0 text-pretty ${cnpem ? "text-[14px] leading-[1.5] text-muted" : "text-[16px] leading-[1.55] text-soft"}`}>
            {p.highlight && <span className="text-ice">{p.highlight}</span>}
            {p.summary}
          </p>
          {(p.results ?? p.extra) && (
            <p className="m-0 text-[14px] leading-[1.5] text-muted text-pretty">{p.results ?? p.extra}</p>
          )}
          {p.bullets && (
            <ul className="m-0 grid list-none gap-1.5 p-0">
              {p.bullets.map((b) => (
                <li key={b} className="grid grid-cols-[14px_minmax(0,1fr)] gap-2 text-[14px] leading-[1.45] text-soft">
                  <span aria-hidden className="mt-[7px] size-1.5 rounded-full bg-amber" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="flex flex-wrap gap-1.5">
            {p.stack.map((t) => (
              <span key={t} className="rounded-full border border-white/12 bg-white/5 px-[11px] py-1.5 font-mono text-[12px] text-[#DDE6F8]">
                {t}
              </span>
            ))}
          </div>
          {(p.link || p.linkNote) && (
            <div className="mt-auto flex flex-wrap gap-3 pt-2">
              {p.link ? (
                <a
                  href={p.link.href}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-ice px-5 text-[15px] font-semibold whitespace-nowrap text-bg transition-colors hover:bg-amber"
                >
                  {p.link.label}
                  <span aria-hidden>↗</span>
                </a>
              ) : (
                <span className={`${MONO_11} inline-flex min-h-11 items-center rounded-full border border-white/14 px-4 text-[12px] tracking-[.1em] text-muted`}>
                  {p.linkNote}
                </span>
              )}
            </div>
          )}
        </div>
        <div className="flex min-h-0 min-w-0 flex-col justify-center gap-2.5">
          <Media p={p} />
        </div>
      </div>
      <span data-card-shade="" aria-hidden className="pointer-events-none absolute inset-0 bg-bg opacity-0" />
    </article>
  );
}
