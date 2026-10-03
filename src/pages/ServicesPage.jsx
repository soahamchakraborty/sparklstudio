import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import SEO from '../components/SEO';
import Services from '../components/Services';

export default function ServicesPage() {
  return (
    <>
      <SEO
        title="Capabilities & Services — Sparkl Studio"
        description="Brand identity systems, digital platforms, creative direction, motion graphics, and visual content systems engineered for ambitious modern brands."
        path="/services"
      />
      <main id="main-content" style={{ paddingTop: 'clamp(7rem, 15vh, 9.5rem)', paddingBottom: '6rem' }}>
        <div className="container">
          {/* Header */}
          <div className="grid-12" style={{ marginBottom: '4.5rem', alignItems: 'end' }}>
            <div className="col-12 col-md-7">
              <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                DISCIPLINES // WHAT WE DO
              </div>
              <h1 style={{ fontSize: 'clamp(2.5rem, 6.5vw, 7.5rem)', lineHeight: 0.92, textTransform: 'uppercase' }}>
                STUDIO<br />CAPABILITIES
              </h1>
            </div>
            <div className="col-12 col-md-5">
              <p style={{ fontSize: '1.15rem', color: 'var(--text-primary)', lineHeight: 1.5, marginBottom: '1.25rem' }}>
                We operate at the intersection of brand strategy, visual design, and technology. We don’t deliver generic assets; we craft coherent visual systems.
              </p>
              <a
                href="https://cal.com/soaham-chakraborty/studiosparkl"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <span>Start a project</span>
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>

          <Services />
        </div>
      </main>
    </>
  );
}
