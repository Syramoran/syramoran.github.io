import { useState } from 'react';
import Nav from '../components/Nav/Nav.jsx';
import Malla from '../components/Malla/Malla.jsx';
import { texturaGranulada } from '../components/Malla/texturaGranulada.js';
import './Contacto.css';

// Color del fondo y de la malla de esta sección
const COLOR_FONDO = '#6b1a2b';

// Número de WhatsApp en formato internacional, sin "+" ni espacios.
// En Argentina los celulares llevan un 9 después del 54: +54 9 343 508-3034.
const WHATSAPP = '5493435083034';
const CORREO = 'syramoran@gmail.com';
const LINKEDIN = 'https://www.linkedin.com/in/syramoran/';

// La textura se genera una sola vez y se reutiliza al volver a la página
let textura;
const getTextura = () => (textura ??= texturaGranulada(COLOR_FONDO));

export default function Contacto() {
  const [nombre, setNombre] = useState('');
  const [mensaje, setMensaje] = useState('');

  // Arma el texto y abre WhatsApp (app en el celu, WhatsApp Web en la compu)
  const enviar = e => {
    e.preventDefault();
    const texto = nombre.trim()
      ? `Hola Syra, soy ${nombre.trim()}. ${mensaje.trim()}`
      : `Hola Syra! ${mensaje.trim()}`;
    const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <main className="contacto" style={{ '--fondo': COLOR_FONDO }}>
      <Malla config={{ image: getTextura() }} />
      <Nav />

      <div className="contacto__contenido">
        <section className="contacto__panel" aria-labelledby="contacto-titulo">
          <h1 id="contacto-titulo">Hablemos,</h1>
          <p className="contacto__bajada">
            Contame tu idea o proyecto.
          </p>

          <form className="contacto__form" onSubmit={enviar}>
            <label className="contacto__campo">
              <span>Tu nombre</span>
              <input
                type="text"
                name="nombre"
                autoComplete="name"
                placeholder="¿Cómo te llamás?"
                value={nombre}
                onChange={e => setNombre(e.target.value)}
              />
            </label>

            <label className="contacto__campo">
              <span>Mensaje</span>
              <textarea
                name="mensaje"
                rows={4}
                required
                placeholder="Hola Syra, quería consultarte por…"
                value={mensaje}
                onChange={e => setMensaje(e.target.value)}
              />
            </label>

            <button type="submit" className="contacto__enviar">
              <IconoWhatsApp />
              Enviar por WhatsApp
            </button>
          </form>

          <div className="contacto__otros">
            <p>O escribime por</p>
            <ul>
              <li>
                <a href={`mailto:${CORREO}`} className="contacto__boton">
                  <IconoCorreo />
                  Correo
                </a>
              </li>
              <li>
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="contacto__boton">
                  <IconoLinkedIn />
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}

/* ---------- Íconos (SVG en línea, toman el color del texto) ---------- */
function IconoWhatsApp() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.15c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 4.54 0 8.24 3.7 8.24 8.24 0 4.54-3.69 8.24-8.23 8.24Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

function IconoCorreo() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3.5 6.5 8.5 6.5 8.5-6.5" />
    </svg>
  );
}

function IconoLinkedIn() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}
