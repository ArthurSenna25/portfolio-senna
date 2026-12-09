import { nav } from "@/lib/content";
import { AiFlow } from "@/components/ai/AiFlow";
import { About } from "@/components/about/About";
import { Numbers } from "@/components/numbers/Numbers";
import { Projects } from "@/components/projects/Projects";
import { Services } from "@/components/services/Services";
import { Arsenal } from "@/components/arsenal/Arsenal";
import { Contact } from "@/components/contact/Contact";
import { Footer } from "@/components/footer/Footer";
import { Journey } from "@/components/journey/Journey";
import { Hero } from "@/components/hero/Hero";
import { Nav } from "@/components/nav/Nav";
import { Loader } from "@/components/motion/Loader";
import { Motion } from "@/components/motion/Motion";
import { StackStrip } from "@/components/stack/StackStrip";

export default function Home() {
  return (
    <div className="relative min-h-screen">
      <a
        href="#conteudo"
        className="fixed top-3 left-3 z-200 -translate-y-[160%] rounded-full bg-ice px-[18px] py-[15px] text-[14px] leading-none font-semibold text-bg focus:translate-y-0"
      >
        {nav.skip}
      </a>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_18%,rgba(76,125,255,.16),rgba(76,125,255,0)_70%),radial-gradient(ellipse_50%_40%_at_85%_90%,rgba(98,230,255,.06),rgba(98,230,255,0)_70%),var(--color-bg)]"
      />
      <Loader />
      <Motion />
      <Nav />
      <main>
        <Hero />
        <StackStrip />
        <div id="conteudo" tabIndex={-1} className="relative z-1 outline-none">
          <About />
          <Numbers />
          <Services />
          <Projects />
          <AiFlow />
          <Journey />
          <Arsenal />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
}
