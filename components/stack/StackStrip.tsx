import { marqueeStack } from "@/lib/content";

// Duas cópias da lista: o GSAP desliza a trilha em -50% e o loop fecha sem salto (reduced-motion: parada).
export function StackStrip() {
  return (
    <div className="relative z-1 overflow-hidden border-y border-ice/8 bg-bg/72 py-5">
      <p className="sr-only">{`Stack: ${marqueeStack.join(", ")}`}</p>
      <div aria-hidden data-marquee-track="" className="flex w-max">
        {[...marqueeStack, ...marqueeStack].map((s, i) => (
          <span
            key={`${s}-${i}`}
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
