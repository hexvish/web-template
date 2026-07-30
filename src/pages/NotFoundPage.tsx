import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/common/Button';

interface NotFoundPageProps {
  onNavigate: (pageId: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-[85vh] bg-[#070709] text-[#F7F6F4] flex items-center justify-center pt-32 pb-24 px-6 relative overflow-hidden">
      <div className="relative z-10 max-w-xl w-full bg-[#0E0E12] border border-white/10 p-10 sm:p-14 rounded-sm text-center shadow-[0_30px_70px_rgba(0,0,0,0.8)]">
        <div className="font-sans text-xs text-[#E2DFD8] uppercase tracking-widest mb-3 font-medium">
          PAGE NOT FOUND
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
          Unresolved Route
        </h1>

        <p className="font-sans text-sm text-[#C5C2BD] leading-relaxed mb-8 font-light">
          The requested spatial route or page does not exist within our studio directory.
        </p>

        <Button
          variant="accent"
          size="md"
          icon={ArrowLeft}
          iconPosition="left"
          onClick={() => onNavigate('home')}
          className="w-full sm:w-auto"
        >
          Return to Exhibitions
        </Button>
      </div>
    </div>
  );
};
