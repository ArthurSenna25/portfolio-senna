import type { CSSProperties } from "react";

export type ChipKind = "soft" | "stack";
export type ChipSize = "arc" | "row" | "strip";

const SIZE: Record<ChipSize, string> = {
  arc: "h-8 gap-[9px] px-3.5",
  row: "h-8 gap-2 px-3",
  strip: "h-9 gap-2 px-4",
};
const FONT_PX: Record<ChipSize, number> = { arc: 0, row: 16, strip: 18 };

export function Chip({
  kind,
  size,
  children,
  float,
}: {
  kind: ChipKind;
  size: ChipSize;
  children: React.ReactNode;
  float?: { dur: number; delay: number };
}) {
  const soft = kind === "soft";
  const px = soft && size === "arc" ? 17 : size === "arc" ? 12 : FONT_PX[size];
  const style: CSSProperties = { fontSize: px };
  if (float) style.animation = `chipfloat ${float.dur}s ease-in-out ${float.delay}s infinite alternate`;
  return (
    <span
      data-chip-float={float ? "" : undefined}
      style={style}
      className={`glass flex items-center rounded-full leading-none whitespace-nowrap text-ice ${SIZE[size]} ${
        soft ? "font-serif tracking-[-.01em] italic" : "font-mono tracking-[.04em]"
      }`}
    >
      <span aria-hidden className={`size-1.5 flex-none rounded-full ${soft ? "bg-amber" : "bg-cyan"}`} />
      {children}
    </span>
  );
}
