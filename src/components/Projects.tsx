import { useEffect, useRef, useState } from "react";
import { projects, type Project, type ProjectCategory } from "../data/projects";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

type Filter = "all" | ProjectCategory;

const filters: { label: string; value: Filter }[] = [
  { label: "Todos", value: "all" },
  { label: "UX/UI & Desarrollo Web", value: "uxweb" },
  { label: "Audiovisual & Marketing", value: "media" },
  { label: "Modelado & Animación 3D", value: "3d" },
];

const compositions = [
  { layout: "cover", ids: ["solarium"] },
  { layout: "duo", ids: ["eyetrace", "uniflow"] },
  { layout: "spread", ids: ["agrored"] },
  { layout: "offset", ids: ["synapse", "rinconcito"] },
  { layout: "plates", ids: ["bancolombia", "arrendamientos", "pistons", "corto"] },
  { layout: "index", ids: ["blender_anim", "blender_cam", "farallones"] },
] as const;

function Projects() {
  const [filter, setFilter] = useState<Filter>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const visible = projects.filter((project) => filter === "all" || project.category === filter);
  const visibleById = new Map(visible.map((project) => [project.id, project]));

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!grid.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (!preference.matches) entry.target.classList.add("project-in-view");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.14 });
    grid.current.querySelectorAll(".project-card").forEach((project) => observer.observe(project));
    return () => observer.disconnect();
  }, [filter]);

  return (
    <section id="proyectos" className="projects shell" aria-labelledby="projects-title">
      <div className="projects-intro">
        <h2 id="projects-title">Proyectos</h2>
        <p>Diseño y desarrollo web, producción audiovisual y experimentación en 3D.</p>
      </div>
      <div className="filters" role="group" aria-label="Filtrar proyectos">
        {filters.map((item) => (
          <button key={item.value} type="button" onClick={() => setFilter(item.value)} aria-pressed={filter === item.value} aria-controls="project-grid">
            {item.label}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{visible.length} proyectos visibles</p>
      {visible.length === 0 && <p>No hay proyectos en esta categoría.</p>}
      <div className="project-grid" id="project-grid" ref={grid}>
        {compositions.map(({ layout, ids }) => {
          const entries = ids.map((id) => visibleById.get(id)).filter((project) => project !== undefined);
          if (!entries.length) return null;

          return (
            <div key={layout} className="project-composition" data-layout={layout}>
              {entries.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  compact={layout === "plates" || layout === "index"}
                  onClick={(trigger) => {
                    opener.current = trigger;
                    setSelectedProject(project);
                  }}
                />
              ))}
            </div>
          );
        })}
      </div>
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => {
            setSelectedProject(null);
            opener.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </section>
  );
}

export default Projects;
