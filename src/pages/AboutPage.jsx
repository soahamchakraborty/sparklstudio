import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SEO from '../components/SEO';
import About from '../components/About';
import Process from '../components/Process';

export default function AboutPage() {
  return (
    <>
      <SEO
        title="About Studio — Sparkl"
        description="Sparkl is an independent design studio built for founders and modern companies who refuse to look like everyone else."
        path="/about"
      />
      <main id="main-content" style={{ paddingTop: '9rem', paddingBottom: '8rem' }}>
        <div className="container">
          {/* Header */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2rem', marginBottom: '6rem', alignItems: 'end' }}>
            <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 8' } }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1rem' }}>
                MANIFESTO // ABOUT US
              </div>
              <h1 style={{ fontSize: 'clamp(3rem, 7vw, 7.5rem)', lineHeight: 0.92, textTransform: 'uppercase' }}>
                SMALL STUDIO.<br />
                <span className="editorial-italic" style={{ fontWeight: 400 }}>BIG INTENT.</span>
              </h1>
            </div>
            <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 4' } }}>
              <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Independent by choice. Built around spatial clarity, senior design leadership, and ruthless attention to detail.
              </p>
            </div>
          </div>

          <About />
          <Process />
        </div>
      </main>
    </>
  );
}
