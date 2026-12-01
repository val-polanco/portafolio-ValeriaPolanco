import { Download } from "lucide-react";
import Navbar, { LinkedInLink } from "./components/Navbar";
import Hero from "./components/Hero";
import TechMarquee from "./components/TechMarquee";
import Projects from "./components/Projects";
import "./App.css";

const skills = [
  ["Diseño e interacción", "Figma, Framer, investigación UX y evaluación heurística"],
  ["Desarrollo web", "React.js, HTML5, CSS3, JavaScript, Node.js, MySQL y Python"],
  ["3D y medios audiovisuales", "Blender, Unity, Premiere Pro, After Effects y Photoshop"],
];

function App() {
  return (
    <>
      <Navbar />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <Projects />
        <TechMarquee />
        <section className="about shell" id="experiencia" aria-labelledby="about-title">
          <div>
            <h2 id="about-title">Sobre mí</h2>
            <p className="about-location">Cali / Yumbo, Colombia<br />Modalidad híbrida o remota</p>
          </div>
          <div className="about-copy">
            <p>Estudio Ingeniería Multimedia en la Universidad Autónoma de Occidente (UAO). Trabajo entre el diseño UX/UI, el desarrollo frontend, el modelado 3D y la producción audiovisual.</p>
            <p>Transformo ideas complejas en aplicaciones web interactivas, sistemas centrados en el usuario y narrativas audiovisuales.</p>
            <dl className="about-facts">
              <div><dt>Formación</dt><dd>Ingeniería Multimedia, 9.º semestre</dd></div>
              <div><dt>Inglés</dt><dd>B2/C1, Duolingo 129</dd></div>
              <div><dt>Seguridad digital</dt><dd>MinTIC 2026</dd></div>
            </dl>
          </div>
        </section>
        <section className="skills shell" id="habilidades" aria-labelledby="skills-title">
          <h2 id="skills-title">Habilidades</h2>
          <dl>
            {skills.map(([discipline, tools]) => (
              <div key={discipline}><dt>{discipline}</dt><dd>{tools}</dd></div>
            ))}
          </dl>
        </section>
      </main>
      <footer className="contact" id="contacto">
        <div className="shell contact-inner">
          <h2>Contacto</h2>
          <div className="contact-links">
            <LinkedInLink>Escribir por LinkedIn</LinkedInLink>
            <div>
              <a href="/Hoja-de-vida-Valeria_Polanco_2026_Oct.pdf" download aria-describedby="cv-note">
                Descargar CV <Download size={18} aria-hidden="true" />
              </a>
              <p id="cv-note">PDF pendiente de publicación</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
