import { ArrowDown } from "lucide-react";

function Hero() {
  return (
    <section className="hero shell" id="inicio" aria-labelledby="hero-title">
      <div className="cover-copy">
        <h1 id="hero-title">Valeria<br />Polanco<span>.</span></h1>
        <p className="hero-intro">Diseño experiencias digitales que conectan diseño, tecnología e interacción.</p>
        <a className="project-link" href="#proyectos">
          Ver proyectos <ArrowDown size={17} aria-hidden="true" />
        </a>
      </div>
      <figure className="hero-art">
        <div className="portrait-composition">
          <div className="portrait-sheet" aria-hidden="true" />
          <div className="portrait-orbit" aria-hidden="true" />
          <div className="portrait-window">
            <img src="/perfil.jpg" alt="Retrato de Valeria Polanco" fetchPriority="high" />
          </div>
          <div className="portrait-tab" aria-hidden="true" />
        </div>
        <figcaption>
          <strong>Ingeniería Multimedia</strong>
          <span>UX/UI, Frontend, 3D y Multimedia</span>
        </figcaption>
      </figure>
    </section>
  );
}

export default Hero;
