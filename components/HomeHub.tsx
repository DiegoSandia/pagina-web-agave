'use client';

import Image, { type StaticImageData } from 'next/image';
import { WEEK } from '@/lib/site';
import { useOpenStatus } from '@/lib/useOpenStatus';
import menuImg from '@/assets/photos/v2/birria-neon.jpg';
import posadasImg from '@/assets/photos/v3/grupo-jovenes.jpg';
import sucursalesImg from '@/assets/photos/v3/mesa-neon.jpg';
import reservarImg from '@/assets/photos/v2/cantarito-neon.jpg';
import { ArrowUpRight } from './icons';

const TILES: { href: string; title: string; copy: string; img: StaticImageData; alt: string }[] = [
  { href: '/menu', title: 'Menú', copy: 'Birria, tacos, desayunos, cantaritos y barra, con precios.', img: menuImg, alt: 'Birria estilo Jalisco bajo el letrero de neón' },
  { href: '/posadas', title: 'Posadas y grupos', copy: 'Paquetes de desayuno, comida y cena para tu grupo.', img: posadasImg, alt: 'Grupo de amigos en una mesa de El Agave' },
  { href: '/sucursales', title: 'Sucursales', copy: 'Arboledas y Centro: dirección, horario y cómo llegar.', img: sucursalesImg, alt: 'Mesa de madera bajo el neón de El Agave' },
  { href: '/reservar', title: 'Reservar', copy: 'Aparta tu mesa en 20 segundos y confirma por WhatsApp.', img: reservarImg, alt: 'Cantarito de barro bajo el neón' },
];

export default function HomeHub() {
  const status = useOpenStatus();

  return (
    <section className="section hub" aria-labelledby="hub-title">
      <div className="container">
        <header className="section-head">
          <div>
            <p className="eyebrow rv">Esta semana</p>
            <h2 id="hub-title" className="h-xl rv">Cada día tiene <span className="neon">su plan</span></h2>
          </div>
          <p className="lede rv">2×1 en copeo todos los días y cantarito chico de cortesía con mesa de 4 o más.</p>
        </header>

        <ol className="hub-week rv">
          {WEEK.map((d) => (
            <li key={d.day} className={status?.day === d.day ? 'is-today' : ''}>
              <strong>{status?.day === d.day ? 'Hoy' : d.name}</strong>
              <span>{d.plan}</span>
            </li>
          ))}
        </ol>

        <nav className="hub-tiles" aria-label="Secciones">
          {TILES.map((t) => (
            <a key={t.href} href={t.href} className="hub-tile rv">
              <Image src={t.img} alt={t.alt} placeholder="blur" fill sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 25vw" className="hub-img" />
              <span className="hub-text">
                <strong>{t.title} <ArrowUpRight size={18} /></strong>
                <span>{t.copy}</span>
              </span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
