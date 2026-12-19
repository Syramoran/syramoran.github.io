import Nav from '../components/Nav/Nav.jsx';
import './Placeholder.css';

// Página provisoria hasta que existan los componentes de cada sección.
export default function Placeholder({ title }) {
  return (
    <main className="placeholder">
      <Nav />
      <div className="placeholder__body">
        <h1>{title}</h1>
        <p>Próximamente.</p>
      </div>
    </main>
  );
}
