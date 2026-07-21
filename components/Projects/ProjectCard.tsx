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
      className="block overflow-hidden rounded-xl bg-neutral-900 transition hover:-translate-y-1"
    >
      <img
        src={project.image}
        alt={`${project.title} screenshot`}
        className="h-40 w-full object-cover"
      />
      <div className="p-5">
        <h3 className="mb-1 font-medium">{project.title}</h3>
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
