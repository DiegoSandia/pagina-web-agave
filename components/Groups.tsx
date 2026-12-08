'use client';

import Image from 'next/image';
import { trackEvent as track } from '@/lib/analytics';
import grupoJovenes from '@/assets/photos/v3/grupo-jovenes.jpg';
import { waLink } from '@/lib/site';
import { getOrigin } from '@/lib/origin';
import { openReserve } from './ReserveModal';
import { ArrowRight, Spark, WhatsApp } from './icons';

const PERKS = [
  { title: 'Paquetes Fin de Año', copy: 'De 4 a 10 personas, precio por persona: birria, consomé, nachos, alitas, boneless, cantaritos, postres y shots, con bebidas como Maestro Dobel, Buchanan’s o cerveza.' },
  { title: 'Paquete a la medida', copy: '¿Son más de 10? Te armamos un paquete con bebidas o barra libre, según lo que necesiten.' },
  { title: 'Cazuelas para compartir', copy: 'De 5 litros ($990) y de 10 litros ($1,799) para que nadie se quede con el vaso vacío.' },
  { title: 'Karaoke', copy: 'Miércoles en Arboledas. Viernes y sábado en Centro.' },
];

export default function Groups({ asPage = false }: { asPage?: boolean }) {
  const Title = asPage ? 'h1' : 'h2';
  const open = () => {
    track('Abrir reserva', { desde: 'grupos', origen: getOrigin() });
    openReserve({ occasion: 'Posada' });
  };

  return (
    <section id="grupos" className="section groups" aria-labelledby="groups-title">
      <div className="container groups-grid">
        <div className="groups-photo rv-img">
          <Image src={grupoJovenes} alt="Grupo de amigos en una mesa de El Agave con el letrero de neón al fondo" placeholder="blur" sizes="(max-width: 900px) 100vw, 46vw" />
          <span className="groups-badge">Diciembre se aparta rápido</span>
        </div>

        <div className="groups-copy">
          <p className="eyebrow rv">Posadas · cumpleaños · equipos</p>
          <Title id="groups-title" className="h-xl rv">
            Trae a <span className="neon">todo el grupo</span>
          </Title>
          <p className="lede rv">
            La posada de la oficina, el cumpleaños o la reunión de fin de año. Tenemos Paquetes Fin de Año para grupos de 4 a 10 personas y paquetes a la medida para grupos más grandes. Dinos cuántos son y qué día, y te mandamos el precio por WhatsApp.
          </p>

          <ul className="groups-perks rv">
            {PERKS.map((p) => (
              <li key={p.title}>
                <Spark size={14} />
                <div>
                  <strong>{p.title}</strong>
                  <span>{p.copy}</span>
                </div>
              </li>
            ))}
          </ul>

          <div className="groups-cta rv">
            <button type="button" className="btn btn-primary btn-lg" onClick={open}>
              Apartar para mi grupo <ArrowRight />
            </button>
            <a
              className="btn btn-ghost btn-lg"
              href={waLink('Hola, quiero cotizar un Paquete Fin de Año. Somos ___ personas, el día ___, en la sucursal ___.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsApp size={18} /> Cotizar paquete
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
