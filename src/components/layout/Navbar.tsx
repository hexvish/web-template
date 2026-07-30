import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Button } from '../common/Button';

interface NavbarProps {
  activePage: string;
  onNavigate: (pageId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activePage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Overview' },
    { id: 'work', label: 'Work Archive' },
    { id: 'capabilities', label: 'Capabilities' },
    { id: 'about', label: 'Studio Philosophy' },
    { id: 'contact', label: 'Inquire' },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#070709]/85 backdrop-blur-md py-4 border-b border-white/[0.08] shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
            : 'bg-transparent py-7 md:py-9'
        }`}
      >
        <div className="max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16 flex items-center justify-between">
          {/* Acemetrics Brand Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="w-8 h-8 rounded-full bg-[#0E0E12] border border-white/20 group-hover:border-[#F7F6F4] group-hover:bg-[#F7F6F4] flex items-center justify-center transition-all duration-300">
              <span className="w-2 h-2 rounded-full bg-[#F7F6F4] group-hover:bg-[#070709] transition-colors" />
            </div>
            <div className="flex flex-col text-left">
              <span className="font-sans text-sm tracking-[0.25em] font-bold text-white uppercase group-hover:text-[#E2DFD8] transition-colors">
                ACEMETRICS
              </span>
              <span className="font-sans text-[9px] tracking-widest text-[#C5C2BD] uppercase font-medium">
                EXPERIENTIAL TECHNOLOGY
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#0E0E12]/80 backdrop-blur-md border border-white/10 px-5 py-2 rounded-full">
            {navLinks.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative px-4 py-1.5 font-sans text-xs uppercase tracking-wider transition-colors duration-300 font-medium ${
                    isActive ? 'text-white' : 'text-[#C5C2BD] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 bg-[#181820] border border-white/15 rounded-full z-0"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Header Action CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Button
              variant="primary"
              size="sm"
              icon={ArrowUpRight}
              onClick={() => handleNavClick('contact')}
            >
              Start a Conversation
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-white hover:text-[#E2DFD8] focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-[#070709]/98 backdrop-blur-2xl pt-28 px-6 pb-12 flex flex-col justify-between md:hidden"
          >
            <div className="flex flex-col space-y-6">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`text-left font-sans text-2xl font-bold tracking-tight transition-colors ${
                    activePage === link.id ? 'text-[#F7F6F4]' : 'text-[#C5C2BD]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="pt-8 border-t border-white/10 space-y-4">
              <Button
                variant="primary"
                size="lg"
                className="w-full justify-center"
                icon={ArrowUpRight}
                onClick={() => handleNavClick('contact')}
              >
                Start a Conversation
              </Button>

              <div className="text-center font-sans text-xs text-[#C5C2BD]">
                inquiries@acemetrics.io
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
