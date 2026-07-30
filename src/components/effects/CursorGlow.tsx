import React, { useEffect, useState } from 'react';

export const CursorGlow: React.FC = () => {
  const [position, setPosition] = useState({ x: -1000, y: -1000 });

  useEffect(() => {
    let animationFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      animationFrameId = requestAnimationFrame(() => {
        setPosition({ x: e.clientX, y: e.clientY });
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (position.x < 0) return null;

  return (
    <div
      className="fixed top-0 left-0 w-[420px] h-[420px] rounded-full pointer-events-none z-30 transition-opacity duration-300"
      style={{
        transform: `translate3d(${position.x - 210}px, ${position.y - 210}px, 0)`,
        background: 'radial-gradient(circle at center, rgba(226, 223, 216, 0.07) 0%, rgba(212, 197, 169, 0.02) 45%, transparent 70%)',
        opacity: 0.85,
      }}
    />
  );
};
