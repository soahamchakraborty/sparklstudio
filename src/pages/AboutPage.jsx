import React from 'react';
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
      <main id="main-content" style={{ paddingTop: 'clamp(7rem, 15vh, 9.5rem)', paddingBottom: '6rem' }}>
        <div className="container">
          {/* Header */}
          <div className="grid-12" style={{ marginBottom: '4.5rem', alignItems: 'end' }}>
            <div className="col-12 col-md-8">
              <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
                MANIFESTO // ABOUT US
              </div>
              <h1 style={{ fontSize: 'clamp(2.5rem, 6.5vw, 7.5rem)', lineHeight: 0.92, textTransform: 'uppercase' }}>
                SMALL STUDIO.<br />
                <span className="editorial-italic" style={{ fontWeight: 400 }}>BIG INTENT.</span>
              </h1>
            </div>
            <div className="col-12 col-md-4">
              <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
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
