import { WHATSAPP_HREF, services } from "@/lib/content";
import { Container } from "@/components/ui/Container";

export function Services() {
  return (
    <section id="servicos" data-svc="" className="relative bg-light py-[clamp(96px,14svh,180px)] text-surface">
      <Container>
        <p className="m-0 mb-3 font-mono text-[12px] tracking-[.16em] text-light-muted uppercase">{services.eyebrow}</p>
        <h2 className="m-0 font-display text-[clamp(64px,14.5vw,236px)] leading-[.82] font-extrabold tracking-[-.055em]">
          {services.title}
        </h2>
        <p className="mt-[clamp(20px,3svh,32px)] mb-[clamp(36px,6svh,72px)] max-w-[560px] text-[clamp(17px,1.3vw,20px)] leading-[1.5] text-[#3A4560]">
          {services.lead}
        </p>
        <ol className="m-0 list-none border-b border-surface/14 p-0">
          {services.items.map((s) => (
            <li
              key={s.n}
              data-svc-row=""
              className="relative grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-[clamp(16px,3vw,48px)] gap-y-3.5 border-t border-surface/14 px-[clamp(8px,1.4vw,20px)] py-[clamp(22px,3.4svh,36px)] ncmp:grid-cols-[minmax(96px,.42fr)_minmax(0,1.3fr)_minmax(0,1fr)_44px]"
            >
              <span
                data-svc-fill=""
                aria-hidden
                style={{ transform: "scaleY(0)" }}
                className="absolute inset-0 origin-bottom bg-[#DFE6F5]"
              />
              <span
                aria-hidden
                className="relative col-start-1 row-span-2 bg-[linear-gradient(135deg,#2F5BFF_10%,#0E9CC4_90%)] bg-clip-text font-display text-[clamp(56px,7.4vw,128px)] leading-[.85] font-extrabold tracking-[-.05em] text-transparent ncmp:row-span-1"
              >
                {s.n}
              </span>
              <div className="relative col-start-2 row-start-1 grid gap-2">
                <h3 className="m-0 font-display text-[clamp(22px,2.2vw,34px)] leading-[1.08] font-bold tracking-[-.025em] text-balance">
                  {s.title}
                </h3>
                <p className="m-0 text-[16px] leading-[1.55] text-[#3A4560] text-pretty">{s.text}</p>
              </div>
              <div className="relative col-start-2 row-start-2 flex flex-wrap gap-2 ncmp:col-start-3 ncmp:row-start-1">
                {s.tags.map((t) => (
                  <span key={t} className="rounded-full border border-surface/18 px-3 py-[7px] font-mono text-[12px] text-[#2A3550]">
                    {t}
                  </span>
                ))}
              </div>
              <span
                data-svc-arrow=""
                aria-hidden
                className="relative hidden size-11 place-items-center rounded-full border border-surface/20 text-[18px] ncmp:col-start-4 ncmp:row-start-1 ncmp:grid"
              >
                →
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-[clamp(36px,6svh,64px)] flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href={WHATSAPP_HREF}
            target="_blank"
            rel="noopener"
            className="inline-flex min-h-14 items-center gap-2.5 rounded-full bg-surface px-7 text-[16px] leading-none font-semibold text-ice transition hover:-translate-y-px hover:bg-amber hover:text-surface"
          >
            {services.cta}
            <span aria-hidden>→</span>
          </a>
          <p className="m-0 font-mono text-[12px] tracking-[.1em] text-light-muted uppercase">{services.ctaNote}</p>
        </div>
      </Container>
    </section>
  );
}
