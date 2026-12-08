import { arsenal } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function Arsenal() {
  return (
    <section id="arsenal" className="relative py-[clamp(96px,14svh,180px)]">
      <Container>
        <Eyebrow className="mb-3">{arsenal.eyebrow}</Eyebrow>
        <div data-reveal="" className="mb-[clamp(32px,5svh,56px)] flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2 className="m-0 font-display text-[clamp(56px,10vw,168px)] leading-[.84] font-extrabold tracking-[-.055em]">
            {arsenal.title}
          </h2>
          <p className="m-0 max-w-[360px] text-[16px] leading-[1.55] text-soft">{arsenal.lead}</p>
        </div>
        <div className="grid border-b border-ice/10">
          {arsenal.groups.map((g) => (
            <div
              key={g.title}
              data-reveal=""
              className="grid grid-cols-[minmax(0,1fr)] items-baseline gap-x-8 gap-y-3.5 border-t border-ice/10 py-[22px] ncmp:grid-cols-[minmax(180px,240px)_minmax(0,1fr)]"
            >
              <h3 className="m-0 font-mono text-[12px] font-medium tracking-[.16em] text-cyan uppercase">{g.title}</h3>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {g.items.map((it) => {
                  const note = "note" in it ? it.note : undefined;
                  return (
                    <li
                      key={it.t}
                      data-magnet=""
                      className={`rounded-full px-4 py-2.5 text-[15px] ${
                        note
                          ? "border border-dashed border-white/20 bg-white/3 text-soft"
                          : "border border-white/12 bg-white/5 text-ice shadow-[inset_0_1px_0_rgba(255,255,255,.1)]"
                      }`}
                    >
                      {it.t}
                      {note && <span className="ml-1 font-mono text-[11px] text-muted">{note}</span>}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
