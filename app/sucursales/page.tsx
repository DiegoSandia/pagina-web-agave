import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Locations from '@/components/Locations';
import Faq from '@/components/Faq';
import Footer from '@/components/Footer';
import Dock from '@/components/Dock';
import { ArrowRight } from '@/components/icons';

export const metadata: Metadata = {
  title: 'Sucursales y horarios',
  description:
    'El Agave Arboledas (Av. Niños Héroes #26, martes a domingo de 10 AM a 5 AM) y Centro (Av. Morelos #39, todos los días de 10 AM a 2 AM) en Tlalnepantla. Cómo llegar, horario y servicios.',
  alternates: { canonical: '/sucursales' },
};

export default function SucursalesPage() {
  return (
    <>
      <Nav />
      <main className="page-main">
        <Locations asPage />
        <Faq topic="sucursales" />
        <section className="page-cta">
          <div className="container page-cta-inner">
            <div>
              <h2>¿Ya sabes a cuál vas?</h2>
              <p>Aparta tu mesa en Arboledas o Centro y te confirmamos por WhatsApp.</p>
            </div>
            <div className="page-cta-actions">
              <a href="/reservar" className="btn btn-primary btn-lg">
                Aparta tu mesa <ArrowRight />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <Dock onHome={false} />
    </>
  );
}
