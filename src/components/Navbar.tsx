import { useEffect, useRef, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";



export function LinkedInLink({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <a className={className} href="https://www.linkedin.com/in/valeria-polanco23280811/" target="_blank" rel="noreferrer">
      {children} <ArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}

function Navbar() {
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    const marker = document.querySelector("#inicio");
    if (!marker || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      header.current?.toggleAttribute("data-scrolled", !entry.isIntersecting);
    }, { rootMargin: "-70px 0px -75% 0px" });
    observer.observe(marker);
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header" ref={header}>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <nav className="shell navigation" aria-label="Navegación principal">
        <a className="wordmark" href="#" aria-label="Valeria Polanco, inicio">Valeria<span>.</span>polanco</a>
        <div className="nav-links">
          <a href="#proyectos">Proyectos</a>
          <a href="#experiencia">Sobre mí</a>
          <a href="#habilidades">Habilidades</a>
          <a href="#contacto">Contacto</a>
        </div>
        <LinkedInLink className="nav-social">LinkedIn</LinkedInLink>
      </nav>
    </header>
  );
}

export default Navbar;
