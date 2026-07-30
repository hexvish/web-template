import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  magnetic?: boolean;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'right',
  magnetic = true,
  className = '',
  onClick,
  ...props
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!magnetic || !buttonRef.current) return;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const x = (e.clientX - (left + width / 2)) * 0.2;
    const y = (e.clientY - (top + height / 2)) * 0.2;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles = 'relative inline-flex items-center justify-center font-sans tracking-wide text-xs font-medium transition-all duration-500 select-none overflow-hidden group border focus:outline-none';

  const sizeStyles = {
    sm: 'text-[12px] px-5 py-2.5 gap-2 rounded-full',
    md: 'text-xs md:text-sm px-6 py-3.5 gap-2.5 rounded-full',
    lg: 'text-sm md:text-base px-8 py-4 gap-3 rounded-full',
  };

  const variantStyles = {
    primary: 'bg-[#F7F6F4] text-[#070709] border-[#F7F6F4] hover:bg-white hover:border-white shadow-[0_10px_30px_rgba(247,246,244,0.12)]',
    secondary: 'bg-[#0E0E12] text-[#F7F6F4] border-white/15 hover:border-white/40 hover:bg-[#181820]',
    accent: 'bg-[#E2DFD8] text-[#070709] border-[#E2DFD8] hover:bg-[#F7F6F4] hover:border-[#F7F6F4] shadow-[0_10px_30px_rgba(226,223,216,0.15)]',
    outline: 'bg-transparent text-[#F7F6F4] border-white/20 hover:border-white hover:bg-white/5',
    ghost: 'bg-transparent text-[#C5C2BD] border-transparent hover:text-white hover:bg-white/5',
  };

  return (
    <motion.button
      ref={buttonRef}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 220, damping: 20, mass: 0.5 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...(props as any)}
    >
      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />

      {Icon && iconPosition === 'left' && (
        <Icon className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
      )}

      <span className="relative z-10">{children}</span>

      {Icon && iconPosition === 'right' && (
        <Icon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      )}
    </motion.button>
  );
};
