import { useEffect, useState } from 'react';

export default function CursorGlow() {
  const [coords, setCoords] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const handleMove = (event) => {
      setCoords({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener('pointermove', handleMove);
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-40"
      style={{
        background: `radial-gradient(200px circle at ${coords.x}px ${coords.y}px, rgba(228, 87, 46, 0.22), transparent 60%)`,
        transition: 'background 0.2s ease-out',
      }}
    />
  );
}
