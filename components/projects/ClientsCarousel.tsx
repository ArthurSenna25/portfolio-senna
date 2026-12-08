"use client";

import Image from "next/image";
import { useState } from "react";
import { projectsUi, type Project } from "@/lib/content";
import { Lightbox } from "./Lightbox";

const ARROW =
  "absolute top-1/2 z-2 size-11 -translate-y-1/2 cursor-pointer rounded-full border border-white/18 bg-bg/62 text-[18px] text-ice backdrop-blur-[10px] hover:bg-bg/85";

/** Carrossel simples (sem autoplay): setas, pontos e clique abre o lightbox. */
export function ClientsCarousel({ title, shots }: Pick<Project, "title" | "shots">) {
  const [cur, setCur] = useState(0);
  const [open, setOpen] = useState(false);
  const n = shots.length;
  const go = (i: number) => setCur(((i % n) + n) % n);
  const now = shots[cur];
  if (!now) return null;

  return (
    <>
      <div className="relative aspect-video w-full overflow-hidden rounded-[16px] border border-white/14 bg-surface shadow-[0_30px_70px_rgba(0,0,0,.45)] ncmp:max-h-[calc(var(--card-h)_-_210px)]">
        {shots.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`Ampliar ${s.label}`}
            aria-hidden={i !== cur}
            tabIndex={i === cur ? 0 : -1}
            className={`absolute inset-0 size-full cursor-zoom-in border-0 bg-transparent p-0 transition-opacity duration-700 ease-(--ease-out) ${
              i === cur ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image src={s.src} alt="" fill sizes="(min-width:1000px) 45vw, 100vw" className="object-cover" />
          </button>
        ))}
        <button type="button" onClick={() => go(cur - 1)} aria-label={projectsUi.carousel.prev} className={`${ARROW} left-2.5`}>←</button>
        <button type="button" onClick={() => go(cur + 1)} aria-label={projectsUi.carousel.next} className={`${ARROW} right-2.5`}>→</button>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="m-0 font-mono text-[11px] tracking-[.12em] text-soft uppercase">
          {cur + 1}/{n} · {now.label}
        </p>
        <div className="flex gap-0.5">
          {shots.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => go(i)}
              aria-label={`Mostrar ${s.label}`}
              aria-current={i === cur}
              className="grid h-11 w-7 cursor-pointer place-items-center border-0 bg-transparent p-0"
            >
              <span
                className={`block h-1.5 rounded-full transition-[width,background-color] duration-300 ${
                  i === cur ? "w-5 bg-cyan" : "w-1.5 bg-ice/30"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
      {open && <Lightbox title={title} items={shots} index={cur} onIndex={setCur} onClose={() => setOpen(false)} />}
    </>
  );
}
