import React, { useState, useEffect } from 'react';

const Cursor = () => {
  const [cursorX, setCursorX] = useState(0);
  const [cursorY, setCursorY] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setCursorX(e.clientX);
      setCursorY(e.clientY);
    };

    const handleTouchMove = (e) => {
      setCursorX(e.touches[0].clientX);
      setCursorY(e.touches[0].clientY);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('touchmove', handleTouchMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 w-10 h-10 rounded-full border border-gray-200 bg-gray-500 opacity-15"
      style={{
        transform: `translate(${cursorX}px, ${cursorY}px)`,
      }}
    />
  );
};

export default Cursor;