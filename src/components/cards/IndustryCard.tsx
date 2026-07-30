import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Layers } from 'lucide-react';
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
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative bg-[#111319] border border-white/[0.07] hover:border-[#00F0FF]/40 transition-all duration-500 rounded-sm overflow-hidden flex flex-col h-full"
    >
      {/* Visual Image Header */}
      <div className="relative h-48 w-full overflow-hidden bg-[#090A0F]">
        <img
          src={industry.imagePlaceholder}
          alt={industry.title}
          className="w-full h-full object-cover opacity-60 group-hover:opacity-85 group-hover:scale-105 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111319] via-transparent to-black/40" />
        <span className="absolute top-4 left-4 font-mono-tech text-xs text-[#00F0FF] bg-[#090A0F]/80 px-2.5 py-1 border border-white/10 rounded-sm">
          {industry.code}
        </span>
      </div>

      {/* Body Content */}
      <div className="p-6 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="font-display text-xl font-bold text-white mb-2 group-hover:text-[#00F0FF] transition-colors">
            {industry.title}
          </h3>

          <p className="text-xs md:text-sm text-[#9CA3AF] leading-relaxed mb-4">
            {industry.description}
          </p>

          {/* Use Case Tags */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {industry.useCases.map((useCase, idx) => (
              <span
                key={idx}
                className="font-mono-tech text-[10px] text-[#6B7280] bg-white/[0.04] px-2 py-0.5 border border-white/10 rounded-sm"
              >
                {useCase.replace('[USE_CASE / ', '').replace(']', '')}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-white/[0.05] flex items-center justify-between text-xs font-mono-tech text-[#9CA3AF] group-hover:text-white">
          <span>[ EXPLORE SECTOR ARCHITECTURE ]</span>
          <ArrowRight className="w-4 h-4 text-[#00F0FF] group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
};
