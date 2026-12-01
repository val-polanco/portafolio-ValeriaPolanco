import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { Project } from "../data/projects";

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

function ProjectModal({ project, onClose }: ProjectModalProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  function close() {
    dialog.current?.close();
    onClose();
  }

  return (
    <dialog
      ref={dialog}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onCancel={(event) => { event.preventDefault(); close(); }}
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="dialog-body">
        <button type="button" className="dialog-close" onClick={close} aria-label="Cerrar proyecto">
          <X size={22} aria-hidden="true" />
        </button>
        <h2 id="project-dialog-title">{project.title}</h2>
        {project.sharedTitle && <p className="dialog-subtitle">Ficha conjunta de {project.sharedTitle}</p>}
        {project.period && <p className="dialog-period">{project.period}</p>}
        {project.subtitle && <p className="dialog-subtitle">{project.subtitle}</p>}
        {project.description && <p>{project.description}</p>}
        {!!project.tags?.length && (
          <ul className="project-tags" aria-label="Tecnologías y métodos">
            {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        )}
        {project.description ? (
          <p className="dialog-note">Capturas, proceso, demostración y repositorio pendientes de publicación.</p>
        ) : (
          <p className="dialog-note">Ficha del proyecto pendiente de completar.</p>
        )}
      </div>
    </dialog>
  );
}

export default ProjectModal;
