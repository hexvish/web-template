import React from 'react';

interface TagProps {
  children: React.ReactNode;
  variant?: 'titanium' | 'accent' | 'subtle' | 'outline';
  className?: string;
  size?: 'sm' | 'md';
}

export const Tag: React.FC<TagProps> = ({
  children,
  variant = 'titanium',
  className = '',
  size = 'md',
}) => {
  const sizeStyles = {
    sm: 'px-2 py-0.5 text-[10px]',
    md: 'px-2.5 py-1 text-xs',
  };

  const variantStyles = {
    titanium: 'bg-[#1D212A] text-[#9CA3AF] border border-[#2E3440]',
    accent: 'bg-[#00F0FF]/10 text-[#00F0FF] border border-[#00F0FF]/30',
    subtle: 'bg-white/5 text-[#F3F4F6] border border-white/10',
    outline: 'bg-transparent text-[#9CA3AF] border border-[#2E3440]',
  };

  return (
    <span
      className={`inline-flex items-center font-mono-tech uppercase tracking-wider rounded-sm select-none ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
