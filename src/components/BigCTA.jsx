import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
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

      for (let r = 80; r <= 480; r += 60) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, r + Math.sin(time + r * 0.01) * 15, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.03 + (1 - r / 480) * 0.05})`;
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
      style={{
        padding: '10rem 0',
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
        <div style={{ fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.15em', color: 'var(--accent)', textTransform: 'uppercase', marginBottom: '2rem' }}>
          06 // INITIATE A PROJECT
        </div>

        <h2
          style={{
            fontSize: 'clamp(3rem, 7.5vw, 8rem)',
            lineHeight: 0.92,
            maxWidth: '1100px',
            margin: '0 auto 2.5rem auto',
            color: 'var(--bg-primary)'
          }}
        >
          GOT SOMETHING<br />
          <span className="editorial-italic" style={{ color: 'var(--accent)', fontWeight: 400 }}>
            WORTH BUILDING?
          </span>
        </h2>

        <p
          style={{
            fontSize: 'clamp(1.1rem, 2vw, 1.5rem)',
            color: 'var(--text-tertiary)',
            maxWidth: '640px',
            margin: '0 auto 3.5rem auto'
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
            padding: '1.25rem 2.75rem',
            fontSize: '1.05rem'
          }}
          data-cursor="pointer"
        >
          <span>Start a project</span>
          <ArrowUpRight size={22} color="var(--accent)" />
        </a>
      </div>
    </section>
  );
}
