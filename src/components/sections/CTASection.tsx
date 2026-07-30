import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Shield, Cpu } from 'lucide-react';
import { Button } from '../common/Button';

interface CTASectionProps {
  onInquire?: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onInquire }) => {
  return (
    <section className="relative py-24 md:py-36 bg-[#090A0F] overflow-hidden border-t border-white/[0.07]">
      {/* Background Engineering Grid & Glow */}
      <div className="absolute inset-0 grid-bg-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#00F0FF]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="bg-[#111319] border border-white/[0.1] hover:border-[#00F0FF]/40 transition-colors duration-500 rounded-sm p-8 sm:p-12 lg:p-20 corner-crosshairs">
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
            {/* Tech Index Tag */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-widest text-[#00F0FF] bg-[#090A0F] border border-white/10 px-3.5 py-1.5 rounded-sm mb-6"
            >
              <Cpu className="w-4 h-4 text-[#00F0FF]" />
              <span>[ PROJECT INITIATION PROTOCOL ]</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-display text-3xl sm:text-5xl lg:text-7xl font-bold tracking-tight text-white leading-[1.02] mb-6"
            >
              ENGINEERING IMMERSIVE SPATIAL ENVIRONMENTS.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-base md:text-xl text-[#9CA3AF] max-w-2xl mb-10 leading-relaxed font-normal"
            >
              [PLACEHOLDER_COPY / Partner with our studio to conceptualize, fabricate, and deploy production-grade interactive architecture.]
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <Button
                variant="accent"
                size="lg"
                icon={ArrowUpRight}
                onClick={onInquire}
                className="w-full sm:w-auto"
              >
                [ INITIATE INQUIRY ]
              </Button>

              <Button
                variant="secondary"
                size="lg"
                icon={Shield}
                iconPosition="left"
                onClick={onInquire}
                className="w-full sm:w-auto"
              >
                [ TECHNICAL SPECS PDF ]
              </Button>
            </motion.div>

            {/* Benchmark Footer Badges */}
            <div className="mt-12 pt-8 border-t border-white/[0.05] grid grid-cols-2 md:grid-cols-4 gap-6 w-full text-center">
              <div>
                <div className="font-mono-tech text-[10px] text-[#6B7280]">RESPONSE STANDARD</div>
                <div className="font-mono-tech text-xs text-[#00F0FF] mt-1">&lt; 24 HOURS</div>
              </div>
              <div>
                <div className="font-mono-tech text-[10px] text-[#6B7280]">HARDWARE UPTIME</div>
                <div className="font-mono-tech text-xs text-white mt-1">99.99% GUARANTEE</div>
              </div>
              <div>
                <div className="font-mono-tech text-[10px] text-[#6B7280]">GLOBAL DEPLOYMENT</div>
                <div className="font-mono-tech text-xs text-white mt-1">APAC / EMEA / AMER</div>
              </div>
              <div>
                <div className="font-mono-tech text-[10px] text-[#6B7280]">CODE ARCHITECTURE</div>
                <div className="font-mono-tech text-xs text-white mt-1">100% CUSTOM FPGA/DSP</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
