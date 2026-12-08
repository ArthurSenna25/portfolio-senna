import { projectsUi } from "@/lib/content";

const SLICE =
  "relative aspect-square rounded-[12px] border border-white/10 bg-[#05070d]";
const blob = (c1: string, c2: string, c3: string) =>
  `radial-gradient(ellipse 34% 40% at 50% 50%, ${c1} 0 30%, ${c2} 31% 52%, ${c3} 53% 70%, transparent 71%), #05070d`;

// Ilustração sintética (CSS puro): original, limiar, região com a semente.
export function CnpemVisual({ disclaimer }: { disclaimer?: string }) {
  const [a, b, c] = projectsUi.cnpemSlices;
  return (
    <>
      <div
        role="img"
        aria-label={projectsUi.cnpemIllustrationLabel}
        className="grid grid-cols-3 gap-2.5 rounded-[18px] border border-white/8 bg-[#05070d] p-[clamp(12px,1.6vw,20px)]"
      >
        <div className={SLICE} style={{ background: blob("#9aa3b5", "#5d6576", "#2a3040") }} />
        <div className={SLICE} style={{ background: blob("#EAF1FF", "#6b7488", "#1c2130") }} />
        <div className={SLICE} style={{ background: blob("#9aa3b5", "#5d6576", "#2a3040") }}>
          <span className="absolute top-1/2 left-1/2 h-[26%] w-[22%] -translate-1/2 rounded-full border-2 border-cyan bg-cyan/22 shadow-[0_0_18px_rgba(98,230,255,.45)]" />
        </div>
      </div>
      <div aria-hidden className="grid grid-cols-3 gap-2.5 text-center font-mono text-[11px] tracking-[.12em] text-muted uppercase">
        <span>{a}</span>
        <span>{b}</span>
        <span>{c}</span>
      </div>
      {disclaimer && <p className="m-0 font-mono text-[11px] tracking-[.12em] text-muted uppercase">{disclaimer}</p>}
    </>
  );
}
