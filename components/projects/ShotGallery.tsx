"use client";

import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/lib/content";
import { Lightbox } from "./Lightbox";

type Props = Pick<Project, "title" | "shots" | "frame" | "disclaimer"> & { media: NonNullable<Project["media"]> };

/** Janela de navegador com a captura principal + miniaturas; qualquer imagem abre o lightbox. */
/** Largura mínima da miniatura para a hit area de 44 px de altura não estourar a coluna (aspect-ratio × min-h). */
function thumbMinW(ratio: string) {
  const [w = 1, h = 1] = ratio.split("/").map(Number);
  return Math.ceil((44 * w) / h);
}

export function ShotGallery({ title, shots, frame, media, disclaimer }: Props) {
  const [open, setOpen] = useState<number | null>(null);
  const [main, ...thumbs] = shots;
  if (!main) return null;

  return (
    <>
      <div className="relative min-h-0 w-full overflow-hidden rounded-[16px] border border-white/14 bg-surface shadow-[inset_0_1px_0_rgba(255,255,255,.1),0_30px_70px_rgba(0,0,0,.45)]">
        <div aria-hidden className="flex h-8 items-center gap-1.5 border-b border-white/8 bg-surface px-3">
          <span className="size-[9px] rounded-full bg-[#FF6B6B] opacity-75" />
          <span className="size-[9px] rounded-full bg-amber opacity-75" />
          <span className="size-[9px] rounded-full bg-[#3DDC97] opacity-75" />
          <span className="ml-2.5 flex h-5 max-w-[320px] min-w-0 flex-1 items-center overflow-hidden rounded-full bg-ice/7 px-2.5 font-mono text-[11px] text-ellipsis whitespace-nowrap text-muted">
            {frame}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setOpen(0)}
          aria-label={`Ampliar ${main.label} de ${title}`}
          style={{ aspectRatio: `${media.w} / ${media.h}`, background: media.bg }}
          className="relative block w-full cursor-zoom-in overflow-hidden p-0 ncmp:max-h-[calc(var(--card-h)_-_210px)]"
        >
          <Image src={main.src} alt={main.alt} fill sizes="(min-width:1000px) 45vw, 100vw" className="object-cover object-top" />
        </button>
      </div>
      <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(auto-fit, minmax(${thumbMinW(media.thumbRatio)}px, 1fr))` }}>
        {thumbs.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setOpen(i + 1)}
            aria-label={`Ampliar ${s.label}`}
            style={{ aspectRatio: media.thumbRatio }}
            className="relative min-h-11 cursor-zoom-in overflow-hidden rounded-[10px] border border-white/12 bg-[#0A1530] p-0 transition-colors hover:border-cyan"
          >
            <Image src={s.src} alt={s.alt} fill sizes="20vw" className="object-cover object-top" />
          </button>
        ))}
      </div>
      {disclaimer && <p className="m-0 font-mono text-[11px] tracking-[.12em] text-muted uppercase">{disclaimer}</p>}
      {open !== null && (
        <Lightbox title={title} items={shots} index={open} note={disclaimer} onIndex={setOpen} onClose={() => setOpen(null)} />
      )}
    </>
  );
}

