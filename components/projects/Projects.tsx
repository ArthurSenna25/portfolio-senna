import { projects, projectsIntro } from "@/lib/content";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  return (
    <section id="projetos" className="relative pt-[clamp(96px,14svh,180px)] pb-[clamp(72px,10svh,140px)]">
      <Container>
        <Eyebrow className="mb-3">{projectsIntro.eyebrow}</Eyebrow>
        <div data-reveal="" className="mb-[clamp(36px,6svh,72px)] flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <h2 className="m-0 font-display text-[clamp(64px,12.5vw,204px)] leading-[.82] font-extrabold tracking-[-.055em]">
            {projectsIntro.title}
          </h2>
          <p className="m-0 max-w-[380px] text-[16px] leading-[1.55] text-soft">{projectsIntro.lead}</p>
        </div>
        <div className="flex flex-col gap-5 ncmp:gap-[16svh]">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} p={p} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
