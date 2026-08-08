import React, { useEffect, useRef } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

export default function Hero({ onOpenContact }) {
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

    // Interactive mouse tracker
    let mouse = { x: width * 0.5, y: height * 0.5, targetX: width * 0.5, targetY: height * 0.5 };
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
    };
    canvas.addEventListener('mousemove', handleMouseMove);

    let time = 0;
    const draw = () => {
      time += 0.015;
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      ctx.clearRect(0, 0, width, height);

      // Render crisp architectural grid & dynamic spline waves
      ctx.strokeStyle = 'rgba(13, 13, 13, 0.05)';
      ctx.lineWidth = 1;

      const gridSize = 40;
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

      // Dynamic typographic kinetic sculpture curves
      const count = 16;
      for (let i = 0; i < count; i++) {
        ctx.beginPath();
        const progress = i / count;
        ctx.strokeStyle = i === 3 || i === 7 ? 'rgba(255, 51, 0, 0.75)' : `rgba(13, 13, 13, ${0.12 + progress * 0.2})`;
        ctx.lineWidth = i === 3 ? 2 : 1;

        for (let x = 0; x <= width; x += 15) {
          const distToMouse = Math.abs(x - mouse.x);
          const mouseInfluence = Math.max(0, (300 - distToMouse) / 300);

          const wave1 = Math.sin(x * 0.004 + time + progress * 3) * 60;
          const wave2 = Math.cos(x * 0.008 - time * 0.8) * 35;
          const mouseWave = Math.sin(time * 2 + distToMouse * 0.02) * mouseInfluence * 45;

          const y = height * 0.5 + (progress - 0.5) * 320 + wave1 + wave2 + mouseWave;

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      // Draw subtle orbital indicator dot
      ctx.fillStyle = '#FF3300';
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, 4, 0, Math.PI * 2);
      ctx.fill();

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const scrollToWork = () => {
    const el = document.getElementById('work');
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        paddingTop: '9rem',
        paddingBottom: '5rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        overflow: 'hidden',
        borderBottom: '1px solid var(--border-color)'
      }}
    >
      {/* Background Interactive Kinetic Canvas */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '100%',
          height: '100%',
          opacity: 0.85,
          pointerEvents: 'auto',
          zIndex: 0
        }}
      >
        <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 1, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        {/* Eyebrow badge */}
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

          {/* Huge Headline */}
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
            <span style={{ color: 'var(--text-primary)', position: 'relative' }}>
              IMPOSSIBLE
            </span><br />
            <span className="editorial-italic" style={{ color: 'var(--accent)', fontWeight: 400, fontSize: '1.05em' }}>
              TO IGNORE.
            </span>
          </h1>
        </div>

        {/* Hero Bottom Row: Supporting Copy + CTAs */}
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
            <p style={{ fontSize: 'clamp(1.1rem, 1.8vw, 1.4rem)', color: 'var(--text-primary)', maxWidth: '640px', fontWeight: 400 }}>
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
            <button onClick={scrollToWork} className="btn-primary" data-cursor="pointer">
              <span>View our work</span>
              <ArrowDownRight size={18} />
            </button>

            <button onClick={onOpenContact} className="btn-secondary" data-cursor="pointer">
              <span>Start a project</span>
              <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
