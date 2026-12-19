import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Telefono, Navegador, Monitor, FotoPendiente } from '../components/CasoFesteja/Marcos.jsx';
import {
  IconoModulo, Reproductor, QrDecorativo, Documentos,
} from '../components/CasoFesteja/Ilustraciones.jsx';
import TresTelefonos from '../components/CasoFesteja/TresTelefonos.jsx';
import Malla from '../components/Malla/Malla.jsx';

import videoPresentacion from '../assets/festeja/video/festeja-presentacion.mp4';
import videoPortada from '../assets/festeja/video/festeja-presentacion-portada.webp';
import modRsvp from '../assets/festeja/mod-rsvp.webp';
import modCuenta from '../assets/festeja/mod-cuenta.webp';
import modLugares from '../assets/festeja/mod-lugares.webp';
import modInfo from '../assets/festeja/mod-info.webp';
import galeria from '../assets/festeja/galeria.webp';
import v1Clases from '../assets/festeja/v1-clases.webp';
import v1Er from '../assets/festeja/v1-er.webp';
import v1Pedido from '../assets/festeja/v1-pedido.webp';
import v1Invitado from '../assets/festeja/v1-invitado.webp';
import bodaClasica from '../assets/festeja/inv-boda-clasica.webp';
import bodaModerna from '../assets/festeja/inv-boda-moderna.webp';
import bodaRustica from '../assets/festeja/inv-boda-rustica.webp';
import quincePrincesa from '../assets/festeja/inv-quince-princesa.webp';
import quinceElegante from '../assets/festeja/inv-quince-elegante.webp';
import quinceModerna from '../assets/festeja/inv-quince-moderna.webp';
import cumpleFestivo from '../assets/festeja/inv-cumple-festivo.webp';
import cumpleElegante from '../assets/festeja/inv-cumple-elegante.webp';
import cumpleInfantil from '../assets/festeja/inv-cumple-infantil.webp';
import wizDiseno from '../assets/festeja/wiz-diseno.webp';
import wizEvento from '../assets/festeja/wiz-evento.webp';
import wizExtras from '../assets/festeja/wiz-extras.webp';
import asistentes from '../assets/festeja/asistentes.webp';
import asistentesMovil from '../assets/festeja/asistentes-m.webp';
import './CasoFesteja.css';

// ─── Fotos que faltan ────────────────────────────────────────────────────────
// Cuando tengas cada foto: guardala en src/assets/festeja/fotos/, importala acá
// (por ejemplo `import fotoDocs from '../assets/festeja/fotos/documentacion.jpg'`)
// y reemplazá el null por la variable. El lugar reservado se cambia solo por la foto.
const FOTOS = {
  documentacion: null,   // papeles impresos con la documentación
  figmaTemplates: null,  // exploración de las templates en Figma
  figmaWizard: null,     // exploración del wizard en Figma
  syra: null,            // vos con Festejá
};

// ─── Contenido ───────────────────────────────────────────────────────────────
// Recortes de los primeros modelados (diagramas de la documentación v1)
const PRIMERAS_VERSIONES = [
  { src: v1Er, alt: 'Primer diagrama entidad-relación' },
  { src: v1Pedido, alt: 'Diagrama de actividad del pedido del anfitrión' },
  { src: v1Clases, alt: 'Primer diagrama de clases' },
  { src: v1Invitado, alt: 'Diagrama de actividad de la experiencia del invitado' },
];

const MODULOS = [
  { tipo: 'confirmacion', nombre: 'Confirmación de asistencia', texto: 'Cada invitado o familia confirma desde su propio link.', imagen: modRsvp },
  { tipo: 'galeria', nombre: 'Galería compartida', texto: 'Los invitados suben sus fotos escaneando un QR.', imagen: galeria, qr: true },
  { tipo: 'musica', nombre: 'Música', texto: 'La canción elegida suena mientras se recorre la invitación.', ilustracion: true },
  { tipo: 'cuenta', nombre: 'Cuenta regresiva', texto: 'Días, horas y minutos hasta el evento.', imagen: modCuenta },
  { tipo: 'mapa', nombre: 'Mapas', texto: 'Cada lugar con su horario y un botón para abrirlo en Maps.', imagen: modLugares },
  { tipo: 'calendario', nombre: 'Acceso al calendario', texto: 'Agendar el evento con un toque.', imagen: modInfo },
];

