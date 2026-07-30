import type { Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      data-reveal-card
      className="group relative block overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900/80 transition hover:-translate-y-1 hover:border-amber-500/40 hover:shadow-[0_0_40px_rgba(245,158,11,0.08)]"
    >
      <div className="relative h-40 overflow-hidden bg-neutral-800">
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent" />
        <span className="absolute bottom-3 right-3 font-mono text-[10px] tracking-widest text-amber-400/80 opacity-0 transition group-hover:opacity-100">
          OPEN ↗
        </span>
      </div>
      <div className="p-5">
        <h3 className="mb-1 font-medium transition group-hover:text-amber-400">
          {project.title}
        </h3>
        <p className="mb-3 text-sm text-neutral-400">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full bg-neutral-800 px-2 py-1 text-xs text-amber-400"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}
