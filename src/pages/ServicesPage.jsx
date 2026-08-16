import React from 'react';
import { Link } from 'react-router-dom';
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
      <main id="main-content" style={{ paddingTop: '9rem', paddingBottom: '8rem' }}>
        <div className="container">
          {/* Header */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2rem', marginBottom: '6rem', alignItems: 'end' }}>
            <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 7' } }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1rem' }}>
                DISCIPLINES // WHAT WE DO
              </div>
              <h1 style={{ fontSize: 'clamp(3rem, 7vw, 7.5rem)', lineHeight: 0.92, textTransform: 'uppercase' }}>
                STUDIO<br />CAPABILITIES
              </h1>
            </div>
            <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 5' } }}>
              <p style={{ fontSize: '1.25rem', color: 'var(--text-primary)', lineHeight: 1.5, marginBottom: '1.5rem' }}>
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
