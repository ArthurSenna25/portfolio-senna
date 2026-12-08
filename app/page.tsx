import { hero } from "@/lib/content";

// Fase 1: só a fundação. As seções entram na Fase 2.
export default function Home() {
  return (
    <main className="grid min-h-svh place-items-center p-6">
      <h1 className="font-display text-[clamp(64px,18vw,240px)] leading-[.8] font-extrabold tracking-[-0.045em]">
        {hero.name}
      </h1>
    </main>
  );
}
