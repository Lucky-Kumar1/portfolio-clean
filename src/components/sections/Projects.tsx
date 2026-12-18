import { projects } from "@/data/projects";
import { publicFileExists } from "@/lib/assets";
import SectionHead from "@/components/ui/SectionHead";
import ProjectCard from "@/components/sections/ProjectCard";

export default function Projects() {
  return (
    <section className="section" id="projects" aria-label="Featured projects">
      <div className="wrap">
        <SectionHead
          eyebrow="03 / Selected work"
          title={["Ideas made", "tangible."]}
          description="A selection of projects and experiments, from AI-powered products to full-stack web apps."
        />
        <div className="projects" data-stagger>
          {projects.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              index={i}
              screenshotSrc={publicFileExists(p.screenshot) ? (p.screenshot ?? null) : null}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
