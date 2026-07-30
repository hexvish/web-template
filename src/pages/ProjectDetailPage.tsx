import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Cpu, Calendar, MapPin, X } from 'lucide-react';
import { ProjectPlaceholder, PLACEHOLDER_PROJECTS } from '@/data/placeholderData';
import { Button } from '@/components/common/Button';
import { Tag } from '@/components/common/Tag';
import { ImageCard } from '@/components/media/ImageCard';
import { VideoCard } from '@/components/media/VideoCard';

interface ProjectDetailPageProps {
  project: ProjectPlaceholder;
  onBack: () => void;
  onSelectProject: (project: ProjectPlaceholder) => void;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({
  project,
  onBack,
  onSelectProject,
}) => {
  const [activeLightboxImg, setActiveLightboxImg] = useState<string | null>(null);

  const currentIndex = PLACEHOLDER_PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject = PLACEHOLDER_PROJECTS[(currentIndex + 1) % PLACEHOLDER_PROJECTS.length];

  return (
    <div className="min-h-screen bg-[#070709] text-[#F7F6F4] pt-32 pb-24">
      <div className="max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Return to Archive Link */}
        <div className="mb-10">
          <Button
            variant="secondary"
            size="sm"
            icon={ArrowLeft}
            iconPosition="left"
            onClick={onBack}
          >
            Return to Archive
          </Button>
        </div>

        {/* Full-Bleed Hero Backdrop Image */}
        <div className="relative w-full aspect-[21/9] min-h-[420px] bg-[#0E0E12] border border-white/10 rounded-sm overflow-hidden mb-16 shadow-[0_35px_90px_rgba(0,0,0,0.9)]">
          <motion.img
            src={project.heroImage}
            alt={project.title}
            initial={{ scale: 1.05, opacity: 0 }}
            animate={{ scale: 1.0, opacity: 0.9 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-black/40" />

          {/* Title & Metadata */}
          <div className="absolute bottom-8 left-8 right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <Tag variant="accent">{project.category}</Tag>
                <span className="font-sans text-xs text-[#C5C2BD] bg-[#070709]/80 px-3 py-1 border border-white/10 rounded-full font-medium">
                  {project.code}
                </span>
              </div>

              <h1 className="font-sans text-4xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight">
                {project.title}
              </h1>
            </div>

            <div className="flex items-center gap-4 font-sans text-xs text-[#C5C2BD]">
              <span className="flex items-center gap-2 bg-[#070709]/80 px-4 py-2 border border-white/10 rounded-full font-medium">
                <MapPin className="w-4 h-4 text-[#E2DFD8]" />
                {project.location}
              </span>
              <span className="flex items-center gap-2 bg-[#070709]/80 px-4 py-2 border border-white/10 rounded-full font-medium">
                <Calendar className="w-4 h-4 text-[#E2DFD8]" />
                {project.year}
              </span>
            </div>
          </div>
        </div>

        {/* SIGNATURE MOMENT 07: Scroll Storytelling (Sticky Sidebar Metrics) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
          {/* Left Column: Sticky Spatial Metrics */}
          <div className="lg:col-span-4 space-y-8">
            <div className="sticky top-32 bg-[#0E0E12] border border-white/10 p-8 rounded-sm space-y-6">
              <div className="font-sans text-xs text-[#E2DFD8] uppercase tracking-widest pb-4 border-b border-white/10 flex items-center justify-between font-medium">
                <span>Spatial Metrics</span>
                <Cpu className="w-4 h-4" />
              </div>

              <div className="space-y-5">
                {project.metrics.map((metric, idx) => (
                  <div key={idx} className="flex items-center justify-between font-sans text-xs">
                    <span className="text-[#7E7C77] font-medium">{metric.label}</span>
                    <span className="font-bold text-[#F7F6F4]">
                      {metric.value} {metric.unit}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-white/10">
                <div className="font-sans text-xs text-[#E2DFD8] uppercase tracking-widest mb-3 font-medium">
                  Craft Disciplines
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.technicalStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="font-sans text-xs text-white bg-[#070709] px-3 py-1.5 border border-white/10 rounded-full font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Detailed Narrative */}
          <div className="lg:col-span-8 space-y-16">
            <div>
              <div className="font-sans text-xs text-[#E2DFD8] uppercase tracking-widest mb-3 font-medium">
                Overview
              </div>
              <p className="font-sans text-2xl sm:text-3xl text-white font-light leading-relaxed mb-6">
                {project.fullStory || project.description}
              </p>
            </div>

            {/* Challenge & Solution Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-white/10">
              <div className="bg-[#0E0E12] border border-white/10 p-8 rounded-sm">
                <div className="font-sans text-xs text-[#E2DFD8] uppercase tracking-widest mb-3 font-medium">
                  The Vision & Challenge
                </div>
                <p className="text-base text-[#C5C2BD] leading-relaxed font-light">
                  {project.challengePlaceholder}
                </p>
              </div>

              <div className="bg-[#0E0E12] border border-white/10 p-8 rounded-sm">
                <div className="font-sans text-xs text-[#E2DFD8] uppercase tracking-widest mb-3 font-medium">
                  The Approach & Solution
                </div>
                <p className="text-base text-[#C5C2BD] leading-relaxed font-light">
                  {project.solutionPlaceholder}
                </p>
              </div>
            </div>

            {/* SIGNATURE MOMENT 06: Gallery Experience */}
            <div className="pt-8 border-t border-white/10 space-y-8">
              <div className="font-sans text-xs text-[#E2DFD8] uppercase tracking-widest font-medium">
                Installation Gallery (Click Image to Focus)
              </div>

              {project.videoPlaceholder && (
                <VideoCard
                  src={project.videoPlaceholder}
                  caption="Realtime Installation View"
                  aspectRatio="wide"
                />
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {project.galleryImages.map((img, idx) => (
                  <div key={idx} onClick={() => setActiveLightboxImg(img)}>
                    <ImageCard
                      src={img}
                      alt={`${project.title} gallery view ${idx + 1}`}
                      caption={`Gallery View ${idx + 1} (Focus)`}
                      aspectRatio="landscape"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Next Installation Trigger */}
        <div className="pt-16 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 bg-[#0E0E12] p-10 rounded-sm">
          <div>
            <div className="font-sans text-xs text-[#7E7C77] uppercase tracking-widest font-medium">
              Next Installation
            </div>
            <div className="font-sans text-3xl font-bold text-white mt-1">
              {nextProject.title}
            </div>
          </div>

          <Button
            variant="primary"
            size="md"
            icon={ArrowUpRight}
            onClick={() => onSelectProject(nextProject)}
          >
            Explore Next Project
          </Button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* SIGNATURE MOMENT 06: GALLERY LIGHTBOX MODAL */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {activeLightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-50 bg-[#070709]/95 backdrop-blur-2xl flex items-center justify-center p-6"
            onClick={() => setActiveLightboxImg(null)}
          >
            <button
              onClick={() => setActiveLightboxImg(null)}
              className="absolute top-8 right-8 text-[#C5C2BD] hover:text-white p-3 bg-white/10 rounded-full border border-white/20 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1.0 }}
              exit={{ scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-6xl max-h-[85vh] overflow-hidden rounded-sm border border-white/20 shadow-[0_50px_100px_rgba(0,0,0,0.95)]"
            >
              <img
                src={activeLightboxImg}
                alt="Enlarged Exhibition View"
                className="w-full h-full object-contain max-h-[85vh]"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
