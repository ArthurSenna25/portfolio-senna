import { EASE, type Kit } from "./kit";

/** Bloco B: nav, marquee, reveals (palavras, foto, seções), contadores, serviços, contato e loops. */
export function revealsMotion(k: Kit) {
  nav(k);
  marquee(k);
  about(k);
  sectionReveals(k);
  counters(k);
  services(k);
  contact(k);
  loops(k);
  magnets(k);
}

/** Nav: esconde descendo (>160 px), volta subindo. Só transform. */
function nav(k: Kit) {
  const { gsap, ST, env, q } = k;
  const el = q("[data-nav]");
  if (!el) return;
  let hidden = false;
  ST.create({
    start: 0,
    end: "max",
    onUpdate: (s) => {
      const menuOpen = !!document.getElementById("menu-movel");
      const hide = s.direction === 1 && scrollY > 160 && !menuOpen;
      if (hide === hidden) return;
      hidden = hide;
      gsap.to(el, { yPercent: hide ? -170 : 0, duration: env.reduced ? 0 : 0.35, ease: EASE.in, overwrite: true });
    },
  });
}

/** Faixa de stack: loop de 32 s, acelera até 5× com a velocidade do scroll, pausa fora da tela. */
function marquee(k: Kit) {
  const { gsap, ST, env, qa } = k;
  if (env.reduced) return;
  for (const track of qa("[data-marquee-track]")) {
    const loop = gsap.to(track, { xPercent: -50, duration: 32, ease: "none", repeat: -1 });
    ST.create({
      trigger: track,
      start: "top bottom",
      end: "bottom top",
      onToggle: (s) => void (s.isActive ? loop.resume() : loop.pause()),
      onUpdate: (s) => {
        const ts = gsap.utils.clamp(1, 5, Math.abs(s.getVelocity()) / 260);
        gsap.to(loop, {
          timeScale: ts,
          duration: 0.2,
          overwrite: true,
          onComplete: () => void gsap.to(loop, { timeScale: 1, duration: 1.2, ease: EASE.in }),
        });
      },
    });
  }
}

// Palavra "apagada": 0.5 mantém contraste AA (≥ 4,5:1) sobre o fundo; 0.15 reprovava.
const ABOUT_DIM = 0.5;

/** Sobre: palavras acendem por scrub; foto abre por clip-path (1×) com parallax leve. */
function about(k: Kit) {
  const { gsap, env, q, qa, inView, onceVisible, sure } = k;
  if (env.reduced) return;
  const words = qa("[data-about-word]");
  if (words.length) {
    gsap.fromTo(
      words,
      { opacity: ABOUT_DIM },
      {
        opacity: 1,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: { trigger: q("[data-about-text]") ?? words[0], start: "top 82%", end: "bottom 48%", scrub: 0.4 },
      },
    );
  }
  const photo = q("[data-about-photo]");
  if (!photo) return;
  if (!inView(photo, 1)) {
    gsap.set(photo, { clipPath: "inset(100% 0% 0% 0% round 22px)" });
    onceVisible(photo, () =>
      void sure(gsap.to(photo, { clipPath: "inset(0% 0% 0% 0% round 22px)", duration: 1.1, ease: EASE.io, clearProps: "clipPath" })),
    );
  }
  const img = q("[data-about-photo-img]");
  if (img) {
    gsap.fromTo(img, { y: -14 }, { y: 14, ease: "none", scrollTrigger: { trigger: photo, start: "top bottom", end: "bottom top", scrub: true } });
  }
}

/** Reveal genérico de seção: sobe e aparece uma vez. Só esconde o que está abaixo da dobra. */
function sectionReveals(k: Kit) {
  const { gsap, env, qa, inView, onceVisible, sure } = k;
  if (env.reduced) return;
  for (const el of qa("[data-reveal]")) {
    if (inView(el, 1)) continue;
    gsap.set(el, { opacity: 0, y: 28 });
    onceVisible(el, () =>
      void sure(gsap.to(el, { opacity: 1, y: 0, duration: 0.9, ease: EASE.in, clearProps: "opacity,transform" })),
    );
  }
}

/** Contadores: 0 → valor (1×). O valor final já está no markup; se já visível no load, fica o final. */
function counters(k: Kit) {
  const { gsap, env, qa, inView, onceVisible } = k;
  if (env.reduced) return;
  for (const el of qa("[data-count]")) {
    if (inView(el, 1)) continue;
    const to = parseFloat(el.dataset.count ?? "");
    if (Number.isNaN(to)) continue;
    const final = el.textContent ?? "";
    const fmt = (v: number) => (el.dataset.fmt === "pt" ? Math.round(v).toLocaleString("pt-BR") : String(Math.round(v)));
    onceVisible(el, () => {
      const o = { v: 0 };
      el.textContent = fmt(0);
      gsap.to(o, { v: to, duration: 1.4, ease: EASE.in, onUpdate: () => void (el.textContent = fmt(o.v)), onComplete: () => void (el.textContent = final) });
      k.later(() => void (el.textContent = final), 1600); // rAF pausado
    });
  }
}

