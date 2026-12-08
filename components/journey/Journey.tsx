import { journey } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

// Fase 3: sticky + ano em outline + preenchimento por scroll. Aqui, versão estática (tudo visível).
export function Journey() {
  return (
    <section id="jornada" className="relative py-[clamp(72px,10svh,120px)]">
      <Container className="grid grid-cols-[minmax(0,1fr)] items-center gap-[clamp(32px,5vw,96px)] ncmp:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
        <div className="flex min-w-0 flex-col gap-3">
          <Eyebrow>{journey.eyebrow}</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(48px,6.4vw,104px)] leading-[.9] font-extrabold tracking-[-.05em]">
            {journey.titleBefore}
            <span className="font-serif font-normal tracking-[-.01em] italic">{journey.titleAccent}</span>
          </h2>
        </div>
        <ol className="relative m-0 flex list-none flex-col gap-7 p-0 pl-9">
          <span aria-hidden className="absolute top-1.5 bottom-1.5 left-[7px] w-0.5 rounded-sm bg-ice/10" />
          <span
            data-journey-fill=""
            aria-hidden
            className="absolute top-1.5 bottom-1.5 left-[7px] w-0.5 origin-top rounded-sm bg-[linear-gradient(180deg,var(--color-cyan),var(--color-blue))]"
          />
          {journey.items.map((it) => {
            const now = it.year === "Hoje";
            return (
              <li key={it.when + it.text} data-journey-item="" data-year={it.year} className="relative grid gap-1">
                <span
                  data-journey-node=""
                  aria-hidden
                  className={`absolute top-0.5 -left-9 size-4 rounded-full border-2 ${
                    now ? "border-amber bg-amber" : "border-cyan bg-cyan"
                  }`}
                />
                <span className={`font-mono text-[12px] tracking-[.14em] uppercase ${now ? "text-[#FFCF85]" : "text-cyan"}`}>
                  {it.when}
                </span>
                <span className="text-[clamp(15px,1.1vw,17px)] leading-[1.45] text-[#DDE6F8] text-pretty">{it.text}</span>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
