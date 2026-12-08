import type { CSSProperties } from "react";
import { preload } from "react-dom";
import { Avatar } from "@/components/avatar/Avatar";
import { WHATSAPP_HREF, avatarLabels, hero } from "@/lib/content";
import { ChipArc } from "./ChipArc";
import { ChipGroups } from "./ChipGroups";

// Medidas do protótipo reutilizadas em várias expressões.
const VARS = {
  "--tfs": "min(calc(18vw + 40px), 40svh)",
  "--avw": "min(78svh, 46vw)",
  "--padb": "clamp(24px, 5svh, 56px)",
} as CSSProperties;

const BLOCK = "relative z-3 flex flex-col gap-3.5 self-end ncmp:max-w-[min(420px,calc(50vw-var(--avw)*.475-clamp(20px,4vw,64px)-20px))]";

export function Hero() {
  preload("/avatar-eyes/face_full.webp", { as: "image", fetchPriority: "high" });
  return (
    <>
      <section
        id="topo"
        data-hero=""
        style={VARS}
        className="relative z-1 grid min-h-svh grid-cols-[minmax(0,1fr)] content-start overflow-hidden px-[clamp(20px,5vw,40px)] pt-24 pb-10 ncmp:min-h-[max(100svh,640px)] ncmp:grid-rows-[minmax(0,1fr)] ncmp:content-stretch ncmp:px-[clamp(20px,4vw,64px)] ncmp:pt-0 ncmp:pb-(--padb)"
      >
        <div
          data-hero-title=""
          className="pointer-events-none relative z-1 col-start-1 row-start-1 justify-self-center self-start ncmp:self-end ncmp:mb-[calc(var(--avw)*.89-var(--tfs)*.25-var(--padb))]"
        >
          <p data-hero-in="" className="mb-[.1em] ml-[.08em] font-serif text-[clamp(22px,2.4vw,44px)] leading-none italic">
            {hero.greeting}
          </p>
          <h1
            aria-label="Senna"
            className="m-0 flex font-display font-extrabold leading-[.8] tracking-[-.045em] text-[length:var(--tfs)]"
          >
            {[...hero.name].map((l, i) => (
              <span key={i} aria-hidden className="block overflow-hidden px-[.01em] pb-[.05em]">
                <span data-hero-letter="" className="block">{l}</span>
              </span>
            ))}
          </h1>
        </div>

        <div className="relative z-2 col-start-1 row-start-2 mt-[calc(var(--tfs)*-.32)] mb-6 h-[min(52svh,calc(100vw-16px))] aspect-[.95] self-end justify-self-center ncmp:row-start-1 ncmp:mt-0 ncmp:mb-[calc(-1*var(--padb))] ncmp:h-(--avw)">
          <div
            data-hero-glow=""
            aria-hidden
            className="pointer-events-none absolute -inset-x-[15%] -top-[5%] bottom-[10%] bg-[radial-gradient(closest-side,rgba(76,125,255,.34),rgba(76,125,255,.08)_55%,rgba(76,125,255,0))]"
          />
          <div data-av-intro="" className="absolute inset-0 flex justify-center">
            <Avatar id="avatar-wrap" box label={avatarLabels.hero} className="h-full flex-none aspect-[896/1200]" />
          </div>
          <ChipArc />
        </div>

        <ChipGroups
          size="row"
          className="relative z-3 col-start-1 row-start-3 mb-6 flex flex-col items-center gap-2 ncmp:hidden"
        />

        <div data-qa-item="" className={`${BLOCK} col-start-1 row-start-4 ncmp:row-start-1 ncmp:justify-self-start`}>
          <p data-hero-in="" className="m-0 font-display text-[clamp(22px,1.9vw,32px)] leading-[1.08] font-bold tracking-[-.03em] text-balance">
            {hero.promiseBefore}
            <span className="font-serif font-normal tracking-[-.01em] italic">{hero.promiseAccent}</span>
            {hero.promiseAfter}
          </p>
          <p data-hero-in="" className="m-0 max-w-[420px] text-[16px] leading-[1.55] text-soft text-pretty">{hero.subtitle}</p>
          <span data-hero-in="" className="glass inline-flex flex-wrap items-center gap-x-2.5 gap-y-2 self-start rounded-[20px] py-2 pr-3.5 pl-2.5 font-mono text-[12px] tracking-[.08em] uppercase">
            <span aria-hidden className="grid size-5 place-items-center rounded-full bg-cyan/14 text-[11px] text-cyan">★</span>
            {hero.badge}
            <span aria-hidden className="text-cyan">·</span>
            <span className="inline-flex items-center gap-2">
              <span aria-hidden className="relative size-2">
                <span data-status-dot="" className="absolute inset-0 rounded-full bg-amber" />
                <span className="absolute inset-0 rounded-full bg-amber" />
              </span>
              {hero.status}
            </span>
          </span>
        </div>

        <div data-qa-item="" className={`${BLOCK} col-start-1 row-start-5 items-stretch ncmp:row-start-1 ncmp:items-end ncmp:justify-self-end`}>
          <div data-hero-in="" className="flex w-full flex-wrap gap-2.5 ncmp:justify-end">
            <a
              href="#projetos"
              className="glass inline-flex min-h-[52px] flex-[1_1_200px] items-center justify-center rounded-full px-[22px] text-[15px] font-medium transition-colors hover:bg-white/12 ncmp:flex-none"
            >
              {hero.ctaProjects}
            </a>
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-[52px] flex-[1_1_200px] items-center justify-center gap-2.5 rounded-full bg-ice px-6 text-[15px] font-semibold text-bg shadow-[0_10px_30px_rgba(76,125,255,.25)] transition hover:-translate-y-px hover:bg-amber hover:text-bg ncmp:flex-none"
            >
              {hero.ctaContact}
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </section>

      <ChipGroups
        size="strip"
        className="relative z-2 hidden flex-col items-center gap-2.5 px-[clamp(20px,4vw,64px)] pt-1 pb-7 in-data-[chip-mode=row]:ncmp:flex"
      />
    </>
  );
}
