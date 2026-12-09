"use client";

import Image from "next/image";
import Script from "next/script";
import { useEffect, useRef } from "react";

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

type Props = {
  id: string;
  label: string;
  className?: string;
  box?: boolean;
  /** Quando montar o runtime: no 1º gesto do usuário (hero) ou ao chegar perto da viewport (contato). */
  when: "interaction" | "visible";
  /** Rosto estático (webp) mostrado até o canvas assumir. */
  poster: string;
  eager?: boolean;
};

const READY_EVENT = "senna-avatar-loaded";
const AFTER_LOAD_MS = 400;
const FALLBACK_MS = 6000; // quem não interage também recebe o avatar animado
const GESTURES = ["pointerdown", "pointermove", "touchstart", "keydown", "wheel", "scroll"] as const;

/** Chama `fire` uma vez: no gesto (ou timeout) ou quando `el` chega perto da tela. */
function armTrigger(el: HTMLElement, when: Props["when"], fire: () => void) {
  let fired = false;
  const once = () => {
    if (fired) return;
    fired = true;
    cleanup();
    fire();
  };
  const cleanups: Array<() => void> = [];
  const cleanup = () => cleanups.forEach((f) => f());
  if (when === "visible") {
    const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && once(), { rootMargin: "600px 0px" });
    io.observe(el);
    cleanups.push(() => io.disconnect());
  } else {
    for (const g of GESTURES) {
      addEventListener(g, once, { passive: true, once: true });
      cleanups.push(() => removeEventListener(g, once));
    }
    const t = setTimeout(once, FALLBACK_MS);
    cleanups.push(() => clearTimeout(t));
  }
  return cleanup;
}

export function Avatar({ id, label, className, box, when, poster, eager }: Props) {
  const posterRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = document.getElementById(id);
    if (!el) return;
    let unmount: (() => void) | undefined;
    let disarm: (() => void) | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let cancelled = false;
    const hidePoster = () =>
      requestAnimationFrame(() => requestAnimationFrame(() => void (posterRef.current && (posterRef.current.style.visibility = "hidden"))));
    el.addEventListener("sa-ready", hidePoster, { once: true });
    // Clique que chega antes do runtime existir (1º gesto = clique no rosto): reproduz após o mount.
    let pendingClick = false;
    const onEarlyClick = () => {
      if (!unmount) pendingClick = true;
    };
    el.addEventListener("click", onEarlyClick);
    // O mount baixa o rosto e ~40 quadros de expressão e redesenha 2 canvas por frame: não compete com o 1º paint.
    const mount = () => {
      if (cancelled || unmount || !window.SennaAvatar) return;
      unmount = mountTracked(el, window.SennaAvatar);
      if (pendingClick) {
        pendingClick = false;
        el.click(); // o runtime guarda a expressão até os quadros carregarem (wantExp)
      }
    };
    const start = () => {
      if (cancelled || unmount || disarm) return;
      disarm = armTrigger(el, when, () => {
        const go = () => (timer = setTimeout(mount, AFTER_LOAD_MS));
        if (document.readyState === "complete") go();
        else addEventListener("load", go, { once: true });
      });
    };
    start(); // script já carregado (navegação/StrictMode)
    window.addEventListener(READY_EVENT, start);
    return () => {
      cancelled = true;
      window.removeEventListener(READY_EVENT, start);
      el.removeEventListener("sa-ready", hidePoster);
      el.removeEventListener("click", onEarlyClick);
      disarm?.();
      clearTimeout(timer);
      unmount?.();
    };
  }, [id, when]);

  return (
    <div className={`relative ${className ?? ""}`}>
      <Script
        id="senna-avatar"
        src="/senna-avatar.js"
        strategy="afterInteractive"
        onLoad={() => window.dispatchEvent(new Event(READY_EVENT))}
      />
      <div id={id} role="group" aria-label={label} className="size-full" {...(box ? { "data-avatar-box": "" } : {})} />
      <Image
        ref={posterRef}
        src={poster}
        alt=""
        aria-hidden
        fill
        sizes="(min-width:1100px) 38vw, 80vw"
        priority={eager}
        className="pointer-events-none object-contain"
      />
    </div>
  );
}
