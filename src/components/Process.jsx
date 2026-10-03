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
    <section id="process" className="section-padding" style={{ borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ marginBottom: '3.5rem' }}>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
            05 // HOW WE WORK
          </div>
          <h2 style={{ fontSize: 'clamp(2.2rem, 5vw, 5.5rem)', lineHeight: 0.95, textTransform: 'uppercase' }}>
            OUR PROCESS
          </h2>
        </div>

        {/* 4-Step Grid */}
        <div className="grid-12">
          {steps.map((step) => (
            <div
              key={step.number}
              className="col-12 col-md-6 col-lg-3 process-step-item"
              style={{
                padding: '1.75rem 1.25rem',
                borderLeft: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                position: 'relative'
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontWeight: 800,
                    fontSize: '2rem',
                    color: 'var(--accent)',
                    marginBottom: '1.25rem'
                  }}
                >
                  {step.number}
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.75rem', textTransform: 'uppercase' }}>
                  {step.title}
                </h3>
              </div>
              <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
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