const TEMPLATES = [
  { categoria: 'Bodas', clase: 'bodas', items: [[bodaClasica, 'Clásica'], [bodaModerna, 'Moderna'], [bodaRustica, 'Rústica']] },
  { categoria: 'Quinceañeras', clase: 'quince', items: [[quincePrincesa, 'Princesa'], [quinceElegante, 'Elegante'], [quinceModerna, 'Moderna']] },
  { categoria: 'Cumpleaños', clase: 'cumple', items: [[cumpleFestivo, 'Festivo'], [cumpleElegante, 'Elegante'], [cumpleInfantil, 'Infantil']] },
];

const STACK = [
  { capa: 'Frontend', tec: 'React y Tailwind CSS', nota: 'Interfaz responsive y pocas dependencias externas.' },
  { capa: 'Backend', tec: 'NestJS', nota: 'API, reglas del negocio y tareas programadas.' },
  { capa: 'Base de datos', tec: 'PostgreSQL', nota: 'Cada invitación con sus datos, configuración y módulos.' },
  { capa: 'Infraestructura', tec: 'Vercel y Railway', nota: 'Frontend en Vercel, backend en Railway.' },
  { capa: 'Archivos', tec: 'Cloudflare R2', nota: 'Imágenes y música en buckets.' },
];

// Fondo de la portada para la malla: el mismo degradé champán de antes, con granulado.
// Se genera una sola vez y se reutiliza al volver a la página.
let texturaPortada;
function getTexturaPortada() {
  if (texturaPortada) return texturaPortada;
  const ancho = 1600, alto = 1000;
  const canvas = document.createElement('canvas');
  canvas.width = ancho;
  canvas.height = alto;
  const ctx = canvas.getContext('2d');

  // linear-gradient(160deg, #f3e3cf, #ead2b5)
  const lineal = ctx.createLinearGradient(ancho * 0.33, 0, ancho * 0.67, alto);
  lineal.addColorStop(0, '#f3e3cf');
  lineal.addColorStop(1, '#ead2b5');
  ctx.fillStyle = lineal;
  ctx.fillRect(0, 0, ancho, alto);

  // radial-gradient(rx ry at x y, color, transparent 70%)
  const mancha = (x, y, rx, ry, color) => {
    ctx.save();
    ctx.translate(x * ancho, y * alto);
    ctx.scale(rx * ancho, ry * alto);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, color);
    g.addColorStop(0.7, color + '00');
    ctx.fillStyle = g;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
  };
  mancha(0.10, 0.10, 0.5, 0.6, '#f6e4cd');
  mancha(0.78, 0.55, 0.6, 0.7, '#fff6ea');

  // Granulado monocromo, como en Conóceme
  const img = ctx.getImageData(0, 0, ancho, alto);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() + Math.random() - 1) * 14;
    d[i] += n; d[i + 1] += n; d[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
  return (texturaPortada = canvas);
}

// Aparece suave al entrar en pantalla
function useRevelar() {
  const raiz = useRef(null);
  useEffect(() => {
    const els = raiz.current?.querySelectorAll('[data-revelar]') ?? [];
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('is-visible')); return; }
    const io = new IntersectionObserver(entradas => {
      entradas.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-visible'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(e => io.observe(e));
    return () => io.disconnect();
  }, []);
  return raiz;
}

function Encabezado({ titulo, id }) {
  return (
    <header className="cs-encabezado" data-revelar>
      <h2 id={id}>{titulo}</h2>
    </header>
  );
}

