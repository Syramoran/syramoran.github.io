import { Link } from 'react-router-dom';
import Nav from '../components/Nav/Nav.jsx';
import TresTelefonos from '../components/CasoFesteja/TresTelefonos.jsx';
import './Trabajos.css';

// Proyectos de la página. Cada uno abre su caso de estudio.
// Para sumar otro: agregá un objeto con su portada (componente o imagen) y su ruta.
const PROYECTOS = [
  {
    ruta: '/trabajos/festeja',
    titulo: 'Festejá',
    bajada: 'Plataforma web para crear y compartir invitaciones digitales personalizadas.',
    etiquetas: ['Producto', 'UX', 'Full stack'],
    anio: '2026',
    portada: <TresTelefonos className="trabajo__telefonos" />,
  },
];

export default function Trabajos() {
  return (
    <main className="trabajos">
      <Nav />
      <div className="trabajos__contenido">
        <h1>Trabajos</h1>
        <ul className="trabajos__lista">
          {PROYECTOS.map(p => (
            <li key={p.ruta}>
              <Link to={p.ruta} viewTransition className="trabajo"
                onClick={() => { document.documentElement.dataset.navDir = 'forward'; }}>
                <div className="trabajo__portada" aria-hidden="true">{p.portada}</div>
                <div className="trabajo__texto">
                  <p className="trabajo__meta">{p.etiquetas.join(' · ')} <span>{p.anio}</span></p>
                  <h2>{p.titulo}</h2>
                  <p className="trabajo__bajada">{p.bajada}</p>
                  <span className="trabajo__ver">Ver caso de estudio <span aria-hidden="true">→</span></span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
