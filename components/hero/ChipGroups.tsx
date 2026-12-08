import { hero } from "@/lib/content";
import { Chip, type ChipSize } from "./Chip";

// Duas linhas (soft em cima, stack embaixo): usada no hero compacto e na faixa de fallback.
export function ChipGroups({ size, className }: { size: ChipSize; className: string }) {
  return (
    <div data-hero-in="" className={className}>
      <div className="flex flex-wrap justify-center gap-2">
        {hero.softChips.map((c) => (
          <Chip key={c} kind="soft" size={size}>{c}</Chip>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {hero.stackChips.map((c) => (
          <Chip key={c} kind="stack" size={size}>{c}</Chip>
        ))}
      </div>
    </div>
  );
}
