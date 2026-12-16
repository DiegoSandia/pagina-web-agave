import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Reserve from '@/components/Reserve';
import VideoSection from '@/components/VideoSection';
import { APARTAR_MESA } from '@/lib/videos';
import Locations from '@/components/Locations';
import Faq from '@/components/Faq';
import Footer from '@/components/Footer';
import Dock from '@/components/Dock';

export const metadata: Metadata = {
  title: 'Reservar mesa',
  description:
    'Aparta tu mesa en El Agave Arboledas o Centro, Tlalnepantla. Elige sucursal, día, hora y personas, y confirma por WhatsApp.',
  alternates: { canonical: '/reservar' },
};

export default function ReservarPage() {
  return (
    <>
      <Nav />
      <main className="page-main">
        <Reserve asPage />
        <VideoSection video={APARTAR_MESA} />
        <Locations />
        <Faq topic="reservar" />
      </main>
      <Footer />
      <Dock onHome={false} />
    </>
  );
}
