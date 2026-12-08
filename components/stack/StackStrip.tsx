import { marqueeStack } from "@/lib/content";

// Fase 3 adiciona o deslizar (GSAP). Por ora, faixa estática.
export function StackStrip() {
  return (
    <div
      aria-label={`Stack: ${marqueeStack.join(", ")}`}
      className="relative z-1 overflow-hidden border-y border-ice/8 bg-bg/72 py-5"
    >
      <div aria-hidden className="flex w-max">
        {marqueeStack.map((s) => (
          <span
            key={s}
            className="flex items-center gap-8 pr-8 font-display text-[clamp(26px,3.2vw,52px)] leading-none font-bold tracking-[-.03em] whitespace-nowrap text-[#DDE6F8]"
          >
            {s}
            <span className="font-mono text-[.5em] font-normal text-cyan">{"//"}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
