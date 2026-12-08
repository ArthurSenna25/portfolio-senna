import { aiFlow } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function AiFlow() {
  return (
    <section id="ia" className="relative pt-[clamp(48px,8svh,96px)] pb-[clamp(72px,10svh,140px)]">
      <Container>
        <Eyebrow className="mb-3">{aiFlow.eyebrow}</Eyebrow>
        <div data-reveal="" className="mb-[clamp(28px,5svh,48px)] flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2 className="m-0 font-display text-[clamp(40px,6vw,96px)] leading-[.95] font-extrabold tracking-[-.045em]">
            {aiFlow.titleBefore}
            <span className="font-serif font-normal tracking-[-.01em] italic">{aiFlow.titleAccent}</span>
          </h2>
          <p className="m-0 max-w-[460px] text-[16px] leading-[1.55] text-soft text-pretty">{aiFlow.lead}</p>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-4">
          {aiFlow.items.map((it) => (
            <div
              key={it.n}
              data-reveal=""
              className="relative grid content-start gap-3.5 rounded-md border border-white/12 bg-white/5 p-[clamp(22px,2.4vw,32px)] backdrop-blur-[20px] backdrop-saturate-[140%] shadow-[inset_0_1px_0_rgba(255,255,255,.14)]"
            >
              <span aria-hidden className="font-mono text-[12px] tracking-[.14em] text-cyan">{it.n}</span>
              <h3 className="m-0 font-display text-[clamp(22px,2vw,30px)] leading-[1.05] font-bold tracking-[-.03em]">{it.title}</h3>
              <p className="m-0 text-[16px] leading-[1.55] text-soft text-pretty">{it.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
