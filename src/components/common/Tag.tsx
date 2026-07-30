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
    md: 'px-3 py-1 text-xs',
  };

  const variantStyles = {
    titanium: 'bg-[#181820] text-[#C5C2BD] border border-white/10',
    accent: 'bg-white/10 text-[#F7F6F4] border border-white/20',
    subtle: 'bg-white/5 text-[#F7F6F4] border border-white/10',
    outline: 'bg-transparent text-[#C5C2BD] border border-white/15',
  };

  return (
    <span
      className={`inline-flex items-center font-mono-tech uppercase tracking-widest rounded-sm select-none ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
