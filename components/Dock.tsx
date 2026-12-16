'use client';

import { useEffect, useState } from 'react';
import { trackEvent as track } from '@/lib/analytics';
import { BRANCHES, SITE, directionsUrl } from '@/lib/site';
import { getOrigin } from '@/lib/origin';
import ReserveModal, { openReserve } from './ReserveModal';
import { Phone, Pin, WhatsApp } from './icons';

export default function Dock({ onHome = true }: { onHome?: boolean }) {
  const [show, setShow] = useState(false);
  const [where, setWhere] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const nearEnd = window.innerHeight + window.scrollY > document.body.scrollHeight - 160;
      setShow((!onHome || window.scrollY > window.innerHeight * 0.7) && !nearEnd);
      setWhere(false);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [onHome]);

  const open = (from: string) => {
    track('Abrir reserva', { desde: from, origen: getOrigin() });
    openReserve();
  };

  return (
    <>
      <nav className={`dock ${show ? 'is-visible' : ''}`} aria-label="Acciones rápidas">
        <a href={`tel:${SITE.phoneTel}`}><Phone size={18} /><span>Llamar</span></a>
        <button type="button" onClick={() => setWhere((v) => !v)} aria-expanded={where} aria-controls="dock-where"><Pin size={18} /><span>Cómo llegar</span></button>
        <button type="button" className="dock-main" onClick={() => open('barra')}><span>Reservar</span></button>
      </nav>
      {show && where && (
        <div id="dock-where" className="dock-where" role="menu" aria-label="¿A cuál sucursal?">
          <p>¿A cuál sucursal vas?</p>
          {BRANCHES.map((b) => (
            <a
              key={b.id}
              role="menuitem"
              href={directionsUrl(b)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                setWhere(false);
                track('Cómo llegar', { sucursal: b.name, desde: 'barra' });
              }}
            >
              <strong>{b.name}</strong>
              <span>{b.street}</span>
            </a>
          ))}
        </div>
      )}
      <button type="button" className={`wa-fab ${show ? 'is-visible' : ''}`} onClick={() => open('whatsapp-flotante')} aria-label="Apartar mesa por WhatsApp">
        <WhatsApp size={26} />
        <span className="wa-tip">Aparta tu mesa</span>
      </button>
      <ReserveModal />
    </>
  );
}
