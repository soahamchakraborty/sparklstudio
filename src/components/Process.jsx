import React from 'react';

export default function Process() {
  const steps = [
    {
      number: '01',
      title: 'DISCOVER',
      description: 'Understand the idea, audience and problem. We audit the landscape and establish project goals.'
    },
    {
      number: '02',
      title: 'DEFINE',
      description: 'Find the visual direction and strategic foundation. Moodboards, visual territories and concepts.'
    },
    {
      number: '03',
      title: 'DESIGN',
      description: 'Build the identity, system and creative assets. Obsessive execution across touchpoints.'
    },
    {
      number: '04',
      title: 'DELIVER',
      description: 'Ship polished work that can actually be used. Production files, guidelines and handoff.'
    }
  ];

  return (
    <section id="process" style={{ padding: '8rem 0', borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ marginBottom: '5rem' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1rem' }}>
            05 // HOW WE WORK
          </div>
          <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 5.5rem)', lineHeight: 0.95, textTransform: 'uppercase' }}>
            OUR PROCESS
          </h2>
        </div>

        {/* 4-Step Minimal Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: '2rem' }}>
          {steps.map((step, idx) => (
            <div
              key={step.number}
              style={{
                gridColumn: 'span 12',
                '@media (min-width: 768px)': { gridColumn: 'span 6' },
                '@media (min-width: 1024px)': { gridColumn: 'span 3' },
                padding: '2.5rem 1.5rem',
                borderLeft: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative'
              }}
              className="process-step-item"
            >
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    fontSize: '2.5rem',
                    color: 'var(--accent)',
                    marginBottom: '2rem'
                  }}
                >
                  {step.number}
                </div>
                <h3 style={{ fontSize: '1.75rem', marginBottom: '1rem', textTransform: 'uppercase' }}>
                  {step.title}
                </h3>
              </div>
              <p style={{ fontSize: '1rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .process-step-item::before {
          content: '';
          position: absolute;
          top: 0;
          left: -1px;
          width: 2px;
          height: 0%;
          background-color: var(--accent);
          transition: height 0.4s var(--ease-out-expo);
        }
        .process-step-item:hover::before {
          height: 100%;
        }
      `}</style>
    </section>
  );
}
