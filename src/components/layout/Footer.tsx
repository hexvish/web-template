import React from 'react';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate: (pageId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#070709] text-[#C5C2BD] border-t border-white/[0.08] z-10 pt-24 pb-16 overflow-hidden">
      {/* Atmospheric Ambient Backdrop Image */}
      <div className="absolute inset-0 z-0 opacity-15 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=2000&auto=format&fit=crop"
          alt="Exhibition Ambient Finish"
          className="w-full h-full object-cover filter brightness-50 contrast-125"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/90 to-[#070709]/70" />
      </div>

      <div className="relative z-10 max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Upper Emotional Closing Statement */}
        <div className="pb-16 border-b border-white/[0.08] max-w-4xl">
          <div className="font-mono-tech text-xs uppercase tracking-widest text-[#E2DFD8] mb-4">
            STUDIO CLOSING STATEMENT
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
            Entering spaces where physical boundaries dissolve.
          </h2>
        </div>

        {/* Minimal Navigation & Locations */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Studio Brand */}
          <div className="space-y-4">
            <div className="font-display text-2xl font-bold text-white tracking-tight">
              EXPERIENTIAL STUDIO
            </div>
            <p className="text-sm text-[#C5C2BD] font-light leading-relaxed">
              Spatial Architecture & Light Installation Architecture.
            </p>
          </div>

          {/* Minimal Navigation */}
          <div className="space-y-3">
            <div className="font-mono-tech text-xs text-[#E2DFD8] uppercase tracking-widest mb-2">
              NAVIGATION
            </div>
            <ul className="space-y-2.5 text-sm font-mono-tech">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">
                  Exhibitions
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('work')} className="hover:text-white transition-colors">
                  Work Archive
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('capabilities')} className="hover:text-white transition-colors">
                  Capabilities
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">
                  Manifesto
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">
                  Inquiries
                </button>
              </li>
            </ul>
          </div>

          {/* Studio Locations */}
          <div className="space-y-3">
            <div className="font-mono-tech text-xs text-[#E2DFD8] uppercase tracking-widest mb-2">
              LOCATIONS
            </div>
            <ul className="space-y-2 text-sm font-mono-tech text-[#C5C2BD]">
              <li>Tokyo • Minato</li>
              <li>London • Shoreditch</li>
              <li>New York • Brooklyn</li>
              <li>Dubai • Design District</li>
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="space-y-3">
            <div className="font-mono-tech text-xs text-[#E2DFD8] uppercase tracking-widest mb-2">
              CONTACT
            </div>
            <div className="text-sm font-mono-tech text-white font-medium">
              inquiries@experiential-studio.com
            </div>
            <button
              onClick={() => onNavigate('contact')}
              className="mt-2 font-mono-tech text-xs text-[#E2DFD8] hover:text-white underline uppercase tracking-widest block"
            >
              [ INITIATE DIALOGUE ]
            </button>
          </div>
        </div>

        {/* Bottom Legal & Scroll Top */}
        <div className="pt-8 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 font-mono-tech text-xs text-[#7E7C77]">
          <div>
            © {new Date().getFullYear()} EXPERIENTIAL STUDIO TEMPLATE. ALL RIGHTS RESERVED.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-[#C5C2BD] hover:text-white transition-colors uppercase tracking-widest"
          >
            <span>RETURN TO TOP</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
