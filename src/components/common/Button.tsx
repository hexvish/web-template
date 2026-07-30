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
    const x = (e.clientX - (left + width / 2)) * 0.25;
    const y = (e.clientY - (top + height / 2)) * 0.25;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  // Base styling for dark luxury precision
  const baseStyles = 'relative inline-flex items-center justify-center font-mono-tech uppercase tracking-wider font-semibold transition-all duration-300 select-none overflow-hidden group border focus:outline-none';

  const sizeStyles = {
    sm: 'text-xs px-4 py-2 gap-2 rounded-sm',
    md: 'text-xs md:text-sm px-6 py-3 gap-2.5 rounded-sm',
    lg: 'text-sm md:text-base px-8 py-4 gap-3 rounded-sm',
  };

  const variantStyles = {
    primary: 'bg-[#F3F4F6] text-[#090A0F] border-[#F3F4F6] hover:bg-white hover:border-white shadow-[0_0_20px_rgba(255,255,255,0.1)]',
    secondary: 'bg-[#111319] text-[#F3F4F6] border-[#2E3440] hover:border-[#00F0FF]/50 hover:bg-[#1D212A]',
    accent: 'bg-[#00F0FF] text-[#090A0F] border-[#00F0FF] hover:bg-[#38BDF8] hover:border-[#38BDF8] shadow-[0_0_25px_rgba(0,240,255,0.25)]',
    outline: 'bg-transparent text-[#F3F4F6] border-[#2E3440] hover:border-[#F3F4F6] hover:bg-white/5',
    ghost: 'bg-transparent text-[#9CA3AF] border-transparent hover:text-white hover:bg-white/5',
  };

  return (
    <motion.button
      ref={buttonRef}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 250, damping: 20, mass: 0.5 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...(props as any)}
    >
      {/* Background technical shine on hover */}
      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />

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
