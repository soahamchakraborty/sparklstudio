import React, { useState, useEffect } from 'react';
import Loader from './components/Loader';
import Cursor from './components/Cursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import SelectedWork from './components/SelectedWork';
import Services from './components/Services';
import Statement from './components/Statement';
import About from './components/About';
import Process from './components/Process';
import BigCTA from './components/BigCTA';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [loadingFinished, setLoadingFinished] = useState(false);

  useEffect(() => {
    // Set up Intersection Observer for fallback scroll reveal animations
    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    };

    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const elements = document.querySelectorAll('.reveal-on-scroll, .reveal-stagger');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
    };
  }, [loadingFinished]);

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
      {/* Page Load Curtain Animation */}
      <Loader onComplete={() => setLoadingFinished(true)} />

      {/* Smooth Interactive Cursor */}
      <Cursor />

      {/* Navigation Bar */}
      <Navbar onOpenContact={() => setIsContactOpen(true)} />

      {/* Main Page Content */}
      <main style={{ opacity: loadingFinished ? 1 : 0, transition: 'opacity 0.6s ease' }}>
        <Hero onOpenContact={() => setIsContactOpen(true)} />
        <Marquee />
        <SelectedWork />
        <Services onOpenContact={() => setIsContactOpen(true)} />
        <Statement />
        <About onOpenContact={() => setIsContactOpen(true)} />
        <Process />
        <BigCTA onOpenContact={() => setIsContactOpen(true)} />
      </main>

      {/* Footer */}
      <Footer onOpenContact={() => setIsContactOpen(true)} />

      {/* Contact Modal / Section */}
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </div>
  );
}
