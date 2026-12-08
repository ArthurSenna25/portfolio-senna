// Cobre a página até o JS liberar. Sem JS (ou JS tardio), o failsafe de CSS em globals.css o remove em 1,5 s.
export function Loader() {
  return (
    <div
      data-loader=""
      aria-hidden
      className="fixed inset-0 z-150 flex items-end justify-between gap-6 bg-bg p-[clamp(20px,4vw,64px)]"
    >
      <div className="overflow-hidden pb-[.06em]">
        <div
          data-loader-word=""
          className="font-display text-[clamp(96px,18vw,280px)] leading-[.85] font-extrabold tracking-[-.05em] text-ice"
        >
          Oi<span className="text-amber">.</span>
        </div>
      </div>
      <div data-loader-count="" className="pb-[1.4em] font-mono text-[13px] tracking-[.16em] text-muted">
        000
      </div>
    </div>
  );
}
