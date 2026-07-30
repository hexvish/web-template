import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '../common/Button';

interface CTASectionProps {
  onInquire?: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onInquire }) => {
  return (
    <section className="relative py-32 md:py-48 bg-[#070709] overflow-hidden border-t border-white/[0.08]">
      {/* Ambient Lighting Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#E2DFD8]/5 blur-[180px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16">
        <div className="bg-[#0E0E12] border border-white/10 hover:border-white/30 transition-colors duration-700 rounded-sm p-10 sm:p-16 lg:p-24 shadow-[0_35px_90px_rgba(0,0,0,0.9)]">
          <div className="max-w-5xl mx-auto text-center flex flex-col items-center">
            {/* Tag */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 font-sans text-xs uppercase tracking-widest text-[#E2DFD8] bg-[#070709] border border-white/15 px-5 py-2 rounded-full mb-8 font-medium"
            >
              <span className="w-2 h-2 rounded-full bg-[#E2DFD8] animate-pulse" />
              <span>Let&apos;s Build Something Together</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[0.96] mb-8"
            >
              ENGINEERING EXTRAORDINARY PHYSICAL EXPERIENCES.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-lg md:text-2xl text-[#C5C2BD] max-w-3xl mb-12 leading-relaxed font-light"
            >
              Partner with our studio to conceptualize, fabricate, and deploy production-grade interactive spatial architecture.
            </motion.p>

            {/* Action Button */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Button
                variant="accent"
                size="lg"
                icon={ArrowUpRight}
                onClick={onInquire}
              >
                Start a Conversation
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
