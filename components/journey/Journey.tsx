import type { CSSProperties } from "react";
import { journey } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

/**
 * Jornada. Em telas ≥ 900×720 (variante `pin`) a seção é alta e o palco fica fixo por CSS sticky
 * (sem pin do ScrollTrigger, então sem salto de layout); o JS só acende os marcos e troca o ano.
 * Abaixo disso é a lista estática. Sem JS tudo aparece aceso.
 */
export function Journey() {
  const first = journey.items[0];
  return (
    <section
      id="jornada"
      data-journey=""
      style={{ "--n": journey.items.length } as CSSProperties}
      className="relative pin:h-[calc(100svh+var(--n)*36svh)]"
    >
      <div className="py-[clamp(72px,10svh,120px)] pin:sticky pin:top-0 pin:flex pin:h-svh pin:items-center pin:pt-[72px] pin:pb-6">
        <Container className="grid w-full grid-cols-[minmax(0,1fr)] items-center gap-[clamp(32px,5vw,96px)] ncmp:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
          <div className="flex min-w-0 flex-col gap-3">
            <Eyebrow>{journey.eyebrow}</Eyebrow>
            <h2 className="m-0 font-display text-[clamp(48px,6.4vw,104px)] leading-[.9] font-extrabold tracking-[-.05em]">
              {journey.titleBefore}
              <span className="font-serif font-normal tracking-[-.01em] italic">{journey.titleAccent}</span>
            </h2>
            {/* Ano em contorno: decorativo, só no palco fixo. */}
            <div aria-hidden className="mt-[clamp(8px,2svh,24px)] hidden overflow-hidden pin:block">
              <span
                data-journey-year=""
                className="block font-display text-[clamp(96px,min(15vw,26svh),260px)] leading-[.86] font-extrabold tracking-[-.06em] text-transparent [-webkit-text-stroke:1.5px_rgba(98,230,255,.75)]"
              >
                {first?.year}
              </span>
            </div>
          </div>
          <ol
            data-journey-list=""
            className="relative m-0 flex list-none flex-col gap-7 p-0 pl-9 pin:gap-[clamp(12px,2.1svh,26px)]"
          >
            <span aria-hidden className="absolute top-1.5 bottom-1.5 left-[7px] w-0.5 rounded-sm bg-ice/10" />
            <span
              data-journey-fill=""
              aria-hidden
              className="absolute top-1.5 bottom-1.5 left-[7px] w-0.5 origin-top rounded-sm bg-[linear-gradient(180deg,var(--color-cyan),var(--color-blue))]"
            />
            {journey.items.map((it) => {
              const now = it.year === "Hoje";
              return (
                <li
                  key={it.when + it.text}
                  data-journey-item=""
                  data-year={it.year}
                  className="relative grid gap-1 transition-opacity duration-300"
                >
                  <span data-journey-node="" aria-hidden className="absolute top-0.5 -left-9 size-4">
                    <span
                      data-journey-glow=""
                      className={`absolute -inset-1.5 rounded-full ${now ? "bg-amber/15" : "bg-cyan/15"}`}
                    />
                    <span
                      className={`absolute inset-0 rounded-full border-2 ${
                        now ? "border-amber bg-amber" : "border-cyan bg-cyan"
                      }`}
                    />
                  </span>
                  <span className={`font-mono text-[12px] tracking-[.14em] uppercase ${now ? "text-[#FFCF85]" : "text-cyan"}`}>
                    {it.when}
                  </span>
                  <span className="text-[clamp(15px,1.1vw,17px)] leading-[1.45] text-[#DDE6F8] text-pretty">{it.text}</span>
                </li>
              );
            })}
          </ol>
        </Container>
      </div>
    </section>
  );
}
