"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { projectsUi, type Shot } from "@/lib/content";

interface LightboxProps {
  title: string;
  items: readonly Shot[];
  index: number;
  note?: string;
  onIndex: (i: number) => void;
  onClose: () => void;
}

const ROUND_BTN =
  "grid place-items-center rounded-full border border-white/18 bg-white/6 text-ice cursor-pointer hover:bg-white/14";

/** Diálogo modal: foco no botão fechar, Tab preso, Esc fecha, setas navegam, foco volta ao gatilho. */
export function Lightbox({ title, items, index, note, onIndex, onClose }: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const n = items.length;
  const go = (d: number) => onIndex((index + d + n) % n);
  const stateRef = useRef({ go, onClose });
  useEffect(() => {
    stateRef.current = { go, onClose };
  });

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return stateRef.current.onClose();
      if (e.key === "ArrowRight") return stateRef.current.go(1);
      if (e.key === "ArrowLeft") return stateRef.current.go(-1);
      if (e.key !== "Tab") return;
      const f = dialogRef.current?.querySelectorAll<HTMLElement>("button");
      if (!f?.length) return;
      const first = f[0]!;
      const last = f[f.length - 1]!;
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      opener?.focus();
    };
  }, []);

  const item = items[index];
  if (!item) return null;
  const label = `${title} · ${item.label}`;

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      onClick={onClose}
      className="fixed inset-0 z-180 grid grid-rows-[auto_minmax(0,1fr)_auto] gap-3 bg-bg/92 p-[clamp(12px,3vw,40px)] backdrop-blur-[14px]"
    >
      <div className="flex items-center justify-between gap-3">
        <p className="m-0 font-mono text-[12px] tracking-[.14em] text-soft uppercase">
          {label} · {index + 1}/{n}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} aria-label={projectsUi.lightbox.close} className={`size-11 text-[20px] ${ROUND_BTN}`}>
          ×
        </button>
      </div>
      <div className="relative grid min-h-0 place-items-center">
        {/* eslint-disable-next-line @next/next/no-img-element -- imagem ampliada em tamanho natural, já em webp */}
        <img
          src={item.src}
          alt={item.alt}
          onClick={(e) => e.stopPropagation()}
          className="max-h-full max-w-full rounded-sm object-contain shadow-[0_40px_90px_rgba(0,0,0,.5)]"
        />
      </div>
      <div onClick={(e) => e.stopPropagation()} className="flex flex-wrap items-center justify-between gap-3">
        <p className="m-0 font-mono text-[12px] tracking-[.1em] text-muted uppercase">{note}</p>
        <div className="flex gap-2">
          <button type="button" onClick={() => go(-1)} aria-label={projectsUi.lightbox.prev} className={`size-12 text-[18px] ${ROUND_BTN}`}>←</button>
          <button type="button" onClick={() => go(1)} aria-label={projectsUi.lightbox.next} className={`size-12 text-[18px] ${ROUND_BTN}`}>→</button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
