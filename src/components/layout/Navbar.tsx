import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sliders, ArrowUpRight, Cpu } from 'lucide-react';
import { Button } from '../common/Button';

interface NavbarProps {
  activePage: string;
  onNavigate: (pageId: string) => void;
  onToggleInspector?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
  onToggleInspector,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Overview' },
    { id: 'work', label: 'Work Archive' },
    { id: 'capabilities', label: 'Capabilities' },
    { id: 'about', label: 'Studio Philosophy' },
    { id: 'contact', label: 'Inquiries' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#090A0F]/85 backdrop-blur-xl border-b border-white/[0.07] py-4 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between">
          {/* Logo / Studio Brand Placeholder */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="w-8 h-8 rounded-sm bg-[#111319] border border-white/15 flex items-center justify-center text-[#00F0FF] group-hover:border-[#00F0FF] transition-colors">
              <Cpu className="w-4 h-4" />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-display text-lg font-bold tracking-tight text-white group-hover:text-[#00F0FF] transition-colors">
                [ STUDIO_FRAMEWORK ]
              </span>
              <span className="font-mono-tech text-[9px] text-[#6B7280]">
                EXPERIENTIAL TECH KIT v2.4
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#111319]/80 border border-white/[0.07] p-1.5 rounded-sm backdrop-blur-md">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative font-mono-tech text-xs uppercase tracking-wider px-4 py-2 rounded-sm transition-all duration-300 ${
                    isActive ? 'text-[#090A0F] font-semibold' : 'text-[#9CA3AF] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-[#F3F4F6] rounded-sm"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Inspector Toggle Button */}
            {onToggleInspector && (
              <button
                onClick={onToggleInspector}
                className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-wider text-[#9CA3AF] hover:text-[#00F0FF] bg-[#111319] border border-white/10 hover:border-[#00F0FF]/40 px-3 py-2 rounded-sm transition-colors"
                title="Open Design System Token Inspector"
              >
                <Sliders className="w-3.5 h-3.5 text-[#00F0FF]" />
                <span>TOKENS</span>
              </button>
            )}

            <Button
              variant="accent"
              size="sm"
              icon={ArrowUpRight}
              onClick={() => handleNavClick('contact')}
            >
              [ INQUIRE ]
            </Button>
          </div>

          {/* Mobile Menu & Inspector Buttons */}
          <div className="flex lg:hidden items-center gap-2">
            {onToggleInspector && (
              <button
                onClick={onToggleInspector}
                className="p-2 text-[#00F0FF] bg-[#111319] border border-white/10 rounded-sm"
              >
                <Sliders className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 text-white bg-[#111319] border border-white/15 rounded-sm hover:border-[#00F0FF] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Redesigned Touch-First Mobile Overlay Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-[#090A0F] pt-28 px-6 pb-10 flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            <div className="space-y-6">
              <div className="font-mono-tech text-xs text-[#00F0FF] pb-2 border-b border-white/10">
                [ NAVIGATION MATRIX ]
              </div>

              <div className="flex flex-col gap-3">
                {navItems.map((item, index) => {
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={`flex items-center justify-between text-left p-4 rounded-sm border transition-all ${
                        isActive
                          ? 'bg-[#1D212A] border-[#00F0FF] text-[#00F0FF]'
                          : 'bg-[#111319] border-white/10 text-white'
                      }`}
                    >
                      <span className="font-display text-xl font-bold">
                        {item.label}
                      </span>
                      <span className="font-mono-tech text-xs opacity-60">
                        0{index + 1} //
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 space-y-4">
              <div className="flex items-center justify-between font-mono-tech text-xs text-[#9CA3AF]">
                <span>[ STUDIO STATUS ]</span>
                <span className="text-[#00F0FF] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse" />
                  AVAILABLE Q3/Q4
                </span>
              </div>

              <Button
                variant="accent"
                size="lg"
                className="w-full justify-center"
                icon={ArrowUpRight}
                onClick={() => handleNavClick('contact')}
              >
                [ START PROJECT INQUIRY ]
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
