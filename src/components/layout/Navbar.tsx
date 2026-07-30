import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Button } from '../common/Button';

interface NavbarProps {
  activePage: string;
  onNavigate: (pageId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onNavigate,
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
    { id: 'home', label: 'Exhibitions' },
    { id: 'work', label: 'Work Archive' },
    { id: 'capabilities', label: 'Capabilities' },
    { id: 'about', label: 'Manifesto' },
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
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-700 ${
          isScrolled
            ? 'bg-[#070709]/85 backdrop-blur-xl border-b border-white/[0.08] py-4 shadow-[0_15px_40px_rgba(0,0,0,0.9)]'
            : 'bg-transparent py-7'
        }`}
      >
        <div className="max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16 flex items-center justify-between">
          {/* Studio Brand Header */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-[#E2DFD8] group-hover:scale-125 transition-transform" />
            <div className="flex flex-col text-left">
              <span className="font-display text-lg font-bold tracking-tight text-white group-hover:text-[#E2DFD8] transition-colors">
                EXPERIENTIAL STUDIO
              </span>
              <span className="font-mono-tech text-[9px] tracking-widest text-[#7E7C77] uppercase">
                SPATIAL ARCHITECTURE & LIGHT
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-2 bg-[#0E0E12]/80 border border-white/[0.08] p-1.5 rounded-full backdrop-blur-xl">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative font-mono-tech text-xs uppercase tracking-widest px-5 py-2 rounded-full transition-all duration-500 ${
                    isActive ? 'text-[#070709] font-bold' : 'text-[#C5C2BD] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-[#F7F6F4] rounded-full"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Desktop Direct Action Button */}
          <div className="hidden lg:flex items-center gap-4">
            <Button
              variant="accent"
              size="sm"
              icon={ArrowUpRight}
              onClick={() => handleNavClick('contact')}
            >
              [ INQUIRE ]
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-3 text-white bg-[#0E0E12] border border-white/15 rounded-sm hover:border-white transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Touch-First Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-30 bg-[#070709] pt-32 px-8 pb-12 flex flex-col justify-between overflow-y-auto lg:hidden"
          >
            <div className="space-y-8">
              <div className="font-mono-tech text-xs text-[#E2DFD8] pb-3 border-b border-white/10 uppercase tracking-widest">
                EXHIBITION MATRIX
              </div>

              <div className="flex flex-col gap-4">
                {navItems.map((item, index) => {
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleNavClick(item.id)}
                      className={`flex items-center justify-between text-left p-5 rounded-sm border transition-all ${
                        isActive
                          ? 'bg-[#181820] border-[#E2DFD8] text-[#F7F6F4]'
                          : 'bg-[#0E0E12] border-white/10 text-[#C5C2BD]'
                      }`}
                    >
                      <span className="font-display text-2xl font-bold">
                        {item.label}
                      </span>
                      <span className="font-mono-tech text-xs opacity-50">
                        0{index + 1}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-white/10 space-y-4">
              <Button
                variant="accent"
                size="lg"
                className="w-full justify-center"
                icon={ArrowUpRight}
                onClick={() => handleNavClick('contact')}
              >
                [ START INQUIRY ]
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
