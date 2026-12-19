import { useEffect, useRef } from 'react';
import './Marcos.css';

// Marcos para mostrar capturas: celular, ventana de navegador y monitor.
// También el lugar reservado para las fotos que todavía no están.

/** Celular con una captura en pantalla. Con `desplazar`, la captura (una invitación completa) baja sola. */
export function Telefono({ src, alt, className = '', desplazar = false, style }) {
  const pantallaRef = useRef(null);
  const imgRef = useRef(null);
  useDesplazamiento(desplazar, pantallaRef, imgRef);
  return (
    <div className={`tel${desplazar ? ' tel--desplazar' : ''} ${className}`} style={style}>
      <div className="tel__pantalla" ref={pantallaRef}>
        <img ref={imgRef} src={src} alt={alt} loading="lazy" decoding="async" />
      </div>
      <span className="tel__isla" aria-hidden="true" />
    </div>
  );
}

/**
 * Igual que la vista previa de /templates en Festejá: la invitación baja a velocidad
 * constante, al llegar al final vuelve arriba y empieza de nuevo. Con la rueda del mouse
 * o el dedo se puede recorrer a mano; el avance automático se pausa 3 segundos.
 */
function useDesplazamiento(activo, pantallaRef, imgRef) {
  useEffect(() => {
    const pantalla = pantallaRef.current;
    const img = imgRef.current;
    if (!activo || !pantalla || !img) return;

    const VELOCIDAD = 0.04;   // px por milisegundo
    const PAUSA_MS = 3000;
    const s = { y: 0, objetivo: 0, retomarEn: 0, ultimoToqueY: 0 };
    const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let visible = false;
    let anim;
    let anterior = null;

    const maxY = () => Math.max(0, img.offsetHeight - pantalla.clientHeight);
    const aplicar = () => {
      const y = Math.max(0, Math.min(s.y, maxY()));
      img.style.transform = `translateY(${-y}px)`;
    };

    const ciclo = (ahora) => {
      if (anterior === null) anterior = ahora;
      const dt = Math.min(ahora - anterior, 50);
      anterior = ahora;
      if (visible && !sinMovimiento && ahora >= s.retomarEn) {
        s.objetivo += VELOCIDAD * dt;
        if (s.objetivo > maxY() + 200) { s.objetivo = 0; s.y = 0; }
      }
      s.y += (s.objetivo - s.y) * 0.15;
      aplicar();
      anim = requestAnimationFrame(ciclo);
    };

    const alGirar = (e) => {
      e.preventDefault();
      s.objetivo = Math.max(0, Math.min(s.objetivo + e.deltaY, maxY()));
      s.retomarEn = performance.now() + PAUSA_MS;
    };
    const alTocar = (e) => { s.ultimoToqueY = e.touches[0].clientY; };
    const alArrastrar = (e) => {
      e.preventDefault();
      const dy = s.ultimoToqueY - e.touches[0].clientY;
      s.ultimoToqueY = e.touches[0].clientY;
      s.objetivo = Math.max(0, Math.min(s.objetivo + dy, maxY()));
      s.retomarEn = performance.now() + PAUSA_MS;
    };

    // Solo avanza mientras el celular está en pantalla
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(pantalla);
    pantalla.addEventListener('wheel', alGirar, { passive: false });
    pantalla.addEventListener('touchstart', alTocar, { passive: true });
    pantalla.addEventListener('touchmove', alArrastrar, { passive: false });
    anim = requestAnimationFrame(ciclo);

    return () => {
      cancelAnimationFrame(anim);
      io.disconnect();
      pantalla.removeEventListener('wheel', alGirar);
      pantalla.removeEventListener('touchstart', alTocar);
      pantalla.removeEventListener('touchmove', alArrastrar);
    };
  }, [activo, pantallaRef, imgRef]);
}

/** Ventana de navegador con barra y dirección. */
export function Navegador({ src, alt, url = 'festeja.com.ar', className = '' }) {
  return (
    <div className={`navegador ${className}`}>
      <div className="navegador__barra" aria-hidden="true">
        <span /><span /><span />
        <p className="navegador__url">{url}</p>
      </div>
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    </div>
  );
}

/** Monitor de escritorio con pie. */
export function Monitor({ src, alt, url, video, portada }) {
  return (
    <div className="monitor">
      <div className="monitor__marco">
        {video
          ? <PantallaVideo src={video} portada={portada} titulo={alt} />
          : <Navegador src={src} alt={alt} url={url} className="navegador--en-monitor" />}
      </div>
      <div className="monitor__cuello" aria-hidden="true" />
      <div className="monitor__base" aria-hidden="true" />
    </div>
  );
}

/**
 * Video que ocupa toda la pantalla del monitor, con los controles del navegador.
 * No arranca solo: se reproduce cuando la persona le da play. `portada` es la imagen
 * que se ve antes de reproducirlo.
 */
function PantallaVideo({ src, portada, titulo }) {
  return (
    <div className="pantalla-video">
      <video src={src} poster={portada} controls playsInline preload="none" aria-label={titulo} />
    </div>
  );
}

/**
 * Lugar para una foto que todavía no existe.
 * Cuando la tengas: importala arriba del archivo de la página y pasala como `src`.
 */
export function FotoPendiente({ src, alt, titulo, detalle, ratio = '16 / 9', tono = 'claro', className = '' }) {
  if (src) {
    return (
      <figure className={`foto ${className}`} style={{ aspectRatio: ratio }}>
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      </figure>
    );
  }
  return (
    <figure className={`foto foto--pendiente foto--${tono} ${className}`} style={{ aspectRatio: ratio }}>
      <svg viewBox="0 0 48 48" aria-hidden="true">
        <rect x="5" y="13" width="38" height="27" rx="5" />
        <path d="M17 13l3-5h8l3 5" />
        <circle cx="24" cy="26.5" r="7.5" />
        <circle cx="36" cy="19" r="1.4" className="relleno" />
      </svg>
      <figcaption>
        <strong>Foto pendiente</strong>
        <span>{titulo}</span>
        {detalle && <small>{detalle}</small>}
      </figcaption>
    </figure>
  );
}
