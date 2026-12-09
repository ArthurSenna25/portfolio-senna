import type { gsap as GsapNs } from "gsap";
import type { ScrollTrigger as STNs } from "gsap/ScrollTrigger";

export type Gsap = typeof GsapNs;
export type ST = typeof STNs;

export interface Env {
  reduced: boolean;
  compact: boolean;
  pinOK: boolean;
  fine: boolean;
}

// Mesmas condições do CSS (variantes `ncmp` e `pin` em globals.css).
export const PIN_QUERY = "(min-width: 1000px) and (min-aspect-ratio: 1101/1000) and (min-height: 720px)";
const COMPACT_QUERY = "(max-width: 999px), (max-aspect-ratio: 11/10)";

export function readEnv(): Env {
  const mm = (q: string) => matchMedia(q).matches;
  return {
    reduced: mm("(prefers-reduced-motion: reduce)"),
    compact: mm(COMPACT_QUERY),
    pinOK: mm(PIN_QUERY),
    fine: mm("(hover: hover) and (pointer: fine)"),
  };
}

// Cards de projeto no compacto: topo logo abaixo da barra (68 px) e degrau entre cards.
export const CARD_TOP_M = 80;
export const CARD_STEP_M = 12;

export const EASE = { in: "power3.out", io: "power3.inOut" } as const;

export interface Kit {
  gsap: Gsap;
  ST: ST;
  env: Env;
  q<T extends HTMLElement = HTMLElement>(sel: string, el?: ParentNode): T | null;
  qa<T extends HTMLElement = HTMLElement>(sel: string, el?: ParentNode): T[];
  /** addEventListener com remoção garantida no destroy. */
  on(t: EventTarget, ev: string, fn: EventListener, o?: AddEventListenerOptions): void;
  later(fn: () => void, ms: number): void;
  inView(el: Element, pad?: number): boolean;
  /** Roda fn uma vez quando o elemento estiver visível (posição real, não IntersectionObserver). */
  onceVisible(el: Element, fn: () => void): void;
  /** Se o rAF estiver pausado (iOS antes do 1º gesto), força o estado final do tween. */
  sure<T extends gsap.core.Animation>(tw: T): T;
  /** Executa fn dentro do gsap.context (para o revert pegar tweens criados depois). */
  run(fn: () => void): void;
  /** Registra uma limpeza executada no destroy. */
  cleanup(fn: () => void): void;
}

export interface KitHandle {
  kit: Kit;
  /** Chame depois de montar as cenas. */
  start(): void;
  destroy(): void;
}

export function createKit(gsap: Gsap, ST: ST, env: Env): KitHandle {
  const offs: Array<() => void> = [];
  const timers: Array<ReturnType<typeof setTimeout>> = [];
  const pending: Array<() => void> = [];
  const ctx = gsap.context(() => {});
  const flush = () => pending.forEach((f) => f());

  const kit: Kit = {
    gsap,
    ST,
    env,
    q: (sel, el = document) => el.querySelector(sel),
    qa: (sel, el = document) => Array.from(el.querySelectorAll(sel)),
    on(t, ev, fn, o) {
      t.addEventListener(ev, fn, o);
      offs.push(() => t.removeEventListener(ev, fn, o));
    },
    later(fn, ms) {
      timers.push(setTimeout(fn, ms));
    },
    inView(el, pad = 0.9) {
      const r = el.getBoundingClientRect();
      return r.top < innerHeight * pad && r.bottom > 0;
    },
    onceVisible(el, fn) {
      let done = false;
      const run = () => {
        if (done) return;
        done = true;
        ctx.add(fn);
      };
      if (kit.inView(el)) return run();
      pending.push(() => !done && kit.inView(el) && run());
    },
    sure(tw) {
      kit.later(() => {
        if (tw.progress() < 1) tw.progress(1);
      }, (tw.totalDuration() + 0.4) * 1000);
      return tw;
    },
    run: (fn) => void ctx.add(fn),
    cleanup: (fn) => void offs.push(fn),
  };

  return {
    kit,
    start() {
      // iOS: rAF/IO ficam pausados até o 1º gesto → rechecar posições reais no mount, no 1º gesto e no scroll.
      const gesture = () => {
        flush();
        ST.refresh();
      };
      let tick: ReturnType<typeof setTimeout> | undefined;
      let last = 0;
      const throttled = () => {
        const now = Date.now();
        if (now - last < 80) {
          clearTimeout(tick);
          tick = setTimeout(throttled, 90);
          return;
        }
        last = now;
        flush();
      };
      kit.on(window, "scroll", throttled, { passive: true });
      kit.on(window, "resize", throttled, { passive: true });
      for (const ev of ["touchstart", "scroll", "pointerdown", "wheel"]) {
        kit.on(window, ev, gesture, { once: true, passive: true });
      }
      offs.push(() => clearTimeout(tick));
      flush();
      document.fonts?.ready.then(() => ST.refresh());
    },
    destroy() {
      offs.forEach((f) => f());
      timers.forEach(clearTimeout);
      ctx.revert();
      ST.getAll().forEach((t) => t.kill());
    },
  };
}
