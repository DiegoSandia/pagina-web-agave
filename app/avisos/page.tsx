import type { Metadata } from 'next';
import AvisosPanel from '@/components/AvisosPanel';

export const metadata: Metadata = {
  title: 'Avisos',
  robots: { index: false, follow: false },
};

export default function AvisosPage() {
  return (
    <main className="avisos">
      <AvisosPanel />
    </main>
  );
}
