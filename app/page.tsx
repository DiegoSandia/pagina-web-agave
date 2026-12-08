import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Signature from '@/components/Signature';
import HomeHub from '@/components/HomeHub';
import LegacyAnchors from '@/components/LegacyAnchors';
import Footer from '@/components/Footer';
import Dock from '@/components/Dock';

export default function Home() {
  return (
    <>
      <LegacyAnchors />
      <a href="#firma" className="skip">Saltar al contenido</a>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Signature />
        <HomeHub />
      </main>
      <Footer />
      <Dock />
    </>
  );
}
