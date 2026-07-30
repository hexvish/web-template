import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Cpu } from 'lucide-react';
import { ProjectPlaceholder } from '@/data/placeholderData';

interface ProjectCardProps {
  project: ProjectPlaceholder;
  onSelect?: (project: ProjectPlaceholder) => void;
  aspectRatio?: 'landscape' | 'portrait' | 'square' | 'wide';
  showMetrics?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelect,
  aspectRatio = 'landscape',
  showMetrics = true,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Motion values for interactive 3D perspective tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 25 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7deg', '-7deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-7deg', '7deg']);

  // Cursor spotlight position inside card
  const [spotlightPos, setSpotlightPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);

    setSpotlightPos({
      x: (mouseX / width) * 100,
      y: (mouseY / height) * 100,
    });
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  const aspectStyles = {
    landscape: 'aspect-[16/10]',
    portrait: 'aspect-[4/5]',
    square: 'aspect-square',
    wide: 'aspect-[21/9]',
  };

  return (
    <motion.div
      ref={cardRef}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect?.(project)}
      className="group relative flex flex-col bg-[#0D0F14] border border-white/10 hover:border-[#00F0FF]/40 transition-all duration-500 rounded-sm overflow-hidden cursor-pointer shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
    >
      {/* Dynamic Cursor Light Spotlight Overlay */}
      <div
        className="absolute inset-0 z-20 pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at ${spotlightPos.x}% ${spotlightPos.y}%, rgba(0, 240, 255, 0.12), transparent 40%)`,
        }}
      />

      {/* Visual Image Container - Full Focus */}
      <div className={`relative w-full ${aspectStyles[aspectRatio]} overflow-hidden bg-[#090A0F]`}>
        <motion.img
          src={project.heroImage}
          alt={project.title}
          animate={{ scale: isHovered ? 1.08 : 1.02 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-700 filter brightness-95 contrast-105"
        />

        {/* Ambient Gradient Overlay for Cinematic Depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F14] via-[#0D0F14]/30 to-black/20" />

        {/* Floating Category Badge */}
        <div className="absolute top-5 left-5 z-10">
          <span className="font-mono-tech text-[10px] tracking-widest text-[#00F0FF] uppercase bg-[#090A0F]/80 backdrop-blur-md px-3 py-1.5 border border-white/10 rounded-sm">
            {project.category}
          </span>
        </div>

        {/* Action Button Trigger */}
        <div className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-[#090A0F]/70 backdrop-blur-md border border-white/15 group-hover:bg-[#00F0FF] group-hover:border-[#00F0FF] flex items-center justify-center transition-all duration-300 shadow-lg">
          <ArrowUpRight className="w-4 h-4 text-white group-hover:text-[#090A0F] transition-colors" />
        </div>

        {/* Primary Metric Floating Highlight */}
        {showMetrics && project.metrics[0] && (
          <div className="absolute bottom-5 right-5 z-10 hidden sm:flex items-center gap-2 bg-[#090A0F]/80 backdrop-blur-md px-3 py-1.5 border border-white/10 rounded-sm">
            <Cpu className="w-3.5 h-3.5 text-[#00F0FF]" />
            <span className="font-mono-tech text-xs text-white">
              {project.metrics[0].value} <span className="text-[#9CA3AF] font-normal">{project.metrics[0].unit}</span>
            </span>
          </div>
        )}
      </div>

      {/* Receding Content Overlay: Typography & Visual Harmony */}
      <div className="p-6 md:p-8 flex flex-col justify-between bg-[#0D0F14] border-t border-white/[0.05] relative z-10">
        <div>
          <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[#9CA3AF] mb-2 uppercase tracking-wider">
            <span>{project.code}</span>
            <span className="text-[#00F0FF]">•</span>
            <span>{project.sector}</span>
          </div>

          <h3 className="font-display text-2xl md:text-3xl font-bold text-white group-hover:text-[#00F0FF] transition-colors duration-300 leading-tight">
            {project.title}
          </h3>

          <p className="mt-3 text-sm text-[#9CA3AF] line-clamp-2 leading-relaxed font-normal">
            {project.description}
          </p>
        </div>

        {/* Minimalist Tech Tags */}
        <div className="mt-6 pt-4 border-t border-white/[0.05] flex flex-wrap gap-2">
          {project.technicalStack.slice(0, 3).map((tech, idx) => (
            <span
              key={idx}
              className="font-mono-tech text-[10px] text-[#6B7280] bg-white/[0.02] px-2.5 py-1 border border-white/[0.07] rounded-sm uppercase tracking-wider"
            >
              {tech.replace('[TECH / ', '').replace(']', '')}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
