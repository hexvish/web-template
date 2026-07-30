import React from 'react';
import { LOGO_PLACEHOLDERS } from '@/data/placeholderData';

export const LogoStrip: React.FC = () => {
  return (
    <div className="w-full py-12 border-y border-white/[0.08] bg-[#070709]/60 overflow-hidden">
      <div className="max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16 flex flex-col md:flex-row items-center justify-between gap-8">
        <span className="font-sans text-xs uppercase tracking-widest text-[#7E7C77] shrink-0 font-medium">
          Architectural Partners & Cultural Collaborators
        </span>

        <div className="flex flex-wrap items-center justify-center md:justify-end gap-10 md:gap-14 opacity-65 hover:opacity-100 transition-opacity">
          {LOGO_PLACEHOLDERS.map((logo) => (
            <div
              key={logo.id}
              className="font-sans text-xs md:text-sm tracking-wide uppercase text-[#C5C2BD] hover:text-white transition-colors cursor-default select-none flex items-center gap-3"
            >
              <span className="w-1.5 h-1.5 bg-[#262632] rounded-full" />
              <span>{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
