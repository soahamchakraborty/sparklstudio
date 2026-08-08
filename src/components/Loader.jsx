import React, { useEffect, useState } from 'react';

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const duration = 1200; // 1.2s smooth loading counter
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const pct = Math.min(Math.floor((elapsed / duration) * 100), 100);
      setProgress(pct);

      if (elapsed < duration) {
        requestAnimationFrame(animate);
      } else {
        setTimeout(() => {
          setIsDone(true);
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 600);
        }, 150);
      }
    };

    requestAnimationFrame(animate);
  }, [onComplete]);

  if (isDone) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'var(--text-primary)',
        color: 'var(--bg-primary)',
        zIndex: 10000,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '3rem',
        transition: 'transform 0.8s cubic-bezier(0.85, 0, 0.15, 1)',
        transform: progress === 100 ? 'translateY(-100%)' : 'translateY(0%)'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.25rem', letterSpacing: '-0.02em' }}>
          SPARKL STUDIO
        </span>
        <span style={{ fontSize: '0.8rem', letterSpacing: '0.1em', color: 'var(--accent)' }}>
          2026 // EDITION
        </span>
      </div>

      <div style={{ textAlign: 'center' }}>
        <h1
          style={{
            fontSize: 'clamp(5rem, 15vw, 16rem)',
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            lineHeight: 0.85,
            color: 'var(--bg-primary)'
          }}
        >
          {progress.toString().padStart(3, '0')}
        </h1>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.85rem', color: 'var(--text-tertiary)' }}>
        <span>CREATIVE DESIGN STUDIO</span>
        <span>INITIALIZING VISUAL SYSTEM...</span>
      </div>
    </div>
  );
}
