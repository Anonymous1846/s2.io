import React, { useState, useEffect } from 'react';

const Cursor = () => {
  const [cursorX, setCursorX] = useState(0);
  const [cursorY, setCursorY] = useState(0);

  useEffect(() => {
    document.addEventListener('mousemove', (e) => {
      setCursorX(e.clientX);
      setCursorY(e.clientY);
    });
  }, []);

  return (
    <div
      className="fixed top-0 left-0 w-10 h-10 rounded-full bg-gray-500 opacity-30"
      style={{
        transform: `translate(${cursorX}px, ${cursorY}px)`,
      }}
    />
  );
};

export default Cursor;