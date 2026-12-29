import Nav from '../components/Nav/Nav.jsx';
import Malla from '../components/Malla/Malla.jsx';
import FotoGlobo from '../components/FotoGlobo/FotoGlobo.jsx';
import { texturaGranulada } from '../components/Malla/texturaGranulada.js';
import foto from '../assets/foto-syra-3.webp';
import './Conoceme.css';

// Color del fondo y de la malla de esta sección
const COLOR_FONDO = '#5a6e2b';

// Links de abajo del texto. Los que tienen `descarga` bajan un archivo en vez de abrir otra pestaña.
// El CV va en public/cv-tecnico.pdf (cuando lo tengas, ponelo ahí con ese nombre).
const LINKS = [
  { nombre: 'LinkedIn', url: 'https://www.linkedin.com/in/syramoran/' },
  { nombre: 'GitHub', url: 'https://github.com/syramoran' },
  { nombre: 'CV técnico', url: '/cv-tecnico.pdf', descarga: 'CV técnico - Syra Moran.pdf' },
];

// La textura se genera una sola vez y se reutiliza al volver a la página
let textura;
const getTextura = () => (textura ??= texturaGranulada(COLOR_FONDO));

export default function Conoceme() {
  return (
    <main className="conoceme" style={{ '--fondo': COLOR_FONDO }}>
      <Malla config={{ image: getTextura() }} />
      <Nav />

      <div className="conoceme__contenido">
        <FotoGlobo src={foto} alt="Retrato de Syra Moran" />

        <section className="conoceme__texto" aria-labelledby="conoceme-titulo">
          <h1 id="conoceme-titulo">Soy Syra,</h1>
          <p className="conoceme__bajada">
            Técnica en Desarrollo Web y Content Strategist. Hoy estudio Ingeniería
            Electrónica para crear soluciones tecnológicas integrales.
          </p>
          <p className="conoceme__bajada">
            Mi meta es crecer profesionalmente para apoyar y fomentar la participación
            de más mujeres en STEM.
          </p>

          <ul className="conoceme__links">
            {LINKS.map(l => (
              <li key={l.nombre}>
                {l.descarga ? (
                  <a href={l.url} download={l.descarga}>
                    {l.nombre} <span aria-hidden="true">↓</span>
                  </a>
                ) : (
                  <a href={l.url} target="_blank" rel="noopener noreferrer">
                    {l.nombre} <span aria-hidden="true">↗</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
