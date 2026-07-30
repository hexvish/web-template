import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, Cpu, Layers, Activity, CheckCircle2, Shield, Calendar, MapPin } from 'lucide-react';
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
  // Find next project in array
  const currentIndex = PLACEHOLDER_PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject = PLACEHOLDER_PROJECTS[(currentIndex + 1) % PLACEHOLDER_PROJECTS.length];

  return (
    <div className="min-h-screen bg-[#090A0F] text-[#F3F4F6] pt-28 pb-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Top Back Trigger */}
        <div className="mb-8">
          <Button
            variant="ghost"
            size="sm"
            icon={ArrowLeft}
            iconPosition="left"
            onClick={onBack}
          >
            [ BACK TO WORK ARCHIVE ]
          </Button>
        </div>

        {/* Hero Visual Banner */}
        <div className="relative w-full aspect-[21/9] min-h-[350px] bg-[#111319] border border-white/10 rounded-sm overflow-hidden mb-12 corner-crosshairs">
          <img
            src={project.heroImage}
            alt={project.title}
            className="w-full h-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090A0F] via-transparent to-black/40" />

          {/* Floating Hero Info */}
          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Tag variant="accent">{project.category}</Tag>
                <span className="font-mono-tech text-xs text-[#9CA3AF] bg-[#090A0F]/80 px-2 py-0.5 border border-white/10 rounded-sm">
                  {project.code}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-white">
                {project.title}
              </h1>
            </div>

            <div className="flex items-center gap-4 font-mono-tech text-xs text-[#9CA3AF]">
              <span className="flex items-center gap-1.5 bg-[#090A0F]/80 px-3 py-1.5 border border-white/10 rounded-sm">
                <MapPin className="w-3.5 h-3.5 text-[#00F0FF]" />
                {project.location}
              </span>
              <span className="flex items-center gap-1.5 bg-[#090A0F]/80 px-3 py-1.5 border border-white/10 rounded-sm">
                <Calendar className="w-3.5 h-3.5 text-[#00F0FF]" />
                {project.year}
              </span>
            </div>
          </div>
        </div>

        {/* Main 2-Column Grid: Specification Sidebar & Narrative Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          {/* Left Column: Detailed Specifications Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            {/* Spatial Metrics Block */}
            <div className="bg-[#111319] border border-white/10 p-6 rounded-sm space-y-4">
              <div className="font-mono-tech text-xs text-[#00F0FF] uppercase tracking-wider pb-3 border-b border-white/10 flex items-center justify-between">
                <span>// SPATIAL METRICS</span>
                <Cpu className="w-4 h-4" />
              </div>

              <div className="space-y-4">
                {project.metrics.map((metric, idx) => (
                  <div key={idx} className="flex items-center justify-between font-mono-tech text-xs">
                    <span className="text-[#6B7280]">
                      {metric.label.replace('[METRIC / ', '').replace(']', '')}
                    </span>
                    <span className="font-bold text-[#00F0FF]">
                      {metric.value} {metric.unit}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Stack Spec */}
            <div className="bg-[#111319] border border-white/10 p-6 rounded-sm space-y-3">
              <div className="font-mono-tech text-xs text-[#00F0FF] uppercase tracking-wider pb-3 border-b border-white/10">
                // SYSTEM ARCHITECTURE
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {project.technicalStack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="font-mono-tech text-xs text-white bg-[#090A0F] px-2.5 py-1 border border-white/10 rounded-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Sector Specification */}
            <div className="bg-[#111319] border border-white/10 p-6 rounded-sm space-y-2">
              <div className="font-mono-tech text-xs text-[#6B7280]">TARGET SECTOR</div>
              <div className="font-mono-tech text-sm text-white font-bold">{project.sector}</div>
            </div>
          </div>

          {/* Right Column: Project Narrative & Architectural Breakdown */}
          <div className="lg:col-span-8 space-y-12">
            {/* Overview */}
            <div>
              <h2 className="font-mono-tech text-xs text-[#00F0FF] uppercase tracking-wider mb-3">
                [ 01 // OVERVIEW ]
              </h2>
              <p className="font-display text-xl sm:text-2xl text-white font-medium leading-relaxed mb-4">
                {project.description}
              </p>
            </div>

            {/* Challenge & Solution Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-white/10">
              <div className="bg-[#111319] border border-white/10 p-6 rounded-sm">
                <div className="font-mono-tech text-xs text-[#00F0FF] mb-2">[ ENGINEERING CHALLENGE ]</div>
                <p className="text-sm text-[#9CA3AF] leading-relaxed">
                  {project.challengePlaceholder}
                </p>
              </div>

              <div className="bg-[#111319] border border-white/10 p-6 rounded-sm">
                <div className="font-mono-tech text-xs text-[#00F0FF] mb-2">[ TECHNICAL SOLUTION ]</div>
                <p className="text-sm text-[#9CA3AF] leading-relaxed">
                  {project.solutionPlaceholder}
                </p>
              </div>
            </div>

            {/* Video Loop & Multi-Media Showcase */}
            <div className="pt-6 border-t border-white/10 space-y-6">
              <h2 className="font-mono-tech text-xs text-[#00F0FF] uppercase tracking-wider">
                [ 02 // REAL-TIME MEDIA SHOWCASE ]
              </h2>

              {project.videoPlaceholder && (
                <VideoCard
                  src={project.videoPlaceholder}
                  caption="[ REALTIME SHADER TELEMETRY LOOP ]"
                  aspectRatio="wide"
                />
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {project.galleryImages.map((img, idx) => (
                  <ImageCard
                    key={idx}
                    src={img}
                    alt={`${project.title} detail ${idx + 1}`}
                    caption={`[ GALLERY_ASSET / 0${idx + 1} ]`}
                    aspectRatio="landscape"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Next Project Footer Bar */}
        <div className="pt-12 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 bg-[#111319] p-8 rounded-sm">
          <div>
            <div className="font-mono-tech text-xs text-[#6B7280]">NEXT PROJECT ARCHIVE</div>
            <div className="font-display text-2xl font-bold text-white mt-1">
              {nextProject.title}
            </div>
          </div>

          <Button
            variant="accent"
            size="md"
            icon={ArrowUpRight}
            onClick={() => onSelectProject(nextProject)}
          >
            [ VIEW NEXT INSTALLATION ]
          </Button>
        </div>
      </div>
    </div>
  );
};
