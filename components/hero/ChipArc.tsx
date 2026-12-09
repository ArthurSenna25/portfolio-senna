"use client";

import { useEffect, useRef } from "react";
import { hero } from "@/lib/content";
import { Chip } from "./Chip";

// Durações/atrasos do flutuar (do protótipo); L = soft à esquerda, R = stack à direita.
const FLOAT_L = [{ dur: 5.6, delay: -1.2 }, { dur: 6.4, delay: -3.1 }, { dur: 5.1, delay: -2 }, { dur: 7, delay: -4.4 }];
const FLOAT_R = [{ dur: 6, delay: -0.6 }, { dur: 5.4, delay: -2.6 }, { dur: 6.8, delay: -3.7 }, { dur: 5.8, delay: -1.8 }];
const OUT = [34, 22, 10, 0];
const CHIP_H = 32;

/**
 * Chips espelhados 4+4 ao redor do avatar. Posição calculada como no protótipo (fitChips):
 * banda entre a base do título e o topo dos blocos de texto; se não couber, cai para a faixa em linha
 * (html[data-chip-mode="row"]).
 */
export function ChipArc() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const html = document.documentElement;
    const setMode = (m: "arc" | "row") => html.setAttribute("data-chip-mode", m);

    const fit = () => {
      const chips = [...root.querySelectorAll<HTMLElement>("[data-chip-lat]")];
      const hero$ = root.closest("[data-hero]");
      const wrap = hero$?.querySelector<HTMLElement>("[data-avatar-box]");
      const h1 = hero$?.querySelector<HTMLElement>("[data-hero-title] h1");
      const blocks = hero$?.querySelectorAll<HTMLElement>("[data-qa-item]");
      const [b0, b1] = blocks ? [...blocks] : [];
      if (innerWidth < 1100 || !wrap || !h1 || !b0 || !b1) return setMode("row");
      const cr = root.getBoundingClientRect();
      const wr = wrap.getBoundingClientRect();
      const hr = h1.getBoundingClientRect();
      const a = b0.getBoundingClientRect();
      const b = b1.getBoundingClientRect();
      const top = hr.bottom + 4;
      const bot = Math.min(a.top, b.top) - 8;
      const band = bot - top;
      if (band < CHIP_H * 4 + 24) return setMode("row");
      const gap = Math.min(16, (band - CHIP_H * 4) / 3);
      const y0 = top + (band - (CHIP_H * 4 + gap * 3)) / 2;
      let ok = true;
      for (const el of chips) {
        const i = Number(el.dataset.i);
        const w = el.offsetWidth;
        const x = el.dataset.side === "L" ? wr.left - 12 - (OUT[i] ?? 0) - w : wr.right + 12 + (OUT[i] ?? 0);
        if (x < 14 || x + w > innerWidth - 14) ok = false;
        el.style.left = `${x - cr.left}px`;
        el.style.top = `${y0 + i * (CHIP_H + gap) - cr.top}px`;
      }
      setMode(ok ? "arc" : "row");
    };

    let t: ReturnType<typeof setTimeout>;
    const later = () => {
      clearTimeout(t);
      t = setTimeout(fit, 160);
    };
    fit();
    document.fonts?.ready.then(later);
    addEventListener("resize", later);
    return () => {
      clearTimeout(t);
      removeEventListener("resize", later);
      html.removeAttribute("data-chip-mode");
    };
  }, []);

  const cls =
    "pointer-events-none absolute top-0 left-0 z-3 invisible in-data-[chip-mode=arc]:hw:visible";
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 hidden hw:block">
      {(["L", "R"] as const).flatMap((side) =>
        (side === "L" ? hero.softChips : hero.stackChips).map((label, i) => (
          <span key={side + label} data-chip-lat="" data-side={side} data-i={i} className={cls}>
            <Chip
              kind={side === "L" ? "soft" : "stack"}
              size="arc"
              float={(side === "L" ? FLOAT_L : FLOAT_R)[i]}
            >
              {label}
            </Chip>
          </span>
        )),
      )}
    </div>
  );
}
