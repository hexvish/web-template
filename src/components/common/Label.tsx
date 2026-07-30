import React from 'react';

interface LabelProps {
  text: string;
  className?: string;
  indicator?: boolean;
}

export const Label: React.FC<LabelProps> = ({
  text,
  className = '',
  indicator = true,
}) => {
  return (
    <div className={`inline-flex items-center gap-2.5 font-sans text-xs tracking-widest uppercase font-medium text-[#C5C2BD] ${className}`}>
      {indicator && <span className="w-1.5 h-1.5 rounded-full bg-[#E2DFD8]" />}
      <span className="text-[#F7F6F4]">{text}</span>
    </div>
  );
};