/** Serviços: seção abre de cápsula para tela cheia (scrub, clip-path); linhas preenchem no hover/foco. */
function services(k: Kit) {
  const { gsap, env, q, qa, on } = k;
  const svc = q("[data-svc]");
  if (svc && !env.reduced) {
    const from = env.compact ? "inset(0% 5% 0% 5% round 48px)" : "inset(0% 14% 0% 14% round 999px)";
    gsap.fromTo(
      svc,
      { clipPath: from },
      {
        clipPath: "inset(0% 0% 0% 0% round 0px)",
        ease: "none",
        scrollTrigger: { trigger: svc, start: "top bottom", end: "top 12%", scrub: true },
      },
    );
  }
  if (!env.fine) return;
  for (const row of qa("[data-svc-row]")) {
    const fill = q("[data-svc-fill]", row);
    const arrow = q("[data-svc-arrow]", row);
    const d = env.reduced ? 0 : 0.3;
    const go = (open: boolean) => () => {
      gsap.to(fill, { scaleY: open ? 1 : 0, duration: d, ease: EASE.in, overwrite: true });
      gsap.to(arrow, { x: open ? 6 : 0, rotation: open ? -45 : 0, duration: d, ease: EASE.in, overwrite: true });
    };
    on(row, "mouseenter", go(true));
    on(row, "mouseleave", go(false));
    on(row, "focusin", go(true));
    on(row, "focusout", go(false));
  }
}

/** Contato: linhas do título sobem com máscara (só se abaixo da dobra). */
function contact(k: Kit) {
  const { gsap, env, qa, inView, onceVisible, sure } = k;
  const lines = qa("[data-contact-line]");
  const first = lines[0];
  if (!first || env.reduced || inView(first, 1)) return;
  gsap.set(lines, { yPercent: 105 });
  onceVisible(first, () =>
    void sure(gsap.to(lines, { yPercent: 0, duration: 0.9, stagger: 0.12, ease: EASE.in, clearProps: "transform" })),
  );
}

/** Loops: ponto de status, anel e brilho do CTA. Parados em reduced-motion. */
function loops(k: Kit) {
  const { gsap, env, qa } = k;
  if (env.reduced) return;
  const dots = qa("[data-status-dot]");
  if (dots.length) gsap.fromTo(dots, { scale: 1, opacity: 0.9 }, { scale: 2.4, opacity: 0, duration: 1.8, ease: "power2.out", repeat: -1 });
  const pulse = qa("[data-cta-pulse]");
  if (pulse.length) gsap.fromTo(pulse, { scale: 1, opacity: 0.55 }, { scale: 1.28, opacity: 0, duration: 2.8, ease: "power2.out", repeat: -1 });
  const shine = qa("[data-cta-shine]");
  if (shine.length) gsap.fromTo(shine, { xPercent: -160 }, { xPercent: 260, duration: 1.1, ease: EASE.io, repeat: -1, repeatDelay: 3.1 });
}

/** Magnetismo (ponteiro fino): chips do arsenal (×.3) e botão do WhatsApp (raio 170 px, ×.28). */
function magnets(k: Kit) {
  const { gsap, env, q, qa, on } = k;
  if (!env.fine || env.reduced) return;
  for (const el of qa("[data-magnet]")) {
    const mx = gsap.quickTo(el, "x", { duration: 0.4, ease: EASE.in });
    const my = gsap.quickTo(el, "y", { duration: 0.4, ease: EASE.in });
    on(el, "pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const p = e as PointerEvent;
      mx((p.clientX - r.left - r.width / 2) * 0.3);
      my((p.clientY - r.top - r.height / 2) * 0.3);
    });
    on(el, "pointerleave", () => (mx(0), my(0)));
  }
  const cta = q("[data-cta-magnet]");
  if (!cta) return;
  const cx = gsap.quickTo(cta, "x", { duration: 0.5, ease: EASE.in });
  const cy = gsap.quickTo(cta, "y", { duration: 0.5, ease: EASE.in });
  on(window, "pointermove", (e) => {
    const p = e as PointerEvent;
    const r = cta.getBoundingClientRect();
    const dx = p.clientX - (r.left + r.width / 2);
    const dy = p.clientY - (r.top + r.height / 2);
    const near = Math.abs(dx) < 170 + r.width / 2 && Math.abs(dy) < 170 + r.height / 2;
    cx(near ? dx * 0.28 : 0);
    cy(near ? dy * 0.28 : 0);
  }, { passive: true });
}
