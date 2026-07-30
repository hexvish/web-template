import React from 'react';
import { motion } from 'framer-motion';
import { Box, Cpu, Waves, Activity, CheckCircle2, LucideIcon } from 'lucide-react';
import { CapabilityPlaceholder } from '@/data/placeholderData';

interface FeatureCardProps {
  capability: CapabilityPlaceholder;
  index: number;
}

const iconMap: Record<string, LucideIcon> = {
  Box,
  Cpu,
  Waves,
  Activity,
};

export const FeatureCard: React.FC<FeatureCardProps> = ({ capability, index }) => {
  const IconComponent = iconMap[capability.iconName] || Cpu;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative bg-[#0E0E12] border border-white/10 hover:border-white/30 transition-all duration-700 rounded-sm p-8 flex flex-col justify-between"
    >
      <div>
        {/* Header Index & Icon */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-sm bg-[#181820] border border-white/15 flex items-center justify-center text-[#E2DFD8] group-hover:bg-[#F7F6F4] group-hover:text-[#070709] transition-colors duration-500">
              <IconComponent className="w-5 h-5" />
            </div>
            <span className="font-mono-tech text-xs text-[#7E7C77]">
              0{index + 1}
            </span>
          </div>

          <span className="font-mono-tech text-[10px] text-[#C5C2BD] bg-white/5 px-2.5 py-1 border border-white/10 rounded-sm uppercase tracking-widest">
            {capability.metricsSpec}
          </span>
        </div>

        <h3 className="font-display text-2xl font-bold text-white mb-4 group-hover:text-[#E2DFD8] transition-colors">
          {capability.title}
        </h3>

        <p className="text-sm text-[#C5C2BD] leading-relaxed mb-8 font-light">
          {capability.summary}
        </p>

        {/* Features Checklist */}
        <div className="space-y-3 pt-6 border-t border-white/[0.08]">
          {capability.features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-3 text-xs font-mono-tech text-[#9C9890]">
              <CheckCircle2 className="w-4 h-4 text-[#E2DFD8] shrink-0" />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
