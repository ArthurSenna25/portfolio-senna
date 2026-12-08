import Image from "next/image";
import { about } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

const KIND_CLASS = {
  serif: "font-serif font-normal tracking-[-.01em] italic",
  cyan: "text-cyan",
} as const;

// Uma palavra por <span data-about-word>: a Fase 3 anima por palavra.
function Words({ t, kind }: { t: string; kind?: keyof typeof KIND_CLASS }) {
  const words = t.match(/\s*\S+\s*/g) ?? [];
  return words.map((w, i) => (
    <span key={i} data-about-word="" className={kind ? KIND_CLASS[kind] : undefined}>
      {w}
    </span>
  ));
}

export function About() {
  return (
    <section id="sobre" className="relative pt-[clamp(96px,14svh,180px)] pb-[clamp(72px,10svh,140px)]">
      <Container>
        <Eyebrow className="mb-[clamp(28px,4svh,48px)]">{about.eyebrow}</Eyebrow>
        <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-[clamp(36px,5vw,96px)] ncmp:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
          <div data-about-text="" className="grid gap-[clamp(18px,3svh,32px)]">
            {about.paragraphs.map((p, i) => (
              <p
                key={i}
                className="m-0 font-display text-[clamp(22px,2.2vw,36px)] leading-[1.16] font-bold tracking-[-.025em] text-pretty"
              >
                {p.map((s, j) => (
                  <Words key={j} t={s.t} kind={"kind" in s ? s.kind : undefined} />
                ))}
              </p>
            ))}
          </div>
          <figure className="m-0 w-[min(100%,460px)] justify-self-center">
            <div
              data-about-photo=""
              className="relative aspect-[4/5] overflow-hidden rounded-md border border-white/12 bg-surface shadow-[inset_0_1px_0_rgba(255,255,255,.16),0_40px_90px_rgba(0,0,0,.45)]"
            >
              <Image
                data-about-photo-img=""
                src={about.photo.src}
                alt={about.photo.alt}
                width={about.photo.width}
                height={about.photo.height}
                sizes="(min-width: 1000px) 460px, 100vw"
                className="absolute top-[-16px] left-0 h-[calc(100%+32px)] w-full object-cover object-[50%_28%] saturate-[.82] contrast-[1.06]"
              />
              <div aria-hidden className="absolute inset-0 bg-blue opacity-[.32] mix-blend-multiply" />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,6,12,0)_55%,rgba(4,6,12,.72)_100%)]"
              />
              <span className="absolute bottom-3.5 left-4 font-mono text-[11px] tracking-[.16em] uppercase">
                {about.photo.caption}
              </span>
            </div>
          </figure>
        </div>
        <div className="mt-[clamp(48px,8svh,96px)] grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-[clamp(20px,3vw,40px)]">
          {about.cards.map((c) => (
            <div key={c.title} data-reveal="" className="grid content-start gap-2.5 border-t border-ice/14 pt-5">
              <p className="m-0 font-mono text-[12px] tracking-[.14em] text-cyan uppercase">{c.title}</p>
              <p className="m-0 text-[16px] leading-[1.55] text-soft text-pretty">{c.text}</p>
            </div>
          ))}
        </div>
        <p data-reveal="" className="mt-[clamp(40px,6svh,72px)] max-w-[760px] font-serif text-[clamp(24px,2.4vw,38px)] leading-[1.2] text-[#DDE6F8] italic text-pretty">
          {about.closing}
        </p>
      </Container>
    </section>
  );
}
