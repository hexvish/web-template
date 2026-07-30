import React from 'react';
import { motion } from 'framer-motion';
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
      className="group relative bg-[#0E0E12] border border-white/10 hover:border-white/30 transition-all duration-700 rounded-sm overflow-hidden flex flex-col h-full cursor-pointer"
    >
      {/* Dominant Image Header */}
      <div className="relative h-64 w-full overflow-hidden bg-[#070709]">
        <img
          src={industry.imagePlaceholder}
          alt={industry.title}
          className="w-full h-full object-cover opacity-75 group-hover:opacity-95 group-hover:scale-105 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E12] via-transparent to-transparent" />
      </div>

      {/* Body Content: Title & One Sentence */}
      <div className="p-8 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="font-display text-2xl font-bold text-white mb-3 group-hover:text-[#E2DFD8] transition-colors">
            {industry.title}
          </h3>

          <p className="text-sm text-[#C5C2BD] leading-relaxed font-light">
            {industry.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};
