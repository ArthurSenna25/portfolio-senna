import { footer } from "@/lib/content";

export function Footer() {
  return (
    <footer className="relative z-1 border-t border-ice/8 bg-bg/70">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-x-8 gap-y-3 px-[clamp(20px,4vw,64px)] py-7 text-[14px] text-muted">
        <p className="m-0">{footer.copyright}</p>
        <p className="m-0">{footer.credit}</p>
        <a
          href="#topo"
          className="inline-flex min-h-11 items-center gap-2 font-mono text-[12px] tracking-[.14em] text-soft uppercase"
        >
          {footer.backToTop} <span aria-hidden>↑</span>
        </a>
      </div>
    </footer>
  );
}
