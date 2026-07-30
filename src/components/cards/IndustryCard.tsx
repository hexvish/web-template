import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { IndustryPlaceholder } from '@/data/placeholderData';

interface IndustryCardProps {
  industry: IndustryPlaceholder;
  index: number;
}

export const IndustryCard: React.FC<IndustryCardProps> = ({ industry, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative bg-[#0E0E12] border border-white/10 hover:border-white/30 transition-all duration-700 rounded-sm overflow-hidden flex flex-col h-full"
    >
      {/* Visual Image Header */}
      <div className="relative h-56 w-full overflow-hidden bg-[#070709]">
        <img
          src={industry.imagePlaceholder}
          alt={industry.title}
          className="w-full h-full object-cover opacity-70 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E12] via-transparent to-black/40" />
        <span className="absolute top-4 left-4 font-mono-tech text-xs text-[#E2DFD8] bg-[#070709]/80 px-3 py-1 border border-white/10 rounded-sm">
          0{index + 1}
        </span>
      </div>

      {/* Body Content */}
      <div className="p-8 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="font-display text-2xl font-bold text-white mb-3 group-hover:text-[#E2DFD8] transition-colors">
            {industry.title}
          </h3>

          <p className="text-sm text-[#C5C2BD] leading-relaxed mb-6 font-light">
            {industry.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {industry.useCases.map((useCase, idx) => (
              <span
                key={idx}
                className="font-mono-tech text-[10px] text-[#7E7C77] bg-white/[0.04] px-2.5 py-1 border border-white/10 rounded-sm uppercase tracking-wider"
              >
                {useCase}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-6 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono-tech text-[#C5C2BD] group-hover:text-white">
          <span>EXPLORE SECTOR ARCHITECTURE</span>
          <ArrowRight className="w-4 h-4 text-[#E2DFD8] group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
};
