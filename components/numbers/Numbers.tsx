import { numbers } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

type Item = (typeof numbers.items)[number];

function Value({ item }: { item: Item }) {
  const shown = "format" in item ? item.value.toLocaleString("pt-BR") : String(item.value);
  return (
    <>
      <span data-count={item.value} data-fmt={"format" in item ? item.format : undefined}>{shown}</span>
      {"suffix" in item && <span className="text-cyan">{item.suffix}</span>}
      {"unit" in item && (
        <span className="font-serif text-[.5em] font-normal tracking-normal text-cyan italic">{item.unit}</span>
      )}
    </>
  );
}

export function Numbers() {
  return (
    <section id="numeros" className="relative pb-[clamp(96px,14svh,180px)]">
      <Container>
        <Eyebrow className="mb-[18px]">{numbers.eyebrow}</Eyebrow>
        <h2 className="m-0 mb-[clamp(32px,5svh,56px)] font-display text-[clamp(40px,6vw,96px)] leading-[.95] font-extrabold tracking-[-.045em]">
          {numbers.titleBefore}
          <span className="font-serif font-normal tracking-[-.01em] italic">{numbers.titleAccent}</span>
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))] gap-4">
          {numbers.items.map((it) => (
            <div
              key={it.label}
              className="relative flex min-h-[220px] flex-col justify-between gap-7 rounded-md border border-white/12 bg-white/5 p-[clamp(22px,2.4vw,32px)] backdrop-blur-[20px] backdrop-saturate-[140%] shadow-[inset_0_1px_0_rgba(255,255,255,.14)]"
            >
              <p className="m-0 font-display text-[clamp(56px,5.4vw,96px)] leading-[.9] font-extrabold tracking-[-.05em] whitespace-nowrap">
                <Value item={it} />
              </p>
              <p className="m-0 text-[16px] leading-[1.5] text-soft">{it.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-5 font-mono text-[12px] tracking-[.1em] text-muted uppercase">{numbers.source}</p>
      </Container>
    </section>
  );
}
