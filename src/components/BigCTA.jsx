import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function BigCTA() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animationFrameId;
    let width = (canvas.width = canvas.parentElement.clientWidth);
    let height = (canvas.height = canvas.parentElement.clientHeight);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize);

    let time = 0;
    const render = () => {
      time += 0.008;
      ctx.clearRect(0, 0, width, height);

      const centerX = width * 0.5;
      const centerY = height * 0.5;

      const maxR = width < 768 ? 280 : 480;
      for (let r = 60; r <= maxR; r += 50) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, r + Math.sin(time + r * 0.01) * 12, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.03 + (1 - r / maxR) * 0.05})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section
      className="section-padding"
      style={{
        backgroundColor: 'var(--text-primary)',
        color: 'var(--bg-primary)',
        position: 'relative',
        overflow: 'hidden',
        borderBottom: '1px solid var(--border-color-light)'
      }}
    >
      <div style={{ position: 'absolute', inset: 0, opacity: 0.8, pointerEvents: 'none' }}>
        <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <div style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '0.12em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '1.5rem' }}>
          06 // INITIATE A PROJECT
        </div>

        <h2
          style={{
            fontSize: 'clamp(2.4rem, 6.5vw, 7.5rem)',
            lineHeight: 0.94,
            maxWidth: '1100px',
            margin: '0 auto 2rem auto',
            color: 'var(--bg-primary)',
            wordBreak: 'break-word'
          }}
        >
          GOT SOMETHING<br />
          <span className="editorial-italic" style={{ color: 'var(--accent)', fontWeight: 400 }}>
            WORTH BUILDING?
          </span>
        </h2>

        <p
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.35rem)',
            color: 'var(--text-tertiary)',
            maxWidth: '600px',
            margin: '0 auto 2.5rem auto'
          }}
        >
          Tell us what you're working on. Let's make it look impossible to ignore.
        </p>

        <a
          href="https://cal.com/soaham-chakraborty/studiosparkl"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
          style={{
            backgroundColor: 'var(--bg-primary)',
            color: 'var(--text-primary)',
            padding: '1.1rem 2.25rem',
            fontSize: '0.95rem'
          }}
          data-cursor="pointer"
        >
          <span>Start a project</span>
          <ArrowUpRight size={20} color="var(--accent)" />
        </a>
      </div>
    </section>
  );
}
