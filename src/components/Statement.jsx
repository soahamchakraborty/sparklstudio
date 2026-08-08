import React, { useEffect, useRef, useState } from 'react';

export default function Statement() {
  const sectionRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Calculate how far into the section the user has scrolled (0 to 1)
      const total = rect.height + windowHeight;
      const current = windowHeight - rect.top;
      const progress = Math.min(Math.max(current / total, 0), 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const wordsPart1 = ["GOOD", "DESIGN", "GETS", "ATTENTION."];
  const wordsPart2 = ["GREAT", "DESIGN", "STAYS", "THERE."];

  return (
    <section
      ref={sectionRef}
      style={{
        padding: '12rem 0',
        backgroundColor: 'var(--text-primary)',
        color: 'var(--bg-primary)',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="container">
        <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.15em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '3rem' }}>
          03 // PHILOSOPHY STATEMENT
        </div>

        <div style={{ maxWidth: '1300px' }}>
          {/* First Line */}
          <div
            style={{
              fontSize: 'clamp(2.8rem, 7vw, 7.5rem)',
              lineHeight: 0.95,
              fontWeight: 800,
              fontFamily: 'var(--font-display)',
              marginBottom: '3rem',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.3em 0.5em'
            }}
          >
            {wordsPart1.map((word, idx) => {
              const threshold = (idx + 1) * 0.1;
              const isFilled = scrollProgress > threshold;
              return (
                <span
                  key={idx}
                  style={{
                    opacity: isFilled ? 1 : 0.25,
                    transform: isFilled ? 'translateY(0)' : 'translateY(12px)',
                    transition: 'opacity 0.5s ease, transform 0.5s var(--ease-out-expo)',
                    color: 'var(--bg-primary)'
                  }}
                >
                  {word}
                </span>
              );
            })}
          </div>

          {/* Second Line */}
          <div
            style={{
              fontSize: 'clamp(2.8rem, 7vw, 7.5rem)',
              lineHeight: 0.95,
              fontWeight: 800,
              fontFamily: 'var(--font-display)',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.3em 0.5em'
            }}
          >
            {wordsPart2.map((word, idx) => {
              const threshold = 0.45 + (idx + 1) * 0.1;
              const isFilled = scrollProgress > threshold;
              return (
                <span
                  key={idx}
                  style={{
                    opacity: isFilled ? 1 : 0.25,
                    transform: isFilled ? 'translateY(0)' : 'translateY(12px)',
                    transition: 'opacity 0.5s ease, transform 0.5s var(--ease-out-expo)',
                    color: word === 'THERE.' ? 'var(--accent)' : 'var(--bg-primary)'
                  }}
                  className={word === 'GREAT' ? 'editorial-italic' : ''}
                >
                  {word}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
