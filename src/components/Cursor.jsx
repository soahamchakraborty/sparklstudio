import React, { useEffect, useRef, useState } from 'react';

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [viewText, setViewText] = useState('');
  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });

  useEffect(() => {
    // Only enable on non-touch desktop devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const handleMouseMove = (e) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      }
    };

    let animationFrameId;
    const render = () => {
      // Smooth lerp for ring follower
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * 0.15;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * 0.15;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px) translate(-50%, -50%)`;
      }
      animationFrameId = requestAnimationFrame(render);
    };

    const handleMouseOver = (e) => {
      const target = e.target.closest('[data-cursor], a, button, input, textarea, .interactive-card');
      if (target) {
        const cursorType = target.getAttribute('data-cursor');
        if (cursorType === 'view') {
          document.body.classList.add('cursor-view');
          setViewText(target.getAttribute('data-cursor-text') || 'VIEW');
        } else {
          document.body.classList.add('cursor-hover');
        }
      } else {
        document.body.classList.remove('cursor-hover', 'cursor-view');
        setViewText('');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    render();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="custom-cursor-dot" />
      <div ref={ringRef} className="custom-cursor-ring">
        {viewText && (
          <span style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            color: '#F5F4F0',
            fontSize: '0.65rem',
            fontWeight: 800,
            letterSpacing: '0.1em',
            pointerEvents: 'none',
            whiteSpace: 'nowrap'
          }}>
            {viewText}
          </span>
        )}
      </div>
    </>
  );
}
