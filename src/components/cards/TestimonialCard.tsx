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
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="bg-[#0E0E12] border border-white/10 hover:border-white/30 transition-all duration-500 rounded-sm p-8 md:p-10 relative overflow-hidden"
    >
      <Quote className="w-12 h-12 text-white/10 absolute top-8 right-8 pointer-events-none" />

      <p className="font-sans text-xl md:text-2xl text-[#F7F6F4] font-light italic leading-relaxed mb-10 relative z-10">
        {testimonial.quotePlaceholder}
      </p>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-8 border-t border-white/[0.08] relative z-10">
        <div>
          <div className="font-sans text-xs text-[#E2DFD8] font-semibold uppercase tracking-wider">
            {testimonial.authorTitle}
          </div>
          <div className="font-sans text-xs text-[#7E7C77] mt-1">
            {testimonial.sectorGroup}
          </div>
        </div>

        <div className="inline-flex items-center gap-2 bg-[#070709] border border-white/15 px-4 py-2 rounded-full">
          <ShieldCheck className="w-4 h-4 text-[#E2DFD8]" />
          <span className="font-sans text-xs text-white uppercase tracking-wider font-medium">
            {testimonial.metricImpact}
          </span>
        </div>
      </div>
    </motion.div>
  );
};
