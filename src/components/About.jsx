import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function About({ onOpenContact }) {
  const tenets = [
    { number: '01', title: 'Think clearly.', text: 'Strategy isn’t jargon. We cut through noise to extract the single core truth that makes your brand magnetic.' },
    { number: '02', title: 'Design boldly.', text: 'Templates are forgettable. We craft bespoke visual systems that demand attention and set new industry standards.' },
    { number: '03', title: 'Move quickly.', text: 'Agile studio scale with zero corporate fluff. Direct collaboration with senior designers who actually ship the work.' },
    { number: '04', title: 'Obsess over details.', text: 'From micro-typography kerning to interaction motion physics—every pixel is intentionally considered.' }
  ];

  return (
    <section id="about" style={{ padding: '8rem 0', borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        {/* Top Split Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '3rem', marginBottom: '6rem' }}>
          <div style={{ gridColumn: 'span 12', '@media (min-width: 1024px)': { gridColumn: 'span 5' } }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
              04 // ABOUT SPARKL
            </div>
            <h2 style={{ fontSize: 'clamp(2.8rem, 5vw, 5rem)', lineHeight: 0.95, textTransform: 'uppercase' }}>
              SMALL STUDIO.<br />
              <span className="editorial-italic" style={{ fontWeight: 400 }}>BIG INTENT.</span>
            </h2>
          </div>

          <div style={{ gridColumn: 'span 12', '@media (min-width: 1024px)': { gridColumn: 'span 7' } }}>
            <p style={{ fontSize: 'clamp(1.2rem, 2vw, 1.6rem)', color: 'var(--text-primary)', lineHeight: 1.5, marginBottom: '2rem', fontWeight: 400 }}>
              Sparkl is an independent design studio built for people who don't want to look like everyone else.
            </p>
            <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '2.5rem' }}>
              We work at the intersection of strategy, design and technology — turning rough ideas into brands, visuals and experiences people remember.
            </p>

            <a
              href="https://cal.com/soaham-chakraborty/studiosparkl"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <span>Work with us</span>
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

        {/* Studio Philosophy Grid */}
        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '4rem' }}>
          <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-tertiary)', marginBottom: '3rem' }}>
            STUDIO PHILOSOPHY
          </h3>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2rem' }}>
            {tenets.map((tenet, idx) => (
              <div
                key={idx}
                style={{
                  gridColumn: 'span 12',
                  '@media (min-width: 768px)': { gridColumn: 'span 6' },
                  '@media (min-width: 1024px)': { gridColumn: 'span 3' },
                  padding: '2rem',
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '260px'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--accent)', marginBottom: '1rem' }}>
                    {tenet.number}
                  </div>
                  <h4 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', textTransform: 'uppercase' }}>
                    {tenet.title}
                  </h4>
                </div>
                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {tenet.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .tenet-card {
            grid-column: span 6;
          }
        }
        @media (min-width: 1024px) {
          .tenet-card {
            grid-column: span 3;
          }
        }
      `}</style>
    </section>
  );
}
