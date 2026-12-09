"use client";

import { useEffect, useRef, useState } from "react";
import { NAV_LINKS, RESUME_HREF, nav } from "@/lib/content";

const GLASS_NAV =
  "bg-[rgba(10,16,32,.58)] backdrop-blur-[20px] backdrop-saturate-[140%] border border-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,.14),0_12px_32px_rgba(0,0,0,.28)]";

export function Nav() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Menu aberto: Esc fecha e devolve o foco ao botão; Tab fica preso no cabeçalho (barra + menu).
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const items = [...(headerRef.current?.querySelectorAll<HTMLElement>("a[href], button") ?? [])].filter((el) => el.offsetParent !== null);
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  // Passou para o layout largo com o menu aberto: fecha, para o foco não ficar num elemento oculto.
  useEffect(() => {
    const mq = matchMedia("(min-width: 760px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <header ref={headerRef} data-nav="" className="pointer-events-none fixed inset-x-0 top-[14px] z-60 flex flex-col items-center gap-2 px-3">
      <nav
        aria-label="Principal"
        className={`pointer-events-auto flex max-w-full items-center gap-0.5 rounded-full p-[5px] ${GLASS_NAV}`}
      >
        <a
          href="#topo"
          aria-label="Senna, início"
          className="flex h-11 items-center gap-2 rounded-full pr-3.5 pl-3 font-mono text-[12px] font-medium tracking-[.18em]"
        >
          <span aria-hidden className="size-[7px] rounded-full bg-cyan shadow-[0_0_12px_var(--color-cyan)]" />
          SENNA
        </a>
        <div className="hidden items-center gap-0.5 min-[760px]:flex">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="flex h-11 items-center rounded-full px-3.5 text-[14px] text-soft transition-colors hover:bg-white/8 hover:text-ice"
            >
              {l.label}
            </a>
          ))}
        </div>
        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="menu-movel"
          className="flex h-11 cursor-pointer items-center gap-2 rounded-full px-4 text-[14px] font-medium hover:bg-white/8 min-[760px]:hidden"
        >
          {nav.menu}
          <span aria-hidden className="font-mono text-cyan">
            {open ? "×" : "≡"}
          </span>
        </button>
        <a
          href={RESUME_HREF}
          download
          className="ml-1 flex h-11 items-center rounded-full bg-ice px-4 text-[14px] font-semibold text-bg transition-colors hover:bg-amber"
        >
          {nav.resume}
        </a>
      </nav>
      {open && (
        <div
          id="menu-movel"
          className="pointer-events-auto grid w-[min(100%,360px)] gap-0.5 rounded-[22px] bg-[rgba(10,16,32,.86)] p-2 backdrop-blur-[20px] backdrop-saturate-[140%] border border-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,.14),0_20px_40px_rgba(0,0,0,.4)] min-[760px]:hidden"
        >
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center rounded-sm px-4 text-[16px] hover:bg-white/8"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
