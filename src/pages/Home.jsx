import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import Marquee from '../components/Marquee';
import SelectedWork from '../components/SelectedWork';
import Services from '../components/Services';
import Statement from '../components/Statement';
import About from '../components/About';
import Process from '../components/Process';
import BigCTA from '../components/BigCTA';

export default function Home() {
  return (
    <>
      <SEO
        title="SPARKL — Independent Design Studio"
        description="Sparkl is an independent design studio building identities, visuals and digital experiences for ambitious founders, startups and brands."
        path="/"
      />
      <main id="main-content">
        <Hero />
        <Marquee />
        <SelectedWork limit={4} />
        <Services />
        <Statement />
        <About />
        <Process />
        <BigCTA />
      </main>
    </>
  );
}
