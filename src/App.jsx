import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { ROUTES } from './routes.js';
import Inicio from './pages/Inicio.jsx';
import Conoceme from './pages/Conoceme.jsx';
import Trabajos from './pages/Trabajos.jsx';
import CasoFesteja from './pages/CasoFesteja.jsx';
import Contacto from './pages/Contacto.jsx';
import Placeholder from './pages/Placeholder.jsx';
import NotFound from './pages/NotFound.jsx';

// Páginas que ya existen. Las demás secciones del menú muestran una página provisoria:
// cuando hagas una, agregala acá.
const PAGINAS = {
  '/': <Inicio />,
  '/conoceme': <Conoceme />,
  '/trabajos': <Trabajos />,
  '/contacto': <Contacto />,
};

// Usamos createBrowserRouter (data router) porque es el que soporta
// las transiciones animadas entre páginas (prop `viewTransition` de los links).
const router = createBrowserRouter([
  ...ROUTES.map(r => ({
    path: r.path,
    element: PAGINAS[r.path] ?? <Placeholder title={r.label} />,
  })),
  // Casos de estudio: no figuran en el menú, se entra desde /trabajos
  { path: '/trabajos/festeja', element: <CasoFesteja /> },
  { path: '*', element: <NotFound /> },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
