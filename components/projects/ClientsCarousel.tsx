"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { projectsUi, type Project } from "@/lib/content";
import { Lightbox } from "./Lightbox";

const AUTOPLAY_MS = 5000;

const ARROW =
  "absolute top-1/2 z-2 size-11 -translate-y-1/2 cursor-pointer rounded-full border border-white/18 bg-bg/62 text-[18px] text-ice backdrop-blur-[10px] hover:bg-bg/85";

/** Carrossel: gira sozinho; pausa no hover, no foco e com o lightbox aberto; parado com prefers-reduced-motion. */
export function ClientsCarousel({ title, shots }: Pick<Project, "title" | "shots">) {
  const [cur, setCur] = useState(0);
  const [open, setOpen] = useState(false);
  const [held, setHeld] = useState(false);
  const [reduced, setReduced] = useState(true); // seguro por padrão: só gira depois de checar a preferência
  const n = shots.length;
  const go = (i: number) => setCur(((i % n) + n) % n);
  const now = shots[cur];
  const auto = !reduced && !held && !open && n > 1;

  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setCur((c) => (c + 1) % n), AUTOPLAY_MS);
    return () => clearInterval(t);
  }, [auto, n, cur]);

  const hold = {
    onPointerEnter: () => setHeld(true),
    onPointerLeave: () => setHeld(false),
    onFocus: () => setHeld(true),
    onBlur: () => setHeld(false),
  };

  if (!now) return null;

  return (
    <>
      <div
        {...hold}
        className="relative aspect-video w-full overflow-hidden rounded-[16px] border border-white/14 bg-surface shadow-[0_30px_70px_rgba(0,0,0,.45)] ncmp:max-h-[calc(var(--card-h)_-_210px)]">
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
            <Image src={s.src} alt={s.alt} fill sizes="(min-width:1000px) 45vw, 100vw" className="object-cover" />
          </button>
        ))}
        <button type="button" onClick={() => go(cur - 1)} aria-label={projectsUi.carousel.prev} className={`${ARROW} left-2.5`}>←</button>
        <button type="button" onClick={() => go(cur + 1)} aria-label={projectsUi.carousel.next} className={`${ARROW} right-2.5`}>→</button>
      </div>
      <div {...hold} className="flex flex-wrap items-center justify-between gap-3">
        <p aria-live={auto ? "off" : "polite"} className="m-0 font-mono text-[11px] tracking-[.12em] text-soft uppercase">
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
              className="grid h-11 w-11 cursor-pointer place-items-center border-0 bg-transparent p-0"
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
