import { Link } from 'react-router-dom';
import './Placeholder.css';

export default function NotFound() {
  return (
    <main className="placeholder">
      <div className="placeholder__body">
        <h1>404</h1>
        <p>Esta página no existe. <Link to="/" viewTransition>Volver al inicio</Link></p>
      </div>
    </main>
  );
}
