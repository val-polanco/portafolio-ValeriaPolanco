import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "../data/projects";

interface ProjectCardProps {
  project: Project;
  compact: boolean;
  onClick: (trigger: HTMLButtonElement) => void;
}

function ProjectCard({ project, compact, onClick }: ProjectCardProps) {
  const [failedImage, setFailedImage] = useState<string>();
  const image = project.image?.src === failedImage ? undefined : project.image;
  const details = project.sharedTitle ? undefined : project;

  return (
    <article className="project-card" data-project={project.id} data-category={project.category}>
      <div className="project-media">
        {image ? (
          <img
            className="project-photo"
            src={image.src}
            alt={image.alt}
            loading="lazy"
            decoding="async"
            onError={() => setFailedImage(image.src)}
          />
        ) : (
          <>
            <div className="project-art" aria-hidden="true"><i /><i /><i /></div>
            <span className="project-placeholder">Visual provisional</span>
          </>
        )}
      </div>
      <div className="project-content">
        <div className="project-heading">
          <h3 id={`project-title-${project.id}`}>{project.title}</h3>
          <button
            type="button"
            className="project-trigger"
            onClick={(event) => onClick(event.currentTarget)}
            aria-haspopup="dialog"
            aria-labelledby={`project-title-${project.id}`}
          >
            <ArrowUpRight aria-hidden="true" />
          </button>
        </div>
        {(details?.subtitle || details?.period) && (
          <p className="project-meta">
            {details.subtitle && <span>{details.subtitle}</span>}
            {details.period && <span>{details.period}</span>}
          </p>
        )}
        {!compact && details?.description && <p className="project-description">{details.description}</p>}
        {!compact && !!details?.tags?.length && (
          <ul className="project-tags" aria-label="Tecnologías y métodos">
            {details.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
