import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Compass, Eye, Layers, LucideIcon } from 'lucide-react';
import { CapabilityPlaceholder } from '@/data/placeholderData';
import { Button } from '../common/Button';

interface FeatureCardProps {
  capability: CapabilityPlaceholder;
  index: number;
  onSelect?: () => void;
}

const spatialIconMap: Record<number, LucideIcon> = {
  0: Sparkles,
  1: Compass,
  2: Eye,
  3: Layers,
};

export const FeatureCard: React.FC<FeatureCardProps> = ({ capability, index, onSelect }) => {
  const IconComponent = spatialIconMap[index % 4] || Sparkles;

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      onClick={onSelect}
      className="group relative bg-[#0E0E12] border border-white/10 hover:border-white/30 transition-all duration-500 rounded-sm p-8 md:p-10 flex flex-col justify-between cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
    >
      <div>
        {/* Abstract Spatial Icon with Subtle Rotation & Lift */}
        <motion.div
          whileHover={{ rotate: 3.5, y: -2 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="w-14 h-14 rounded-full bg-[#181820] border border-white/15 flex items-center justify-center text-[#E2DFD8] group-hover:bg-[#F7F6F4] group-hover:text-[#070709] transition-colors duration-500 mb-8"
        >
          <IconComponent className="w-6 h-6 transition-transform duration-300" />
        </motion.div>

        <h3 className="font-sans text-2xl font-bold text-white mb-3 group-hover:text-[#E2DFD8] transition-colors duration-300 leading-tight">
          {capability.title}
        </h3>

        <p className="text-sm text-[#C5C2BD] leading-relaxed font-light mb-8">
          {capability.summary}
        </p>
      </div>

      <div className="pt-6 border-t border-white/[0.08] flex items-center justify-between">
        <Button variant="textLink">Discover More</Button>
      </div>
    </motion.div>
  );
};
