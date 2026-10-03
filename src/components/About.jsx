import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function About() {
  const tenets = [
    { number: '01', title: 'Think clearly.', text: 'Strategy isn’t jargon. We cut through noise to extract the single core truth that makes your brand magnetic.' },
    { number: '02', title: 'Design boldly.', text: 'Templates are forgettable. We craft bespoke visual systems that demand attention and set new industry standards.' },
    { number: '03', title: 'Move quickly.', text: 'Agile studio scale with zero corporate fluff. Direct collaboration with senior designers who actually ship the work.' },
    { number: '04', title: 'Obsess over details.', text: 'From micro-typography kerning to interaction motion physics—every pixel is intentionally considered.' }
  ];

  return (
    <section id="about" className="section-padding" style={{ borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        {/* Top Split Row */}
        <div className="grid-12" style={{ marginBottom: '4.5rem' }}>
          <div className="col-12 col-lg-5">
            <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1.25rem' }}>
              04 // ABOUT SPARKL
            </div>
            <h2 style={{ fontSize: 'clamp(2.2rem, 5vw, 5rem)', lineHeight: 0.95, textTransform: 'uppercase' }}>
              SMALL STUDIO.<br />
              <span className="editorial-italic" style={{ fontWeight: 400 }}>BIG INTENT.</span>
            </h2>
          </div>

          <div className="col-12 col-lg-7">
            <p style={{ fontSize: 'clamp(1.1rem, 2vw, 1.5rem)', color: 'var(--text-primary)', lineHeight: 1.5, marginBottom: '1.5rem', fontWeight: 400 }}>
              Sparkl is an independent design studio built for people who don't want to look like everyone else.
            </p>
            <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '2rem' }}>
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
        <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '3rem' }}>
          <h3 style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-tertiary)', marginBottom: '2rem' }}>
            STUDIO PHILOSOPHY
          </h3>

          <div className="grid-12">
            {tenets.map((tenet, idx) => (
              <div
                key={idx}
                className="col-12 col-md-6 col-lg-3"
                style={{
                  padding: '1.5rem',
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  minHeight: '220px'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--accent)', marginBottom: '0.75rem' }}>
                    {tenet.number}
                  </div>
                  <h4 style={{ fontSize: '1.35rem', marginBottom: '0.5rem', textTransform: 'uppercase' }}>
                    {tenet.title}
                  </h4>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
                  {tenet.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
