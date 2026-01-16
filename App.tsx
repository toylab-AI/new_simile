
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { VisionSection } from './components/VisionSection';
import { ProductSection } from './components/ProductSection';
import { SustainabilitySection } from './components/SustainabilitySection';
import { HistorySection } from './components/HistorySection';
import { FacilitySection } from './components/FacilitySection';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header scrolled={scrolled} />
      <main className="flex-grow">
        <Hero />
        <SustainabilitySection />
        <VisionSection />
        <ProductSection />
        <FacilitySection />
        <HistorySection />
      </main>
      <Footer />
    </div>
  );
};

export default App;
