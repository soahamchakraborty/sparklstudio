import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

export default function Hero() {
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
    const draw = () => {
      time += 0.012;
      ctx.clearRect(0, 0, width, height);

      // Crisp subtle Swiss grid lines
      ctx.strokeStyle = 'rgba(13, 13, 13, 0.04)';
      ctx.lineWidth = 1;

      const gridSize = 48;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section
      aria-label="Studio Introduction"
      style={{
        position: 'relative',
        minHeight: '92vh',
        paddingTop: '9.5rem',
        paddingBottom: '5rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
        borderBottom: '1px solid var(--border-color)'
      }}
    >
      <div style={{ position: 'absolute', inset: 0, opacity: 0.8, pointerEvents: 'none', zIndex: 0 }}>
        <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.4rem 0.9rem',
              backgroundColor: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: '2.5rem'
            }}
          >
            <span style={{ width: '6px', height: '6px', backgroundColor: 'var(--accent)', borderRadius: '50%' }} />
            INDEPENDENT DESIGN STUDIO
          </div>

          <h1
            style={{
              fontSize: 'clamp(3.2rem, 7.8vw, 8.5rem)',
              lineHeight: 0.92,
              letterSpacing: '-0.04em',
              maxWidth: '1200px',
              color: 'var(--text-primary)',
              marginBottom: '2.5rem'
            }}
          >
            WE MAKE<br />
            BRANDS<br />
            <span>IMPOSSIBLE</span><br />
            <span className="editorial-italic" style={{ color: 'var(--accent)', fontWeight: 400, fontSize: '1.05em' }}>
              TO IGNORE.
            </span>
          </h1>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            gap: '2rem',
            alignItems: 'end',
            paddingTop: '2rem',
            borderTop: '1px solid var(--border-color)'
          }}
        >
          <div style={{ gridColumn: 'span 12', '@media (min-width: 768px)': { gridColumn: 'span 7' } }}>
            <p style={{ fontSize: 'clamp(1.1rem, 1.8vw, 1.4rem)', color: 'var(--text-primary)', maxWidth: '640px', fontWeight: 400, margin: 0 }}>
              Sparkl is a design studio building identities, visuals and digital experiences for ambitious people and companies.
            </p>
          </div>

          <div
            style={{
              gridColumn: 'span 12',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '1rem',
              alignItems: 'center',
              justifyContent: 'flex-start'
            }}
          >
            <Link to="/work" className="btn-primary" data-cursor="pointer">
              <span>View our work</span>
              <ArrowDownRight size={18} />
            </Link>

            <a
              href="https://cal.com/soaham-chakraborty/studiosparkl"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              data-cursor="pointer"
            >
              <span>Start a project</span>
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
