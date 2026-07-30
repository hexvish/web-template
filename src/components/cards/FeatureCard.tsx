import React from 'react';
import { motion } from 'framer-motion';
import { Box, Cpu, Waves, Activity, ArrowRight, LucideIcon } from 'lucide-react';
import { CapabilityPlaceholder } from '@/data/placeholderData';

interface FeatureCardProps {
  capability: CapabilityPlaceholder;
  index: number;
  onSelect?: () => void;
}

const iconMap: Record<string, LucideIcon> = {
  Box,
  Cpu,
  Waves,
  Activity,
};

export const FeatureCard: React.FC<FeatureCardProps> = ({ capability, index, onSelect }) => {
  const IconComponent = iconMap[capability.iconName] || Cpu;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onClick={onSelect}
      className="group relative bg-[#0E0E12] border border-white/10 hover:border-white/30 transition-all duration-700 rounded-sm p-8 md:p-10 flex flex-col justify-between cursor-pointer"
    >
      <div>
        {/* Large Visual Icon Header */}
        <div className="w-14 h-14 rounded-sm bg-[#181820] border border-white/15 flex items-center justify-center text-[#E2DFD8] group-hover:bg-[#F7F6F4] group-hover:text-[#070709] transition-colors duration-500 mb-8">
          <IconComponent className="w-6 h-6" />
        </div>

        <h3 className="font-display text-2xl font-bold text-white mb-3 group-hover:text-[#E2DFD8] transition-colors leading-tight">
          {capability.title}
        </h3>

        <p className="text-sm text-[#C5C2BD] leading-relaxed font-light mb-8">
          {capability.summary}
        </p>
      </div>

      <div className="pt-6 border-t border-white/[0.08] flex items-center justify-between font-mono-tech text-xs text-[#E2DFD8] group-hover:text-white uppercase tracking-widest">
        <span>LEARN MORE</span>
        <ArrowRight className="w-4 h-4 text-[#E2DFD8] group-hover:translate-x-1.5 transition-transform" />
      </div>
    </motion.div>
  );
};
