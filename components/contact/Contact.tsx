import { RESUME_HREF, WHATSAPP_HREF, avatarLabels, contact } from "@/lib/content";
import { Avatar } from "@/components/avatar/Avatar";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

const LINE = "block overflow-hidden pb-[.06em]";

export function Contact() {
  const lastIdx = contact.titleLines.length - 1;
  return (
    <section id="contato" className="relative overflow-x-clip pt-[clamp(72px,10svh,140px)] pb-[clamp(48px,8svh,96px)]">
      <Container className="grid grid-cols-[minmax(0,1fr)] items-center gap-[clamp(24px,4vw,64px)] ncmp:grid-cols-[minmax(0,1.3fr)_minmax(0,.7fr)]">
        {/* Compacto: avatar em cima (linha 1), texto embaixo — como no protótipo. */}
        <div className="row-start-2 flex min-w-0 flex-col gap-[clamp(20px,3svh,32px)] ncmp:col-start-1 ncmp:row-start-1">
          <Eyebrow>{contact.eyebrow}</Eyebrow>
          <h2 className="m-0 font-display text-[clamp(40px,5.4vw,96px)] leading-[.92] font-extrabold tracking-[-.05em]">
            {contact.titleLines.map((l, i) => (
              <span key={l} className={i === lastIdx ? "block overflow-hidden pb-[.08em]" : LINE}>
                <span
                  data-contact-line=""
                  className={`block ${i === lastIdx ? "font-serif font-normal tracking-[-.015em] text-cyan italic" : ""}`}
                >
                  {l}
                </span>
              </span>
            ))}
          </h2>
          <p className="m-0 max-w-[520px] text-[clamp(16px,1.2vw,19px)] leading-[1.55] text-soft">{contact.lead}</p>
          <div className="relative inline-flex w-full self-start ncmp:w-auto">
            <span aria-hidden data-cta-pulse="" className="pointer-events-none absolute inset-0 rounded-full border-2 border-ice/70" />
            <a
              href={WHATSAPP_HREF}
              target="_blank"
              rel="noopener"
              data-cta-magnet=""
              className="relative inline-flex min-h-[clamp(68px,9svh,88px)] w-full items-center justify-center gap-3.5 overflow-hidden rounded-full bg-ice px-[clamp(28px,3vw,44px)] font-display text-[clamp(20px,1.7vw,26px)] font-bold tracking-[-.02em] text-bg shadow-[0_20px_50px_rgba(76,125,255,.3)] transition-colors hover:bg-amber hover:text-bg"
            >
              <span
                aria-hidden
                data-cta-shine=""
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-[linear-gradient(100deg,transparent,rgba(255,255,255,.5),transparent)]"
              />
              <span className="relative">{contact.whatsappCta}</span>
              <span aria-hidden className="relative">→</span>
            </a>
          </div>
          <ul className="m-0 mt-[clamp(4px,1svh,12px)] grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,240px),1fr))] gap-x-8 border-t border-ice/10 p-0">
            {contact.links.map((l) => (
              <li key={l.label} className="border-b border-ice/10">
                <a
                  href={l.href}
                  {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                  className="flex min-h-11 flex-col gap-1 py-3.5"
                >
                  <span className="font-mono text-[11px] tracking-[.16em] text-muted uppercase">{l.label}</span>
                  <span className="text-[16px] [overflow-wrap:anywhere]">{l.value}</span>
                </a>
              </li>
            ))}
            <li className="flex items-center border-b border-ice/10 py-3">
              <a
                href={RESUME_HREF}
                download
                className="glass inline-flex min-h-12 items-center gap-2.5 rounded-full px-5 text-[15px] font-medium transition-colors hover:bg-white/12"
              >
                {contact.resumeLabel}
                <span aria-hidden>↓</span>
              </a>
            </li>
          </ul>
        </div>
        <div className="relative row-start-1 aspect-[.95] w-[min(100%,42svh,80vw)] justify-self-center ncmp:col-start-2 ncmp:w-[min(100%,60svh)]">
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-x-[12%] -top-[4%] bottom-[8%] bg-[radial-gradient(closest-side,rgba(76,125,255,.3),rgba(76,125,255,0))]"
          />
          <div data-av-intro="" className="absolute inset-0 flex justify-center">
            <Avatar id="avatar-contato-wrap" when="visible" poster="/avatar-eyes/face_full.webp" label={avatarLabels.contact} className="h-full flex-none aspect-[896/1200]" />
          </div>
        </div>
      </Container>
    </section>
  );
}
