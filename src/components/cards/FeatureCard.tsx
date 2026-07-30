import React from 'react';
import { motion } from 'framer-motion';
import { Box, Cpu, Waves, Activity, CheckCircle2, LucideIcon } from 'lucide-react';
import { CapabilityPlaceholder } from '@/data/placeholderData';
import { Tag } from '../common/Tag';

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
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group relative bg-[#111319] border border-white/[0.07] hover:border-[#00F0FF]/40 transition-all duration-500 rounded-sm p-6 md:p-8 flex flex-col justify-between corner-crosshairs"
    >
      <div>
        {/* Header Index & Icon */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-sm bg-[#1D212A] border border-white/10 flex items-center justify-center text-[#00F0FF] group-hover:bg-[#00F0FF] group-hover:text-[#090A0F] transition-colors duration-300">
              <IconComponent className="w-5 h-5" />
            </div>
            <span className="font-mono-tech text-xs text-[#9CA3AF]">
              {capability.code}
            </span>
          </div>

          <Tag variant="accent" size="sm">
            {capability.metricsSpec}
          </Tag>
        </div>

        <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-[#00F0FF] transition-colors">
          {capability.title}
        </h3>

        <p className="text-sm text-[#9CA3AF] leading-relaxed mb-6 font-normal">
          {capability.summary}
        </p>

        {/* Technical Features Checklist */}
        <div className="space-y-2.5 pt-4 border-t border-white/[0.05]">
          {capability.features.map((feature, idx) => (
            <div key={idx} className="flex items-center gap-2.5 text-xs font-mono-tech text-[#9CA3AF]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#00F0FF] shrink-0" />
              <span>{feature.replace('[FEATURE / ', '').replace(']', '')}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
