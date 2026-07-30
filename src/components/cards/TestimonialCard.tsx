import React from 'react';
import { motion } from 'framer-motion';
import { Quote, ShieldCheck } from 'lucide-react';
import { TestimonialPlaceholder } from '@/data/placeholderData';

interface TestimonialCardProps {
  testimonial: TestimonialPlaceholder;
}

export const TestimonialCard: React.FC<TestimonialCardProps> = ({ testimonial }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="bg-[#111319] border border-white/[0.07] hover:border-[#00F0FF]/30 transition-all duration-300 rounded-sm p-8 md:p-10 relative overflow-hidden corner-crosshairs"
    >
      <Quote className="w-10 h-10 text-[#00F0FF]/20 absolute top-6 right-6 pointer-events-none" />

      <p className="font-display text-lg md:text-xl text-[#F3F4F6] italic leading-relaxed mb-8 relative z-10">
        {testimonial.quotePlaceholder}
      </p>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/[0.05] relative z-10">
        <div>
          <div className="font-mono-tech text-xs text-[#00F0FF] font-semibold">
            {testimonial.authorTitle}
          </div>
          <div className="font-mono-tech text-xs text-[#9CA3AF] mt-0.5">
            {testimonial.sectorGroup}
          </div>
        </div>

        <div className="inline-flex items-center gap-2 bg-[#090A0F] border border-white/10 px-3 py-1.5 rounded-sm">
          <ShieldCheck className="w-4 h-4 text-[#00F0FF]" />
          <span className="font-mono-tech text-[10px] text-white uppercase tracking-wider">
            {testimonial.metricImpact}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
