import React from 'react';

export default function Marquee() {
  const items = [
    "BRANDING",
    "VISUAL IDENTITY",
    "DIGITAL DESIGN",
    "CREATIVE DIRECTION",
    "SOCIAL DESIGN",
    "MOTION",
    "BRANDING",
    "VISUAL IDENTITY"
  ];

  return (
    <section
      style={{
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        backgroundColor: 'var(--text-primary)',
        color: 'var(--bg-primary)',
        padding: '1.25rem 0',
        position: 'relative',
        userSelect: 'none'
      }}
    >
      <div
        className="marquee-track"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          animation: 'marqueeScroll 24s linear infinite',
          willChange: 'transform'
        }}
      >
        {[...items, ...items, ...items].map((text, i) => (
          <React.Fragment key={i}>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '1.35rem',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                padding: '0 2rem',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '2rem'
              }}
            >
              {text}
              <span
                style={{
                  width: '8px',
                  height: '8px',
                  backgroundColor: 'var(--accent)',
                  borderRadius: '50%',
                  display: 'inline-block'
                }}
              />
            </span>
          </React.Fragment>
        ))}
      </div>

      <style>{`
        @keyframes marqueeScroll {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
