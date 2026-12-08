import type { Metadata } from 'next';
import Nav from '@/components/Nav';
import Groups from '@/components/Groups';
import Faq from '@/components/Faq';
import Footer from '@/components/Footer';
import Dock from '@/components/Dock';
import { ArrowRight, WhatsApp } from '@/components/icons';
import { waLink } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Posadas y grupos',
  description:
    'Posadas, cumpleaños y reuniones en El Agave, Tlalnepantla: paquetes de desayuno, comida y cena según el número de personas, cazuelas de cantarito de 5 y 10 litros y karaoke.',
  alternates: { canonical: '/posadas' },
};

export default function PosadasPage() {
  return (
    <>
      <Nav />
      <main className="page-main">
        <Groups asPage />
        <Faq topic="posadas" />
        <section className="page-cta">
          <div className="container page-cta-inner">
            <div>
              <h2>¿Cuántos son?</h2>
              <p>Dinos personas, día y sucursal, y te mandamos la cotización por WhatsApp.</p>
            </div>
            <div className="page-cta-actions">
              <a href={waLink('Hola, quiero cotizar un paquete para grupo. Somos ___ personas, para (desayuno / comida / cena), el día ___, en la sucursal ___.')} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
                <WhatsApp size={20} /> Cotizar paquete
              </a>
              <a href="/menu" className="btn btn-ghost btn-lg">
                Ver el menú <ArrowRight />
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
