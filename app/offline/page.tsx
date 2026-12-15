import type { Metadata } from 'next';
import Image from 'next/image';
import mark from '@/assets/brand/agave-mark.png';
import { BRANCHES, SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Sin conexión',
  robots: { index: false, follow: false },
};

export default function OfflinePage() {
  return (
    <main className="offline">
      <Image src={mark} alt="" width={96} height={85} className="offline-mark" />
      <h1 className="h-xl">Sin <span className="neon">señal</span></h1>
      <p className="lede">No hay internet en este momento. Puedes llamarnos o llegar directo a cualquiera de las dos sucursales.</p>
      <a href={`tel:${SITE.phoneTel}`} className="btn btn-primary btn-lg">Llamar al {SITE.phoneDisplay}</a>
      <ul className="offline-list">
        {BRANCHES.map((b) => (
          <li key={b.id}>
            <strong>{b.name}</strong>
            <span>{b.street}, {b.area}</span>
            <span>{b.hoursSummary}</span>
          </li>
        ))}
      </ul>
      <a href="/" className="btn btn-ghost">Reintentar</a>
    </main>
  );
}
