import React, { useState, useEffect } from 'react';
import { ArrowUp, Globe } from 'lucide-react';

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
    <footer className="bg-[#070709] text-[#C5C2BD] border-t border-white/[0.08] relative z-10 pt-20 pb-12">
      <div className="max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Top Telemetry Bar */}
        <div className="pb-12 border-b border-white/[0.08] flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-[#E2DFD8] animate-pulse" />
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[#F7F6F4]">
              STUDIO STATUS: COMMISSIONS OPEN FOR 2026
            </span>
          </div>

          <div className="flex items-center gap-6 font-mono-tech text-xs text-[#C5C2BD]">
            <span className="flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-[#E2DFD8]" />
              UNIVERSAL TIME: <strong className="text-white">{utcTime || '12:00:00 UTC'}</strong>
            </span>
          </div>
        </div>

        {/* Multi-Column Layout */}
        <div className="py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Col 1 & 2: Studio Overview */}
          <div className="lg:col-span-2 space-y-5">
            <div className="font-display text-2xl font-bold text-white tracking-tight">
              EXPERIENTIAL STUDIO
            </div>

            <p className="text-base text-[#C5C2BD] max-w-md leading-relaxed font-light">
              We design and engineer physical spaces where light, sound, and kinetic hardware dissolve into extraordinary human experiences.
            </p>
          </div>

          {/* Col 3: Navigation Links */}
          <div className="space-y-4">
            <div className="font-mono-tech text-xs text-[#E2DFD8] uppercase tracking-widest mb-2">
              EXHIBITIONS
            </div>
            <ul className="space-y-2.5 text-sm font-mono-tech">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">
                  01  •  Exhibitions
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('work')} className="hover:text-white transition-colors">
                  02  •  Work Archive
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('capabilities')} className="hover:text-white transition-colors">
                  03  •  Capabilities
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">
                  04  •  Manifesto
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">
                  05  •  Inquiries
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Studio Hub Locations */}
          <div className="space-y-4">
            <div className="font-mono-tech text-xs text-[#E2DFD8] uppercase tracking-widest mb-2">
              GLOBAL LABS
            </div>
            <ul className="space-y-2.5 text-sm font-mono-tech text-[#C5C2BD]">
              <li>Tokyo  •  Minato</li>
              <li>London  •  Shoreditch</li>
              <li>New York  •  Brooklyn</li>
              <li>Dubai  •  Design District</li>
            </ul>
          </div>

          {/* Col 5: Technical Metrics */}
          <div className="space-y-4">
            <div className="font-mono-tech text-xs text-[#E2DFD8] uppercase tracking-widest mb-2">
              STANDARDS
            </div>
            <div className="space-y-3 font-mono-tech text-xs bg-[#0E0E12] p-5 border border-white/10 rounded-sm">
              <div className="flex justify-between">
                <span className="text-[#7E7C77]">Response</span>
                <span className="text-white">&lt; 0.4ms</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7E7C77]">Fidelity</span>
                <span className="text-white">240 FPS</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7E7C77]">Permanence</span>
                <span className="text-[#E2DFD8]">99.99%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-tech text-xs text-[#7E7C77]">
          <div>
            © {new Date().getFullYear()} EXPERIENTIAL STUDIO TEMPLATE. ALL RIGHTS RESERVED.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-[#C5C2BD] hover:text-white transition-colors"
          >
            <span>RETURN TO TOP</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
