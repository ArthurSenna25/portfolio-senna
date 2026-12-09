import { CARD_STEP_M, CARD_TOP_M, EASE, type Kit } from "./kit";

/** Bloco C: Jornada (acende marcos e troca o ano) e escalonamento dos cards de projeto. */
export function scenesMotion(k: Kit) {
  journey(k);
  projectCards(k);
}

// Marco "apagado": 0.6 mantém contraste AA; 0.38 reprovava.
const DIM = 0.6;

function journey(k: Kit) {
  const { gsap, ST, env, q, qa, onceVisible } = k;
  const root = q("[data-journey]");
  if (!root) return;
  const items = qa("[data-journey-item]", root);
  const fill = q("[data-journey-fill]", root);
  const yearEl = q("[data-journey-year]", root);
  if (!items.length) return;

  const light = (el: HTMLElement, on: boolean) => {
    gsap.set(el, { opacity: on ? 1 : DIM });
    gsap.set(q("[data-journey-glow]", el), { opacity: on ? 1 : 0 });
  };

  if (env.pinOK) {
    // Palco fixo por CSS sticky; o progresso do scroll da seção decide o marco atual.
    let cur = -1;
    const setIdx = (idx: number) => {
      if (idx === cur) return;
      cur = idx;
      items.forEach((el, i) => light(el, i <= idx));
      const year = items[idx]?.dataset.year;
      if (!yearEl || !year) return;
      if (env.reduced) {
        yearEl.textContent = year;
        return;
      }
      gsap
        .timeline()
        .to(yearEl, { yPercent: -30, opacity: 0, duration: 0.16, ease: "power2.in" })
        .call(() => void (yearEl.textContent = year))
        .fromTo(yearEl, { yPercent: 30, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.3, ease: EASE.in });
    };
    const sync = (progress: number) => {
      if (fill) gsap.set(fill, { scaleY: progress });
      setIdx(Math.max(0, Math.min(items.length - 1, Math.floor(progress * items.length * 0.999))));
    };
    ST.create({
      trigger: root,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (s) => sync(s.progress),
      onRefresh: (s) => sync(s.progress),
    });
    return;
  }

  if (env.reduced) return; // tudo aceso por padrão
  // Lista estática: cada marco acende ao entrar na tela; a linha desenha por scrub.
  for (const el of items) {
    if (k.inView(el, 1)) continue; // visível no load: já aceso
    light(el, false);
    onceVisible(el, () => light(el, true));
  }
  if (fill) {
    gsap.fromTo(
      fill,
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: { trigger: q("[data-journey-list]", root) ?? root, start: "top 70%", end: "bottom 70%", scrub: true },
      },
    );
  }
}

/** Altura útil mínima de respiro abaixo de um card empilhado no compacto (px). */
const STACK_GAP = 8;
const isStacked = (el: HTMLElement) => getComputedStyle(el).position === "sticky";

/**
 * Pilha sticky: o card anterior encolhe (.94) e escurece quando o próximo chega.
 * ≥ 1000 px o sticky é CSS puro; no compacto ele só liga (data-stack) nos cards que cabem na tela —
 * card mais alto que a viewport rola normalmente. Com reduced-motion empilha sem encolher.
 */
function projectCards(k: Kit) {
  const { gsap, ST, env, q, qa } = k;
  const cards = qa("[data-card]");
  const mark = () => {
    const compact = matchMedia("(max-width: 999px), (max-aspect-ratio: 11/10)").matches;
    cards.forEach((card, i) => {
      const top = CARD_TOP_M + i * CARD_STEP_M;
      const fits = card.offsetHeight + top + STACK_GAP <= innerHeight;
      card.toggleAttribute("data-stack", compact && fits);
    });
  };
  mark();
  const onInit = () => mark();
  ST.addEventListener("refreshInit", onInit);
  k.cleanup(() => ST.removeEventListener("refreshInit", onInit));
  if (env.reduced) return;
  cards.forEach((card, i) => {
    const prev = cards[i - 1];
    if (!prev) return;
    const shade = q("[data-card-shade]", prev);
    // Só o anterior precisa estar fixo; o próximo pode ser alto demais para fixar e ainda assim passar por cima.
    const prevStuck = () => isStacked(prev);
    const topOf = () => parseFloat(getComputedStyle(isStacked(card) ? card : prev).top) || 0;
    const trigger = {
      trigger: card,
      start: "top bottom",
      end: () => `top ${topOf()}px`,
      scrub: true,
      invalidateOnRefresh: true,
    };
    gsap.to(prev, { scale: () => (prevStuck() ? 0.94 : 1), ease: "none", scrollTrigger: trigger });
    if (shade) gsap.to(shade, { opacity: () => (prevStuck() ? 0.6 : 0), ease: "none", scrollTrigger: { ...trigger } });
  });
}
