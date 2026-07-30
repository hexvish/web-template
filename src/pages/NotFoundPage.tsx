import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, ArrowLeft, Terminal } from 'lucide-react';
import { Button } from '@/components/common/Button';

interface NotFoundPageProps {
  onNavigate: (pageId: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-[85vh] bg-[#090A0F] text-[#F3F4F6] flex items-center justify-center pt-28 pb-20 px-4 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[250px] bg-[#00F0FF]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-xl w-full bg-[#111319] border border-white/10 p-8 sm:p-12 rounded-sm text-center corner-crosshairs">
        <div className="w-14 h-14 rounded-sm bg-[#00F0FF]/10 border border-[#00F0FF]/30 flex items-center justify-center text-[#00F0FF] mx-auto mb-6">
          <AlertTriangle className="w-7 h-7" />
        </div>

        <div className="font-mono-tech text-xs text-[#00F0FF] uppercase tracking-widest mb-2">
          [ ERROR 404 // COORDINATE UNRESOLVED ]
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
          MATRIX VOID
        </h1>

        <p className="font-mono-tech text-xs text-[#9CA3AF] leading-relaxed mb-8">
          [PLACEHOLDER_ERROR / The requested spatial coordinate or route parameter does not exist within the active site manifest.]
        </p>

        <Button
          variant="accent"
          size="md"
          icon={ArrowLeft}
          iconPosition="left"
          onClick={() => onNavigate('home')}
          className="w-full sm:w-auto"
        >
          [ RE-INITIALIZE AT OVERVIEW ]
        </Button>
      </div>
    </div>
  );
};
