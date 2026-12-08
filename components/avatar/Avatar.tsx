"use client";

import Script from "next/script";
import { useEffect } from "react";

type SennaAvatarInstance = { destroy(): void };
type SennaAvatarApi = {
  mount(el: HTMLElement, opts: { base: string; suit: string; gaze: boolean }): SennaAvatarInstance;
};

declare global {
  interface Window {
    SennaAvatar?: SennaAvatarApi;
  }
}

const OPTS = { base: "/avatar-eyes/", suit: "/avatar-eyes-suit/", gaze: false } as const;

/**
 * O runtime (não editável) registra listeners em window/document/el e o destroy() só limpa o DOM.
 * Capturamos tudo que o mount() registra, de forma síncrona, para remover no cleanup —
 * assim StrictMode (mount → destroy → mount) não acumula listeners nem canvas.
 */
function mountTracked(el: HTMLElement, api: SennaAvatarApi) {
  type Reg = [EventTarget, string, EventListenerOrEventListenerObject, boolean | AddEventListenerOptions | undefined];
  const regs: Reg[] = [];
  const original = EventTarget.prototype.addEventListener;
  EventTarget.prototype.addEventListener = function (this: EventTarget, type, fn, opts) {
    if (fn) regs.push([this, type, fn, opts]);
    return original.call(this, type, fn, opts);
  };
  let instance: SennaAvatarInstance;
  try {
    instance = api.mount(el, OPTS);
  } finally {
    EventTarget.prototype.addEventListener = original;
  }
  return () => {
    instance.destroy();
    for (const [target, type, fn, opts] of regs) target.removeEventListener(type, fn, opts);
  };
}

type Props = { id: string; label: string; className?: string; box?: boolean };

const READY_EVENT = "senna-avatar-loaded";

export function Avatar({ id, label, className, box }: Props) {
  useEffect(() => {
    const el = document.getElementById(id);
    if (!el) return;
    let unmount: (() => void) | undefined;
    const start = () => {
      if (unmount || !window.SennaAvatar) return;
      unmount = mountTracked(el, window.SennaAvatar);
    };
    start(); // script já carregado (navegação/StrictMode)
    window.addEventListener(READY_EVENT, start);
    return () => {
      window.removeEventListener(READY_EVENT, start);
      unmount?.();
    };
  }, [id]);

  return (
    <>
      <Script
        id="senna-avatar"
        src="/senna-avatar.js"
        strategy="afterInteractive"
        onLoad={() => window.dispatchEvent(new Event(READY_EVENT))}
      />
      <div id={id} role="group" aria-label={label} className={className} {...(box ? { "data-avatar-box": "" } : {})} />
    </>
  );
}
