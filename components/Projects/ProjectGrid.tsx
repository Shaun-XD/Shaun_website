import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectGrid() {
  return (
    <section id="projects" className="relative mx-auto max-w-5xl px-6 py-24">
      <div data-reveal-section>
        <div className="section-rule mb-4" />
        <div className="mb-10 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-2xl font-semibold">Projects</h2>
            <p className="mt-1 text-sm text-neutral-500">
              Builds at the intersection of flight, AI, and impact
            </p>
          </div>
          <span className="font-mono text-xs text-neutral-600">
            {String(projects.length).padStart(2, "0")} MISSIONS
          </span>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2" data-reveal-group>
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
