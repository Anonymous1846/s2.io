import React, { useState, useEffect, useRef } from 'react';

const Cursor = () => {
  const [cursorX, setCursorX] = useState(0);
  const [cursorY, setCursorY] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        setCursorX(e.clientX);
        setCursorY(e.clientY);
      });
    };

    const handleTouchMove = (e) => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        setCursorX(e.touches[0].clientX);
        setCursorY(e.touches[0].clientY);
      });
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('touchmove', handleTouchMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('touchmove', handleTouchMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none mix-blend-screen"
      style={{
        transform: `translate(${cursorX - 16}px, ${cursorY - 16}px)`,
        willChange: 'transform',
        background: 'radial-gradient(circle, rgba(0, 255, 65, 0.3) 0%, rgba(0, 212, 255, 0.1) 50%, transparent 70%)',
        boxShadow: '0 0 15px rgba(0, 255, 65, 0.2)',
      }}
      aria-hidden="true"
    />
  );
};

export default React.memo(Cursor);
