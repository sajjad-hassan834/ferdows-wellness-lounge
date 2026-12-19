import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { COPY } from './data/copy';
import { useReducedMotion } from './hooks/useReducedMotion';
import { PromoBanner } from './components/PromoBanner';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ScrollStory } from './components/ScrollStory';
import { ServicesShowcase } from './components/ServicesShowcase';
import { BookingSteps } from './components/BookingSteps';
import { Therapists } from './components/Therapists';
import { Reviews } from './components/Reviews';
import { Gallery } from './components/Gallery';
import { BookingForm } from './components/BookingForm';
import { Faq } from './components/Faq';
import { Visit } from './components/Visit';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const reduced = useReducedMotion();
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, [reduced]);

  return (
    <>
      <a href="#main" className="skip-link">
        {COPY.skipToContent}
      </a>
      <PromoBanner />
      <Header />
      <main id="main">
        <Hero />
        <ScrollStory />
        <ServicesShowcase onSelectService={setSelectedService} />
        <BookingSteps />
        <Therapists />
        <Reviews />
        <Gallery />
        <BookingForm selectedService={selectedService} />
        <Faq />
        <Visit />
      </main>
      <Footer />
      <MobileBottomBar />
    </>
  );
}

export default App;