export default function CasoFesteja() {
  const raiz = useRevelar();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <main className="cs" ref={raiz}>
      <nav className="cs-barra" aria-label="Volver">
        <Link to="/trabajos" viewTransition className="cs-barra__volver"
          onClick={() => { document.documentElement.dataset.navDir = 'back'; }}>
          <span aria-hidden="true">←</span> Trabajos
        </Link>
        <Link to="/" viewTransition className="cs-barra__marca" aria-label="Inicio"
          onClick={() => { document.documentElement.dataset.navDir = 'back'; }}>SM</Link>
      </nav>

      {/* ─── Portada ─────────────────────────────────────────────── */}
      <section className="cs-portada" aria-labelledby="cs-titulo">
        <Malla config={{ image: getTexturaPortada(), neon: '#b08660', dotVariation: 0.12 }} />
        <div className="cs-portada__texto">
          <h1 id="cs-titulo" className="cs-logo">festejá<span>.</span></h1>
          <p className="cs-portada__bajada">
            Una plataforma web para crear y compartir invitaciones digitales personalizadas.
          </p>
          <a className="cs-boton" href="https://festeja.com.ar" target="_blank" rel="noopener noreferrer">
            festeja.com.ar <span aria-hidden="true">↗</span>
          </a>
        </div>
        <TresTelefonos className="cs-portada__telefonos" />
      </section>

      {/* ─── Introducción ────────────────────────────────────────── */}
      <section className="cs-seccion cs-seccion--crema cs-intro" aria-label="Resumen del proyecto">
        <div className="cs-contenedor">
          <p className="cs-intro__lead" data-revelar>
            Festejá es un proyecto personal que dirigí de principio a fin. Nació de la idea de
            transformar un servicio que ya ofrecía en un producto digital más flexible,
            interactivo y escalable.
          </p>
        </div>
      </section>

      {/* ─── 01 El punto de partida ──────────────────────────────── */}
      <section className="cs-seccion cs-seccion--crema" aria-labelledby="cs-partida">
        <div className="cs-contenedor">
          <Encabezado titulo="El punto de partida" id="cs-partida" />
          <div className="cs-dos-columnas" data-revelar>
            <p className="cs-parrafo">
              Antes de Festejá, diseñaba y vendía invitaciones digitales en formato de video e
              imagen, las cuales tenían dos límites claros: no permitían interacción y cada una
              requería trabajo manual. Eso hacía difícil aumentar la producción.
            </p>
            <p className="cs-parrafo">
              Empecé a imaginar otra forma de hacerlo: una plataforma donde cada persona pudiera
              elegir un diseño, sumar funcionalidades y obtener una invitación web pensada para su
              evento.
            </p>
          </div>
        </div>
      </section>

      <section className="cs-banda cs-banda--catalogo" aria-label="Video de presentación de Festejá en una computadora">
        <div className="cs-contenedor" data-revelar>
          <Monitor video={videoPresentacion} portada={videoPortada} alt="Video de presentación de Festejá" />
        </div>
      </section>

      {/* ─── 02 La idea ──────────────────────────────────────────── */}
      <section className="cs-seccion cs-seccion--vino" aria-labelledby="cs-idea">
        <div className="cs-contenedor">
          <Encabezado titulo="La idea" id="cs-idea" />
          <p className="cs-parrafo cs-parrafo--grande" data-revelar>
            La propuesta fue convertir una invitación estática en una pequeña experiencia digital.
            Además de presentar la información del evento, podía incorporar módulos interactivos.
          </p>

          <ol className="cs-modulos">
            {MODULOS.map((m, i) => (
              <li key={m.tipo} className={`cs-modulo cs-modulo--${m.tipo}`} data-revelar style={{ '--d': `${(i % 3) * 80}ms` }}>
                <div className="cs-modulo__visual">
                  {m.ilustracion ? <Reproductor /> : (
                    <img src={m.imagen} alt="" loading="lazy" decoding="async" />
                  )}
                  {m.qr && <QrDecorativo className="cs-modulo__qr" />}
                </div>
                <div className="cs-modulo__texto">
                  <span className="cs-modulo__icono"><IconoModulo tipo={m.tipo} /></span>
                  <div>
                    <h3>{m.nombre}</h3>
                    <p>{m.texto}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ─── 03 Investigación y planificación ────────────────────── */}
      <section className="cs-seccion cs-seccion--oscuro" aria-labelledby="cs-investigacion">
        <div className="cs-contenedor">
          <Encabezado titulo="Investigación y planificación del producto" id="cs-investigacion" />
          <div className="cs-dos-columnas">
            <p className="cs-parrafo" data-revelar>
              Antes de escribir código, trabajé sobre la viabilidad del negocio y el análisis de la
              competencia. Después traduje esa investigación en documentación concreta: modelo de
              negocio, especificación de requerimientos (SRS), flujos de usuario, modelado de datos,
              diseño de API y diagramas de arquitectura.
            </p>
            <div data-revelar><Documentos /></div>
          </div>

          <FotoPendiente
            src={FOTOS.documentacion}
            alt="Documentación de Festejá impresa sobre la mesa"
            titulo="Papeles impresos con la documentación"
            detalle="Ideal: vista cenital, luz natural, hojas un poco desordenadas."
            ratio="21 / 9"
            tono="oscuro"
            className="cs-foto-ancha"
          />

          <p className="cs-parrafo cs-parrafo--solo" data-revelar>
            Durante esa etapa aparecieron muchas ideas. El desafío fue priorizar: definir qué era
            indispensable para validar el producto y qué podía esperar a futuras versiones.
            Organicé la solución alrededor de una entidad central —la invitación— y diseñé desde
            ahí sus datos, módulos, usuarios y procesos.
          </p>

          <figure className="cs-collage" data-revelar>
            <div className="cs-collage__hojas" aria-hidden="true">
              {PRIMERAS_VERSIONES.map((h, i) => (
                <img key={h.alt} src={h.src} alt="" loading="lazy" decoding="async" className={`cs-collage__hoja cs-collage__hoja--${i + 1}`} />
              ))}
            </div>
            <figcaption>
              <span>Primeras versiones</span>
              Los primeros modelados: diagramas de clases, entidad-relación y flujos de actividad.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ─── 04 Diseño de las invitaciones ───────────────────────── */}
      <section className="cs-seccion cs-seccion--champan" aria-labelledby="cs-diseno">
        <div className="cs-contenedor">
          <Encabezado titulo="Diseño de las invitaciones" id="cs-diseno" />
          <p className="cs-parrafo cs-parrafo--solo" data-revelar>
            La identidad visual de cada invitación era una parte esencial del producto. Junto a la
            Product Designer <strong>Agostina Chiapino</strong>, desarrollamos nueve templates para
            bodas, quinceañeras y cumpleaños: tres propuestas por categoría, cada una con una
            estética, recursos gráficos e ilustraciones propias.
          </p>
          <FotoPendiente
            src={FOTOS.figmaTemplates}
            alt="Exploración de las templates en Figma"
            titulo="Exploración de las templates en Figma"
            detalle="Captura del lienzo con las variantes, paletas e ilustraciones."
            ratio="16 / 9"
            className="cs-foto-ancha"
          />
        </div>
      </section>

      <section className="cs-templates" aria-label="Las nueve templates">
        {TEMPLATES.map(fila => (
          <div key={fila.categoria} className={`cs-templates__fila cs-templates__fila--${fila.clase}`}>
            <h3 data-revelar>{fila.categoria}</h3>
            <ul>
              {fila.items.map(([src, nombre], i) => (
                <li key={nombre} data-revelar style={{ '--d': `${i * 90}ms` }}>
                  <Telefono desplazar src={src} alt={`Invitación completa, template ${fila.categoria.toLowerCase()} ${nombre.toLowerCase()}`} />
                  <span>{nombre}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* ─── 05 Experiencia de usuario ───────────────────────────── */}
      <section className="cs-seccion cs-seccion--crema" aria-labelledby="cs-ux">
        <div className="cs-contenedor">
          <Encabezado titulo="Experiencia de usuario: simplificar el proceso" id="cs-ux" />
          <div className="cs-dos-columnas">
            <p className="cs-parrafo" data-revelar>
              También trabajé junto a Agostina en la experiencia y la interfaz del wizard de
              creación. Revisamos el recorrido desde la primera versión del MVP y fuimos
              simplificando pasos, reorganizando decisiones y eliminando fricciones innecesarias.
            </p>
            <FotoPendiente
              src={FOTOS.figmaWizard}
              alt="Exploración del wizard en Figma"
              titulo="Exploración del wizard en Figma"
              detalle="Flujos o pantallas comparadas (antes / después)."
              ratio="4 / 3"
            />
          </div>

          <div className="cs-wizard" data-revelar>
            <Navegador src={wizDiseno} alt="Wizard de Festejá, paso 1: elegir el tipo de evento y el diseño, con vista previa en vivo" url="festeja.com.ar/client/create-invitation" />
            <p className="cs-wizard__texto">
              Buscábamos que elegir una invitación y configurar sus opciones fuera un proceso claro,
              visual y fácil de completar, incluso para personas sin conocimientos técnicos.
            </p>
          </div>
          <div className="cs-wizard-pasos">
            <figure data-revelar>
              <Navegador src={wizEvento} alt="Paso 2: datos del evento" url="Paso 2 · Datos del evento" />
            </figure>
            <figure data-revelar style={{ '--d': '120ms' }}>
              <Navegador src={wizExtras} alt="Paso 3: extras con precio, como la confirmación de asistencia" url="Paso 3 · Extras" />
            </figure>
          </div>

        </div>
      </section>

      {/* ─── 06 Desarrollo y arquitectura ────────────────────────── */}
      <section className="cs-seccion cs-seccion--oscuro" aria-labelledby="cs-dev">
        <div className="cs-contenedor">
          <Encabezado titulo="Desarrollo y arquitectura" id="cs-dev" />
          <p className="cs-parrafo cs-parrafo--grande" data-revelar>
            Me encargué del desarrollo full stack y de las decisiones técnicas de la plataforma.
          </p>
          <ul className="cs-stack">
            {STACK.map((s, i) => (
              <li key={s.capa} data-revelar style={{ '--d': `${i * 70}ms` }}>
                <span className="cs-stack__capa">{s.capa}</span>
                <strong>{s.tec}</strong>
                <span className="cs-stack__nota">{s.nota}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ─── 07 Lanzamiento ──────────────────────────────────────── */}
      <section className="cs-seccion cs-seccion--crema" aria-labelledby="cs-lanzamiento">
        <div className="cs-contenedor">
          <Encabezado titulo="Lanzamiento, aprendizaje e iteración" id="cs-lanzamiento" />
          <div className="cs-lanzamiento">
            <div className="cs-dato" data-revelar>
              <span className="cs-dato__numero">1<sup>ª</sup></span>
              <span className="cs-dato__texto">semana en producción: primer cliente real</span>
            </div>
            <p className="cs-parrafo" data-revelar>
              Festejá salió a producción y, durante la primera semana, consiguió su primer cliente
              real. Ese primer pedido fue importante no solo como validación comercial: también trajo
              necesidades concretas que ayudaron a evolucionar el producto.
            </p>
          </div>

          <div className="cs-panel" data-revelar>
            <Navegador src={asistentes} alt="Panel de invitados: confirmados, invitados individuales con acompañante y grupos por familia" url="festeja.com.ar/…/asistentes" />
            <Telefono src={asistentesMovil} alt="Panel de invitados en el celular" className="cs-panel__movil" />
          </div>

          <div className="cs-dos-columnas cs-dos-columnas--centro">
            <p className="cs-parrafo" data-revelar>
              A partir de ese uso incorporé nuevas funcionalidades, como la posibilidad de organizar
              invitados por familia y permitir que cada invitado agregara un acompañante. También sumé
              backups diarios de la base de datos y continué trabajando en mejoras y mantenimiento.
            </p>
            <ul className="cs-mejoras" data-revelar>
              <li><span>+</span>Invitados por familia</li>
              <li><span>+</span>Acompañante por invitado</li>
              <li><span>+</span>Backups diarios</li>
              <li><span>+</span>Mejoras y mantenimiento</li>
            </ul>
          </div>
        </div>
      </section>

      {/* ─── 08 Cierre ───────────────────────────────────────────── */}
      <section className="cs-seccion cs-seccion--vino cs-cierre" aria-labelledby="cs-significo">
        <div className="cs-contenedor cs-cierre__grilla">
          <div>
            <Encabezado titulo="Lo que significó para mí" id="cs-significo" />
            <p className="cs-parrafo" data-revelar>
              Festejá me permitió recorrer el ciclo completo de un producto digital: detectar una
              necesidad, investigar, definir un negocio, diseñar una experiencia, modelar un sistema,
              desarrollarlo, lanzarlo y mejorarlo a partir de usuarios reales.
            </p>
            <p className="cs-parrafo" data-revelar>
              Pero también fue una decisión personal. Es un proyecto en el que creo profundamente y
              por el que decidí dejar mi trabajo anterior para apostar por construir algo propio. Más
              que un ejercicio técnico, Festejá es el proyecto que me impulsó a dar ese paso.
            </p>
          </div>
          <FotoPendiente
            src={FOTOS.syra}
            alt="Syra Moran con Festejá"
            titulo="Vos con Festejá"
            detalle="Vertical, con la invitación en el celular o la compu."
            ratio="4 / 5"
            tono="oscuro"
          />
        </div>
      </section>

      <footer className="cs-pie">
        <p className="cs-logo cs-logo--chico">festejá<span>.</span></p>
        <p>Gracias por recorrer el proyecto.</p>
        <div className="cs-pie__links">
          <a className="cs-boton" href="https://festeja.com.ar" target="_blank" rel="noopener noreferrer">
            Visitar festeja.com.ar <span aria-hidden="true">↗</span>
          </a>
          <Link className="cs-boton cs-boton--borde" to="/trabajos" viewTransition
            onClick={() => { document.documentElement.dataset.navDir = 'back'; }}>
            Volver a trabajos
          </Link>
        </div>
      </footer>
    </main>
  );
}
