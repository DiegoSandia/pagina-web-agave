'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from './icons';
import { isStandalone } from './PushOptIn';
import type { Video } from '@/lib/videos';

/**
 * Sección de video vertical. Arranca sola y en silencio cuando entra en
 * pantalla, y se pausa al salir: fuera de vista no gasta datos ni batería.
 *
 * Con preload="none" no se descarga nada hasta ese momento. Quien tiene
 * activado "reducir movimiento" se queda con el póster y el botón de play.
 */
export default function VideoSection({ video: v }: { video: Video }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [oculto, setOculto] = useState(false);

  useEffect(() => {
    if (v.soloFueraDeLaApp && isStandalone()) {
      setOculto(true);
      return;
    }

    const nodo = ref.current;
    if (!nodo) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const obs = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          // Algunos navegadores bloquean el autoplay: entonces queda el play.
          nodo.play().catch(() => {});
        } else {
          nodo.pause();
        }
      },
      { threshold: 0.4 },
    );
    obs.observe(nodo);
    return () => obs.disconnect();
  }, [v.soloFueraDeLaApp]);

  if (oculto) return null;

  return (
    <section id={v.id} className="section vid" aria-labelledby={`${v.id}-title`}>
      <div className="container vid-grid">
        <div className="vid-copy">
          <p className="eyebrow rv">{v.eyebrow}</p>
          <h2 id={`${v.id}-title`} className="h-xl rv">
            {v.titulo} {v.resalta && <span className="neon">{v.resalta}</span>}
          </h2>
          <p id={`${v.id}-desc`} className="lede rv">
            {v.lede}
          </p>
          <Link href={v.cta.href} className="btn btn-primary rv">
            {v.cta.texto}
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="vid-frame rv">
          <video
            ref={ref}
            src={v.src}
            poster={v.poster}
            aria-label={v.ariaLabel}
            aria-describedby={`${v.id}-desc`}
            muted
            loop
            playsInline
            controls
            preload="none"
          />
        </div>
      </div>
    </section>
  );
}
