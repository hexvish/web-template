import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ProjectPlaceholder } from '@/data/placeholderData';
import { Button } from '../common/Button';

interface ProjectCardProps {
  project: ProjectPlaceholder;
  onSelect?: (project: ProjectPlaceholder) => void;
  aspectRatio?: 'landscape' | 'portrait' | 'square' | 'wide' | 'tall' | 'classic';
  showMetrics?: boolean;
  className?: string;
  isDimmed?: boolean;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onSelect,
  aspectRatio = 'landscape',
  showMetrics = true,
  className = '',
  isDimmed = false,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 220, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 220, damping: 25 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['2.5deg', '-2.5deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-2.5deg', '2.5deg']);

  const [spotlightPos, setSpotlightPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);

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
    tall: 'aspect-[3/4]',
    classic: 'aspect-[4/3]',
  };

  return (
    <motion.div
      ref={cardRef}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect?.(project)}
      className={`group relative flex flex-col h-auto bg-[#0E0E12] border border-white/10 hover:border-white/30 transition-all duration-500 rounded-sm overflow-hidden cursor-pointer shadow-[0_25px_60px_rgba(0,0,0,0.65)] ${
        isDimmed ? 'opacity-50 scale-[0.99] filter blur-[0.5px]' : 'opacity-100'
      } ${className}`}
    >
      {/* Soft Light Reflection */}
      <div
        className="absolute inset-0 z-20 pointer-events-none transition-opacity duration-500 opacity-0 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px circle at ${spotlightPos.x}% ${spotlightPos.y}%, rgba(247, 246, 244, 0.07), transparent 45%)`,
        }}
      />

      {/* Media Container */}
      <div className={`relative w-full ${aspectStyles[aspectRatio]} overflow-hidden bg-[#070709]`}>
        <motion.img
          src={project.heroImage}
          alt={project.title}
          loading="lazy"
          decoding="async"
          animate={{ scale: isHovered ? 1.03 : 1.0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-700 filter brightness-95 contrast-105"
        />

        {/* Overlay Ambient Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E12] via-[#0E0E12]/15 to-transparent opacity-80" />

        {/* Category Tag */}
        <div className="absolute top-5 left-5 z-10">
          <span className="font-sans text-[11px] tracking-wider text-[#E2DFD8] uppercase bg-[#070709]/80 backdrop-blur-md px-3.5 py-1 border border-white/10 rounded-full font-medium">
            {project.category}
          </span>
        </div>

        {/* Action Circle */}
        <div className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-[#070709]/70 backdrop-blur-md border border-white/20 group-hover:bg-[#F7F6F4] group-hover:border-[#F7F6F4] flex items-center justify-center transition-all duration-500 shadow-xl">
          <ArrowUpRight className="w-4 h-4 text-white group-hover:text-[#070709] transition-colors duration-300" />
        </div>

        {/* Primary Metric Badge */}
        {showMetrics && project.metrics[0] && (
          <div className="absolute bottom-5 right-5 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 hidden sm:flex items-center gap-2 bg-[#070709]/85 backdrop-blur-md px-3.5 py-1 border border-white/10 rounded-full">
            <span className="font-sans text-xs text-white">
              {project.metrics[0].label}: <strong className="text-[#E2DFD8]">{project.metrics[0].value} {project.metrics[0].unit}</strong>
            </span>
          </div>
        )}
      </div>

      {/* Content Section */}
      <div className="p-7 sm:p-8 bg-[#0E0E12] border-t border-white/[0.06] relative z-10 flex flex-col justify-start">
        <div className="font-sans text-xs text-[#C5C2BD] mb-1.5 font-medium">
          {project.subtitle}
        </div>

        <h3 className="font-sans text-xl md:text-2xl font-bold text-white group-hover:text-[#E2DFD8] transition-colors duration-300 leading-snug">
          {project.title}
        </h3>

        <p className="mt-2 text-xs md:text-sm text-[#C5C2BD] leading-relaxed font-light">
          {project.description}
        </p>

        <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between">
          <Button variant="textLink">Explore Project</Button>
        </div>
      </div>
    </motion.div>
  );
};
