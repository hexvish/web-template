import React from 'react';
import { LOGO_PLACEHOLDERS } from '@/data/placeholderData';

export const LogoStrip: React.FC = () => {
  return (
    <div className="w-full py-10 border-y border-white/[0.05] bg-[#090A0F]/50 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <span className="font-mono-tech text-xs uppercase tracking-widest text-[#6B7280] shrink-0">
          [ ARCHITECTURAL PARTNERS & SYSTEM INTEGRATORS ]
        </span>

        <div className="flex flex-wrap items-center justify-center md:justify-end gap-8 md:gap-12 opacity-60 hover:opacity-100 transition-opacity">
          {LOGO_PLACEHOLDERS.map((logo) => (
            <div
              key={logo.id}
              className="font-mono-tech text-xs md:text-sm tracking-wider uppercase text-[#9CA3AF] hover:text-[#00F0FF] transition-colors cursor-default select-none flex items-center gap-2"
            >
              <span className="w-1.5 h-1.5 bg-[#2E3440] rounded-full" />
              <span>{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
