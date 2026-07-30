import React from 'react';

interface LabelProps {
  index?: string;
  text: string;
  className?: string;
  indicator?: boolean;
}

export const Label: React.FC<LabelProps> = ({
  index,
  text,
  className = '',
  indicator = true,
}) => {
  return (
    <div className={`inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[#9CA3AF] ${className}`}>
      {indicator && <span className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] animate-pulse" />}
      {index && <span className="text-[#6B7280]">{index} //</span>}
      <span className="text-[#F3F4F6]">{text}</span>
    </div>
  );
};
