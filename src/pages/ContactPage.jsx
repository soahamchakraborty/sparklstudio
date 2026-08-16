import React, { useEffect } from 'react';
import SEO from '../components/SEO';
import { ArrowUpRight } from 'lucide-react';

export default function ContactPage() {
  useEffect(() => {
    // Load Tally embed script for dynamic height auto-resizing
    const scriptUrl = 'https://tally.so/widgets/embed.js';
    if (!document.querySelector(`script[src="${scriptUrl}"]`)) {
      const script = document.createElement('script');
      script.src = scriptUrl;
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <>
      <SEO
        title="Start a Project — Sparkl Studio"
        description="Tell us about your brand, timeline, and goals. Schedule a call on Cal.com or submit a project brief via Tally."
        path="/contact"
      />
      <main id="main-content" style={{ paddingTop: '9rem', paddingBottom: '8rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '4rem', alignItems: 'start' }}>
            {/* Left Column: Heading & Contact Metadata */}
            <div style={{ gridColumn: 'span 12', '@media (min-width: 1024px)': { gridColumn: 'span 5' } }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
                INITIATE // PROJECT BRIEF
              </div>

              <h1 style={{ fontSize: 'clamp(2.8rem, 5.5vw, 6rem)', lineHeight: 0.92, textTransform: 'uppercase', marginBottom: '2rem' }}>
                LET'S MAKE<br />
                <span className="editorial-italic" style={{ fontWeight: 400, color: 'var(--accent)' }}>
                  SOMETHING GOOD.
                </span>
              </h1>

              <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '3rem' }}>
                Have an ambitious brand, product, or digital project in mind? Fill out our quick project brief or schedule a discovery call directly.
              </p>

              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '2rem', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-tertiary)', marginBottom: '0.5rem' }}>
                  SCHEDULE A CALL (CAL.COM)
                </h2>
                <a
                  href="https://cal.com/soaham-chakraborty/studiosparkl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ display: 'inline-flex', marginTop: '0.5rem' }}
                >
                  <span>Book Discovery Call</span>
                  <ArrowUpRight size={18} />
                </a>
              </div>

              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '2rem' }}>
                <h2 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-tertiary)', marginBottom: '0.5rem' }}>
                  DIRECT EMAIL INQUIRIES
                </h2>
                <a href="mailto:studiosparkl@outlook.com" style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-primary)', textDecoration: 'none' }}>
                  studiosparkl@outlook.com
                </a>
              </div>
            </div>

            {/* Right Column: Embedded Tally Form */}
            <div style={{ gridColumn: 'span 12', '@media (min-width: 1024px)': { gridColumn: 'span 7' } }}>
              <div
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  padding: '1.5rem',
                  border: '1px solid var(--border-color)',
                  minHeight: '650px'
                }}
              >
                <iframe
                  data-tally-src="https://tally.so/embed/WObWZe?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
                  src="https://tally.so/embed/WObWZe?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
                  loading="lazy"
                  width="100%"
                  height="650"
                  frameBorder="0"
                  marginHeight="0"
                  marginWidth="0"
                  title="Sparkl Project Brief"
                  style={{ border: 'none', backgroundColor: 'transparent' }}
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
