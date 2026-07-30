import React, { useState, useEffect } from 'react';
import { Cpu, Terminal, ArrowUp, Globe } from 'lucide-react';

interface FooterProps {
  onNavigate: (pageId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [utcTime, setUtcTime] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setUtcTime(now.toUTCString().slice(17, 25) + ' UTC');
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#090A0F] text-[#9CA3AF] border-t border-white/[0.07] relative z-10 pt-16 pb-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Top Telemetry Bar */}
        <div className="pb-12 border-b border-white/[0.07] flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-[#00F0FF] animate-pulse" />
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[#F3F4F6]">
              [ STUDIO STATUS: AVAILABILITY Q3 / Q4 2026 ]
            </span>
          </div>

          <div className="flex items-center gap-6 font-mono-tech text-xs text-[#9CA3AF]">
            <span className="flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-[#00F0FF]" />
              TIME: <strong className="text-white">{utcTime || '12:00:00 UTC'}</strong>
            </span>
            <span className="hidden sm:inline text-[#2E3440]">|</span>
            <span className="hidden sm:inline">
              BUILD: <strong className="text-[#00F0FF]">v2.4.0-PROD</strong>
            </span>
          </div>
        </div>

        {/* Multi-Column Layout */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Col 1 & 2: Studio Overview */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2 text-white font-display text-xl font-bold">
              <Cpu className="w-5 h-5 text-[#00F0FF]" />
              <span>[ EXPERIENTIAL_STUDIO ]</span>
            </div>

            <p className="text-sm text-[#9CA3AF] max-w-md leading-relaxed font-normal">
              [PLACEHOLDER_COPY / A reusable, production-grade website template designed for experiential technology studios, kinetic architecture, real-time spatial graphics, and immersive environments.]
            </p>

            <div className="pt-2 font-mono-tech text-xs text-[#6B7280]">
              [ SPECIFICATION: REACT + TAILWIND + FRAMER MOTION + TS ]
            </div>
          </div>

          {/* Col 3: Navigation Links */}
          <div className="space-y-3">
            <div className="font-mono-tech text-xs text-[#00F0FF] uppercase tracking-wider mb-2">
              // ARCHIVE MATRIX
            </div>
            <ul className="space-y-2 text-sm font-mono-tech">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">
                  [ 01 ] Overview
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('work')} className="hover:text-white transition-colors">
                  [ 02 ] Work Listing
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('capabilities')} className="hover:text-white transition-colors">
                  [ 03 ] Engineering Pillars
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">
                  [ 04 ] Philosophy & Manifesto
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">
                  [ 05 ] Contact & Inquiries
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Studio Hub Locations */}
          <div className="space-y-3">
            <div className="font-mono-tech text-xs text-[#00F0FF] uppercase tracking-wider mb-2">
              // LAB LOCATIONS
            </div>
            <ul className="space-y-2 text-sm font-mono-tech text-[#9CA3AF]">
              <li>[ TOKYO / MINATO ]</li>
              <li>[ LONDON / SHOREDITCH ]</li>
              <li>[ NEW YORK / BROOKLYN ]</li>
              <li>[ DUBAI / DESIGN DISTRICT ]</li>
            </ul>
          </div>

          {/* Col 5: Technical Metrics */}
          <div className="space-y-3">
            <div className="font-mono-tech text-xs text-[#00F0FF] uppercase tracking-wider mb-2">
              // SYSTEM STANDARDS
            </div>
            <div className="space-y-2 font-mono-tech text-xs bg-[#111319] p-4 border border-white/10 rounded-sm">
              <div className="flex justify-between">
                <span className="text-[#6B7280]">LATENCY</span>
                <span className="text-white">&lt; 0.4ms</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B7280]">REFRESH</span>
                <span className="text-white">240Hz</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B7280]">AUDIO</span>
                <span className="text-white">64-Channel</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#6B7280]">UPTIME</span>
                <span className="text-[#00F0FF]">99.99%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 border-t border-white/[0.07] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-tech text-xs text-[#6B7280]">
          <div>
            © {new Date().getFullYear()} [ EXPERIENTIAL_TECH_TEMPLATE ]. ALL PLACEHOLDER DATA RIGHTS RESERVED.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-[#9CA3AF] hover:text-[#00F0FF] transition-colors"
          >
            <span>[ RETURN TO TOP ]</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
