import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ProjectPlaceholder } from '@/data/placeholderData';

interface BentoCardProps {
  project: ProjectPlaceholder;
  onSelect?: (project: ProjectPlaceholder) => void;
  className?: string;
}

export const BentoCard: React.FC<BentoCardProps> = ({
  project,
  onSelect,
  className = '',
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelect?.(project)}
      className={`group relative bg-[#0E0E12] border border-white/10 hover:border-white/40 transition-all duration-700 rounded-sm overflow-hidden flex flex-col justify-between cursor-pointer shadow-[0_35px_80px_rgba(0,0,0,0.85)] ${className}`}
    >
      {/* Background Gallery Image */}
      <div className="absolute inset-0 z-0 bg-[#070709] overflow-hidden">
        <motion.img
          src={project.heroImage}
          alt={project.title}
          animate={{ scale: isHovered ? 1.05 : 1.01 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full object-cover opacity-65 group-hover:opacity-85 transition-opacity duration-700 filter brightness-90 contrast-110"
        />

        {/* Ambient Dark Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E12] via-[#0E0E12]/60 to-black/30" />
        <div className="absolute inset-0 bg-radial-vignette pointer-events-none" />
      </div>

      {/* Top Header Badges */}
      <div className="relative z-10 p-8 sm:p-10 flex items-start justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="font-sans text-xs font-medium tracking-wide text-[#F7F6F4] bg-[#070709]/80 backdrop-blur-md px-4 py-1.5 border border-white/15 rounded-full uppercase">
            {project.category}
          </span>
          <span className="font-sans text-xs text-[#C5C2BD] bg-[#070709]/80 backdrop-blur-md px-3.5 py-1.5 border border-white/10 rounded-full">
            {project.location}
          </span>
        </div>

        <div className="w-12 h-12 rounded-full bg-[#070709]/80 backdrop-blur-md border border-white/20 group-hover:bg-[#F7F6F4] group-hover:border-[#F7F6F4] flex items-center justify-center transition-all duration-500 shadow-2xl">
          <ArrowUpRight className="w-5 h-5 text-white group-hover:text-[#070709] transition-colors" />
        </div>
      </div>

      {/* Bottom Content & Gallery Placard Metrics */}
      <div className="relative z-10 p-8 sm:p-12 lg:p-14 mt-auto">
        <div className="font-sans text-xs text-[#E2DFD8] mb-3 font-medium">
          {project.subtitle}
        </div>

        <h3 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 leading-[0.96]">
          {project.title}
        </h3>

        <p className="text-base sm:text-xl text-[#C5C2BD] max-w-3xl mb-10 leading-relaxed font-light">
          {project.description}
        </p>

        {/* Hover Reveal Metric Strip */}
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 grid grid-cols-2 sm:grid-cols-4 gap-6 pt-6 border-t border-white/15 bg-[#070709]/80 backdrop-blur-xl p-6 rounded-sm">
          {project.metrics.map((metric, idx) => (
            <div key={idx} className="flex flex-col">
              <span className="font-sans text-[11px] text-[#7E7C77] uppercase tracking-wider font-medium">
                {metric.label}
              </span>
              <span className="font-sans text-base sm:text-lg font-bold text-[#F7F6F4] mt-1">
                {metric.value} <span className="text-xs font-normal text-[#E2DFD8]">{metric.unit}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
