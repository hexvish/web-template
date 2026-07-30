import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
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

  // Motion values for subtle 3D tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 220, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 220, damping: 25 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['5deg', '-5deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-5deg', '5deg']);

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
      transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect?.(project)}
      className="group relative flex flex-col bg-[#0E0E12] border border-white/10 hover:border-white/30 transition-all duration-700 rounded-sm overflow-hidden cursor-pointer shadow-[0_30px_70px_rgba(0,0,0,0.7)]"
    >
      {/* Museum Gallery Spotlight Reflection */}
      <div
        className="absolute inset-0 z-20 pointer-events-none transition-opacity duration-500 opacity-0 group-hover:opacity-100"
        style={{
          background: `radial-gradient(700px circle at ${spotlightPos.x}% ${spotlightPos.y}%, rgba(247, 246, 244, 0.08), transparent 45%)`,
        }}
      />

      {/* Visual Image Container */}
      <div className={`relative w-full ${aspectStyles[aspectRatio]} overflow-hidden bg-[#070709]`}>
        <motion.img
          src={project.heroImage}
          alt={project.title}
          animate={{ scale: isHovered ? 1.06 : 1.01 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-700 filter brightness-95 contrast-105"
        />

        {/* Ambient Dark Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E12] via-[#0E0E12]/20 to-transparent" />

        {/* Category Tag */}
        <div className="absolute top-6 left-6 z-10">
          <span className="font-mono-tech text-[10px] tracking-widest text-[#E2DFD8] uppercase bg-[#070709]/80 backdrop-blur-md px-3.5 py-1.5 border border-white/10 rounded-sm">
            {project.category}
          </span>
        </div>

        {/* Floating Action Circle */}
        <div className="absolute top-6 right-6 z-10 w-11 h-11 rounded-full bg-[#070709]/70 backdrop-blur-md border border-white/20 group-hover:bg-[#F7F6F4] group-hover:border-[#F7F6F4] flex items-center justify-center transition-all duration-500 shadow-xl">
          <ArrowUpRight className="w-4 h-4 text-white group-hover:text-[#070709] transition-colors" />
        </div>

        {/* Primary Metric Badge */}
        {showMetrics && project.metrics[0] && (
          <div className="absolute bottom-6 right-6 z-10 hidden sm:flex items-center gap-2 bg-[#070709]/80 backdrop-blur-md px-3.5 py-1.5 border border-white/10 rounded-sm">
            <span className="font-mono-tech text-xs text-white">
              {project.metrics[0].label}: <strong className="text-[#E2DFD8]">{project.metrics[0].value} {project.metrics[0].unit}</strong>
            </span>
          </div>
        )}
      </div>

      {/* Content Section: Architectural Placard */}
      <div className="p-8 flex flex-col justify-between bg-[#0E0E12] border-t border-white/[0.06] relative z-10">
        <div>
          <div className="flex items-center gap-2 font-mono-tech text-[11px] text-[#C5C2BD] mb-2 uppercase tracking-widest">
            <span>{project.subtitle}</span>
          </div>

          <h3 className="font-display text-2xl md:text-3xl font-bold text-white group-hover:text-[#E2DFD8] transition-colors duration-300 leading-tight">
            {project.title}
          </h3>

          <p className="mt-3 text-sm text-[#C5C2BD] line-clamp-2 leading-relaxed font-light">
            {project.description}
          </p>
        </div>

        {/* Minimal Stack Tags */}
        <div className="mt-6 pt-4 border-t border-white/[0.06] flex flex-wrap gap-2">
          {project.technicalStack.slice(0, 3).map((tech, idx) => (
            <span
              key={idx}
              className="font-mono-tech text-[10px] text-[#7E7C77] bg-white/[0.03] px-2.5 py-1 border border-white/[0.08] rounded-sm uppercase tracking-wider"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
