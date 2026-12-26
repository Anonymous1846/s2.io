import { useEffect, useRef } from 'react';

// Position is written straight to the DOM: no React re-render per mouse move.
const Cursor = () => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    let raf = 0;

    const move = (x, y) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `translate(${x - 16}px, ${y - 16}px)`;
      });
    };
    const handleMouseMove = (e) => move(e.clientX, e.clientY);
    const handleTouchMove = (e) => move(e.touches[0].clientX, e.touches[0].clientY);

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('touchmove', handleTouchMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('touchmove', handleTouchMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="fixed top-0 left-0 w-8 h-8 rounded-full pointer-events-none mix-blend-screen"
      style={{
        transform: 'translate(-16px, -16px)',
        willChange: 'transform',
        background: 'radial-gradient(circle, rgba(0, 255, 65, 0.3) 0%, rgba(0, 212, 255, 0.1) 50%, transparent 70%)',
        boxShadow: '0 0 15px rgba(0, 255, 65, 0.2)',
      }}
      aria-hidden="true"
    />
  );
};

export default Cursor;
