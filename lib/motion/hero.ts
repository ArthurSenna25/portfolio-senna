import { EASE, type Kit } from "./kit";

// Só roda o loader se o JS chegou cedo; senão o failsafe de CSS já liberou a página e nada fica escondido.
const LOADER_MAX_START_MS = 1200;
const LOADER_FAILSAFE_MS = 1600;

/** Bloco A: loader "Oi." + entrada do hero (SENNA, textos, selo, chips, CTAs, avatar) + título descendo no scroll. */
export function heroMotion(k: Kit) {
  const { gsap, env, q, qa } = k;
  const hero = q("[data-hero]");
  if (!hero) return;
  const loader = q("[data-loader]");
  const letters = qa("[data-hero-letter]", hero);
  const inEls = qa("[data-hero-in]", hero);
  const chips = qa("[data-chip-lat]", hero);
  const avatar = q("[data-av-intro]", hero);

  const loaderLive = !!loader && loader.style.display !== "none" && getComputedStyle(loader).visibility !== "hidden";
  const play = !env.reduced && loaderLive && performance.now() < LOADER_MAX_START_MS;

  if (loader && !play) loader.style.display = "none";
  if (play && loader) {
    loader.setAttribute("data-js", ""); // desarma o failsafe de CSS: daqui em diante o JS conduz
    runLoader(k, loader, { letters, inEls: [...inEls, ...chips], avatar });
  }

  // Título desce 10% da viewport conforme o hero sai (scrub). Fica atrás do avatar, não toca o rosto.
  const title = q("[data-hero-title]", hero);
  if (title && !env.reduced) {
    gsap.to(title, {
      y: () => innerHeight * 0.1,
      ease: "none",
      scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
    });
  }
}

type Parts = { letters: HTMLElement[]; inEls: HTMLElement[]; avatar: HTMLElement | null };

function runLoader(k: Kit, loader: HTMLElement, p: Parts) {
  const { gsap, env, q, sure } = k;
  const word = q("[data-loader-word]", loader);
  const count = q("[data-loader-count]", loader);
  const dur = env.compact ? 0.8 : 1.0;

  // Estado inicial oculto: só agora, com o loader cobrindo a página e a animação garantida.
  gsap.set(p.letters, { yPercent: 108 });
  gsap.set(p.inEls, { opacity: 0, y: 18 });
  if (p.avatar) gsap.set(p.avatar, { opacity: 0, y: 40, scale: 0.92 });

  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    loader.style.display = "none";
    sure(enter(k, p));
  };

  const o = { v: 0 };
  gsap
    .timeline()
    .fromTo(word, { yPercent: 100 }, { yPercent: 0, duration: 0.45, ease: EASE.in }, 0)
    .to(o, { v: 100, duration: dur, ease: "power2.inOut", onUpdate: () => void (count && (count.textContent = String(Math.round(o.v)).padStart(3, "0"))) }, 0)
    .to(loader, { clipPath: "inset(0% 0% 100% 0%)", duration: 0.42, ease: EASE.io, onComplete: finish }, dur);

  // rAF pausado ou aba em segundo plano: o loader sai e o hero entra (a entrada tem o próprio `sure`).
  k.later(finish, LOADER_FAILSAFE_MS);
}

/** Entrada do hero: SENNA sobe, textos/selo/chips/CTAs sobem, avatar entra (único elástico). */
function enter(k: Kit, p: Parts) {
  const { gsap } = k;
  const clear = { clearProps: "transform,opacity" };
  const tl = gsap.timeline();
  tl.to(p.letters, { yPercent: 0, duration: 0.9, stagger: 0.06, ease: EASE.in, ...clear }, 0);
  tl.to(p.inEls, { opacity: 1, y: 0, duration: 0.8, stagger: 0.06, ease: EASE.in, ...clear }, 0.25);
  if (p.avatar) tl.to(p.avatar, { opacity: 1, y: 0, scale: 1, duration: 0.9, ease: "elastic.out(1, 0.7)", ...clear }, 0.15);
  return tl;
}
