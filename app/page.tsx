import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Signature from '@/components/Signature';
import HomeHub from '@/components/HomeHub';
import LegacyAnchors from '@/components/LegacyAnchors';
import VideoSection from '@/components/VideoSection';
import { CAEMOS_HOY } from '@/lib/videos';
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
        {/* Ya vio los platos: ahora cómo se pone el lugar. */}
        <VideoSection video={CAEMOS_HOY} />
        <HomeHub />
      </main>
      <Footer />
      <Dock />
    </>
  );
}
