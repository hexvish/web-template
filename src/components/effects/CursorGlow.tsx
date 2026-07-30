import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CursorGlow: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <motion.div
      animate={{
        x: position.x - 300,
        y: position.y - 300,
      }}
      transition={{
        type: 'spring',
        damping: 35,
        stiffness: 180,
        mass: 0.2,
      }}
      className="fixed top-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none z-10 mix-blend-screen opacity-30 hidden md:block"
      style={{
        background: 'radial-gradient(circle, rgba(247, 246, 244, 0.06) 0%, rgba(226, 223, 216, 0.02) 40%, rgba(7, 7, 9, 0) 70%)',
      }}
    />
  );
};
