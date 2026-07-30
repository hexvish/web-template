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
    <div className={`inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[#C5C2BD] ${className}`}>
      {indicator && <span className="w-1.5 h-1.5 rounded-full bg-[#E2DFD8]" />}
      {index && <span className="text-[#7E7C77]">{index} //</span>}
      <span className="text-[#F7F6F4]">{text}</span>
    </div>
  );
};
