import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Activity } from 'lucide-react';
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
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onSelect?.(project)}
      className={`group relative bg-[#0D0F14] border border-white/10 hover:border-[#00F0FF]/50 transition-all duration-700 rounded-sm overflow-hidden flex flex-col justify-between cursor-pointer shadow-[0_25px_60px_rgba(0,0,0,0.8)] ${className}`}
    >
      {/* Background Visual Image with Atmospheric Layering */}
      <div className="absolute inset-0 z-0 bg-[#090A0F] overflow-hidden">
        <motion.img
          src={project.heroImage}
          alt={project.title}
          animate={{ scale: isHovered ? 1.06 : 1.01 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-700 filter brightness-90 contrast-110"
        />

        {/* Volumetric Dark Vignette & Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F14] via-[#0D0F14]/70 to-black/30" />
        <div className="absolute inset-0 bg-radial-vignette pointer-events-none" />
      </div>

      {/* Top Header Floating Tags */}
      <div className="relative z-10 p-6 sm:p-8 flex items-start justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-tech text-xs font-semibold tracking-wider text-[#00F0FF] bg-[#090A0F]/80 backdrop-blur-md px-3 py-1 border border-white/10 rounded-sm uppercase">
            {project.category}
          </span>
          <span className="font-mono-tech text-xs text-[#9CA3AF] bg-[#090A0F]/80 backdrop-blur-md px-3 py-1 border border-white/10 rounded-sm">
            {project.code}
          </span>
        </div>

        <div className="w-11 h-11 rounded-full bg-[#090A0F]/80 backdrop-blur-md border border-white/15 group-hover:bg-[#00F0FF] group-hover:border-[#00F0FF] flex items-center justify-center transition-all duration-300 shadow-xl">
          <ArrowUpRight className="w-5 h-5 text-white group-hover:text-[#090A0F] transition-colors" />
        </div>
      </div>

      {/* Bottom Content & Editorial Metrics */}
      <div className="relative z-10 p-6 sm:p-10 lg:p-12 mt-auto">
        <div className="flex items-center gap-2 font-mono-tech text-xs text-[#00F0FF] mb-3">
          <Activity className="w-3.5 h-3.5" />
          <span>{project.location}</span>
          <span className="text-[#6B7280]">•</span>
          <span className="text-[#9CA3AF]">{project.sector}</span>
        </div>

        <h3 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 leading-[1.02]">
          {project.title}
        </h3>

        <p className="text-base sm:text-lg text-[#9CA3AF] max-w-2xl mb-8 leading-relaxed font-normal">
          {project.description}
        </p>

        {/* Spatial Engineering Metrics Ribbon */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/10 bg-[#090A0F]/80 backdrop-blur-xl p-5 rounded-sm">
          {project.metrics.map((metric, idx) => (
            <div key={idx} className="flex flex-col">
              <span className="font-mono-tech text-[10px] text-[#6B7280] uppercase tracking-wider">
                {metric.label.replace('[METRIC / ', '').replace(']', '')}
              </span>
              <span className="font-mono-tech text-base sm:text-lg font-bold text-white mt-1">
                {metric.value} <span className="text-xs font-normal text-[#00F0FF]">{metric.unit}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
