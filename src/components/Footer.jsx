import React, { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function Footer({ onOpenContact }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <footer
      style={{
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        paddingTop: '8rem',
        paddingBottom: '3rem',
        borderTop: '1px solid var(--border-color)'
      }}
    >
      <div className="container">
        {/* Top Split: Massive Brandmark + Links */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '4rem', marginBottom: '6rem' }}>
          <div style={{ gridColumn: 'span 12', '@media (min-width: 1024px)': { gridColumn: 'span 6' } }}>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: 'clamp(4rem, 10vw, 11rem)',
                lineHeight: 0.85,
                letterSpacing: '-0.04em',
                marginBottom: '1.5rem'
              }}
            >
              SPARKL
            </h2>
            <p
              style={{
                fontSize: 'clamp(1.2rem, 2.5vw, 1.8rem)',
                fontFamily: 'var(--font-display)',
                fontWeight: 700,
                color: 'var(--text-primary)',
                textTransform: 'uppercase',
                letterSpacing: '-0.02em',
                marginBottom: '2rem'
              }}
            >
              DESIGN FOR THE <span className="editorial-italic" style={{ color: 'var(--accent)', fontWeight: 400 }}>BOLD & CURIOUS.</span>
            </p>

            {/* Timezone Clock Widget */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem', padding: '0.6rem 1.25rem', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', fontSize: '0.85rem', fontWeight: 700 }}>
              <span style={{ width: '8px', height: '8px', backgroundColor: 'var(--accent)', borderRadius: '50%' }} />
              <span>PARIS / NEW YORK / TOKYO</span>
              <span style={{ color: 'var(--text-tertiary)' }}>•</span>
              <span style={{ fontFamily: 'monospace', color: 'var(--text-primary)' }}>{time || '20:11:35'}</span>
            </div>
          </div>

          <div style={{ gridColumn: 'span 12', '@media (min-width: 1024px)': { gridColumn: 'span 6' } }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2rem' }}>
              {/* Navigation Column */}
              <div style={{ gridColumn: 'span 6' }}>
                <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-tertiary)', marginBottom: '1.5rem' }}>
                  NAVIGATION
                </h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {[
                    { name: 'Work', id: 'work' },
                    { name: 'Services', id: 'services' },
                    { name: 'About', id: 'about' },
                    { name: 'Process', id: 'process' },
                    { name: 'Contact', id: 'contact' },
                  ].map((link) => (
                    <li key={link.id}>
                      <button
                        onClick={() => link.id === 'contact' ? onOpenContact() : scrollToSection(link.id)}
                        style={{
                          fontSize: '1.1rem',
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          color: 'var(--text-primary)',
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.5rem'
                        }}
                        className="footer-nav-link"
                      >
                        {link.name}
                        <ArrowUpRight size={14} color="var(--accent)" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Socials & Direct Contact Column */}
              <div style={{ gridColumn: 'span 6' }}>
                <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-tertiary)', marginBottom: '1.5rem' }}>
                  CONNECT
                </h4>
                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
                  {['Instagram', 'X', 'LinkedIn', 'Behance'].map((social) => (
                    <li key={social}>
                      <a
                        href="#"
                        onClick={(e) => e.preventDefault()}
                        style={{
                          fontSize: '1.1rem',
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          color: 'var(--text-primary)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem'
                        }}
                      >
                        {social}
                        <ArrowUpRight size={14} />
                      </a>
                    </li>
                  ))}
                </ul>

                <h4 style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--text-tertiary)', marginBottom: '0.5rem' }}>
                  DIRECT EMAIL
                </h4>
                <a
                  href="mailto:hello@sparkl.studio"
                  style={{
                    fontSize: '1.2rem',
                    fontWeight: 700,
                    color: 'var(--accent)',
                    textDecoration: 'none'
                  }}
                >
                  hello@sparkl.studio
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Hairline Bar */}
        <div
          style={{
            paddingTop: '2.5rem',
            borderTop: '1px solid var(--border-color)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            fontSize: '0.875rem',
            color: 'var(--text-secondary)'
          }}
        >
          <div>
            © 2026 Sparkl Studio. Independent design studio.
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            <span>Made with intent.</span>
            <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--accent)', borderRadius: '50%' }} />
          </div>
        </div>
      </div>
    </footer>
  );
}
