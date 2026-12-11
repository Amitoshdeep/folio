import { ArrowUpRight, Globe } from "lucide-react";
import { FaGithub } from "react-icons/fa";

type ProjectCardProps = {
  project: {
    name: string;
    description: string;
    technologies: string[];
    github?: string | null;
    website?: string | null;
  };
};

export default function ProjectCard({ project }: ProjectCardProps) {
  const linkClassName =
    "flex items-center gap-1.5 font-mono text-sm text-muted hover:text-foreground transition-colors";

  return (
    <article className="flex flex-col gap-3 border border-border p-5">
      <h3 className="text-lg font-medium">
        {project.name}
      </h3>

      <p className="text-muted leading-relaxed">
        {project.description}
      </p>

      <span className="font-mono text-sm text-muted/70">
        {project.technologies.join(" · ")}
      </span>

      {(project.github || project.website) && (
        <div className="flex flex-wrap items-center gap-5 pt-2">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClassName}
            >
              <FaGithub size={15} />
              Source code
              <ArrowUpRight size={13} />
            </a>
          )}

          {project.website && (
            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClassName}
            >
              <Globe size={15} />
              Website
              <ArrowUpRight size={13} />
            </a>
          )}
        </div>
      )}
    </article>
  );
}