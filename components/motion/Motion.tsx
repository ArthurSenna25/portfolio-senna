"use client";

import { useEffect } from "react";
import { createKit, readEnv } from "@/lib/motion/kit";
import { heroMotion } from "@/lib/motion/hero";
import { revealsMotion } from "@/lib/motion/reveals";
import { scenesMotion } from "@/lib/motion/scenes";

/**
 * Orquestra o motion (GSAP + ScrollTrigger). Renderiza nada; o conteúdo é visível por padrão no CSS
 * e o JS só esconde o que com certeza vai animar. Cleanup: gsap.context.revert + ScrollTrigger.kill.
 */
export function Motion() {
  useEffect(() => {
    let cancelled = false;
    let destroy: (() => void) | undefined;

    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const handle = createKit(gsap, ScrollTrigger, readEnv());
      handle.kit.run(() => {
        heroMotion(handle.kit);
        revealsMotion(handle.kit);
        scenesMotion(handle.kit);
      });
      handle.start();
      destroy = handle.destroy;
    })();

    return () => {
      cancelled = true;
      destroy?.();
    };
  }, []);

  return null;
}
