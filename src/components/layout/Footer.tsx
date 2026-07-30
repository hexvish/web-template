import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '../common/Button';

interface FooterProps {
  onNavigate: (pageId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const offices = [
    { city: 'Tokyo', address: 'Minato-ku Spatial Architecture District', tz: 'JST (UTC +9)' },
    { city: 'London', address: 'Shoreditch Kinetic Architecture Hub', tz: 'BST (UTC +1)' },
    { city: 'New York', address: 'Brooklyn Spatial Research Facility', tz: 'EDT (UTC -4)' },
  ];

  return (
    <footer className="bg-[#070709] border-t border-white/[0.08] text-[#C5C2BD] pt-24 pb-16 font-sans">
      <div className="max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Main Footer Top Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 pb-20 border-b border-white/[0.08]">
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#0E0E12] border border-white/20 flex items-center justify-center">
                <span className="w-2 h-2 rounded-full bg-[#F7F6F4]" />
              </div>
              <span className="font-sans text-lg tracking-[0.25em] font-bold text-white uppercase">
                ACEMETRICS
              </span>
            </div>

            <p className="text-sm md:text-base text-[#C5C2BD] leading-relaxed max-w-md font-light">
              Acemetrics designs and engineers physical installations, kinetic architecture, real-time light arrays, and spatial audio environments worldwide.
            </p>

            <div className="pt-2">
              <Button
                variant="primary"
                size="md"
                icon={ArrowUpRight}
                onClick={() => onNavigate('contact')}
              >
                Start a Conversation
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-4">
            <div className="font-sans text-xs text-[#E2DFD8] uppercase tracking-widest font-medium">
              Navigation
            </div>
            <ul className="space-y-3 font-sans text-xs md:text-sm">
              <li>
                <button
                  onClick={() => onNavigate('home')}
                  className="hover:text-white transition-colors"
                >
                  Overview
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('work')}
                  className="hover:text-white transition-colors"
                >
                  Work Archive
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('capabilities')}
                  className="hover:text-white transition-colors"
                >
                  Studio Capabilities
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors"
                >
                  Studio Philosophy
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors"
                >
                  Inquire
                </button>
              </li>
            </ul>
          </div>

          {/* Global Studios */}
          <div className="lg:col-span-4 space-y-4">
            <div className="font-sans text-xs text-[#E2DFD8] uppercase tracking-widest font-medium">
              Global Studios
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-1">
              {offices.map((off, idx) => (
                <div key={idx} className="space-y-1 font-sans text-xs">
                  <div className="font-bold text-white">{off.city}</div>
                  <div className="text-[#C5C2BD] text-[11px] leading-tight">{off.address}</div>
                  <div className="text-[#7E7C77] text-[10px]">{off.tz}</div>
                </div>
              ))}
            </div>

            <div className="pt-6 font-sans text-xs text-[#C5C2BD]">
              General Inquiries:{' '}
              <a href="mailto:inquiries@acemetrics.io" className="text-white underline">
                inquiries@acemetrics.io
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Copyright Row */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-4 font-sans text-xs text-[#7E7C77]">
          <div>
            © {new Date().getFullYear()} ACEMETRICS. ALL RIGHTS RESERVED.
          </div>

          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#C5C2BD] transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-[#C5C2BD] transition-colors">
              Terms of Engagement
            </a>
            <a href="#" className="hover:text-[#C5C2BD] transition-colors">
              Security Compliance
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
