import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { PLACEHOLDER_PROJECTS, PLACEHOLDER_CAPABILITIES, PLACEHOLDER_INDUSTRIES, PLACEHOLDER_TESTIMONIALS, ProjectPlaceholder } from '@/data/placeholderData';
import { SectionTitle } from '@/components/common/SectionTitle';
import { ProjectCard } from '@/components/cards/ProjectCard';
import { BentoCard } from '@/components/cards/BentoCard';
import { FeatureCard } from '@/components/cards/FeatureCard';
import { IndustryCard } from '@/components/cards/IndustryCard';
import { TestimonialCard } from '@/components/cards/TestimonialCard';
import { LogoStrip } from '@/components/common/LogoStrip';
import { CTASection } from '@/components/sections/CTASection';
import { Button } from '@/components/common/Button';
import { AmbientParticles } from '@/components/effects/AmbientParticles';
import { CursorGlow } from '@/components/effects/CursorGlow';

interface HomePageProps {
  onSelectProject: (project: ProjectPlaceholder) => void;
  onNavigate: (pageId: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onSelectProject,
  onNavigate,
}) => {
  const featuredProjects = PLACEHOLDER_PROJECTS.slice(0, 3);

  const scrollToContent = () => {
    window.scrollTo({ top: window.innerHeight * 0.85, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#070709] text-[#F7F6F4] overflow-hidden">
      {/* Background Interactive Spatial Particles & Cursor Follow Light */}
      <AmbientParticles />
      <CursorGlow />

      {/* ========================================================================= */}
      {/* 1. HERO SECTION (WONDER) */}
      {/* ========================================================================= */}
      <section className="relative min-h-[100vh] flex flex-col justify-between pt-36 pb-20 overflow-hidden border-b border-white/[0.08] z-10">
        {/* Volumetric Warm Lighting Gradient */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[550px] bg-[#E2DFD8]/5 blur-[220px] rounded-full pointer-events-none" />

        {/* Fullscreen Cinematic Image Backdrop */}
        <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=2000&auto=format&fit=crop"
            alt="Spatial Installation Background"
            className="w-full h-full object-cover filter brightness-75 contrast-125 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/70 to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16 w-full my-auto">
          <div className="max-w-5xl">
            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[100px] font-bold tracking-tight text-white leading-[0.92] mb-8"
            >
              PHYSICAL SPACES. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F7F6F4] to-[#C5C2BD]">
                BOUNDLESS LIGHT.
              </span>
            </motion.h1>

            {/* Two-Line Description */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg sm:text-2xl lg:text-3xl text-[#C5C2BD] max-w-3xl font-light leading-relaxed mb-12"
            >
              We design and engineer physical spaces where light, sound, and kinetic hardware dissolve into extraordinary human experiences.
            </motion.p>

            {/* Two CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.3 }}
              className="flex flex-wrap items-center gap-6"
            >
              <Button
                variant="accent"
                size="lg"
                icon={ArrowUpRight}
                onClick={() => onNavigate('work')}
              >
                [ EXPLORE INSTALLATIONS ]
              </Button>

              <Button
                variant="secondary"
                size="lg"
                onClick={() => onNavigate('contact')}
              >
                [ INQUIRE ]
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="relative z-10 max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16 w-full flex items-center justify-end pt-12 border-t border-white/10">
          <button
            onClick={scrollToContent}
            className="flex items-center gap-3 font-mono-tech text-xs text-[#C5C2BD] hover:text-white transition-colors uppercase tracking-widest"
          >
            <span>DISCOVER INSTALLATIONS</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </button>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* LOGO STRIP PARTNERS */}
      {/* ========================================================================= */}
      <div className="relative z-10">
        <LogoStrip />
      </div>

      {/* ========================================================================= */}
      {/* 2. FEATURED PROJECTS (CURIOSITY & PHOTOGRAPHY FIRST) */}
      {/* ========================================================================= */}
      <section className="relative z-10 py-32 md:py-48 max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16">
        <SectionTitle
          title="SELECTED INSTALLATIONS"
          subtitle="A curated showcase of spatial computing, light architecture, and kinetic physical installations."
          action={
            <Button
              variant="outline"
              size="md"
              icon={ArrowUpRight}
              onClick={() => onNavigate('work')}
            >
              [ VIEW ALL EXHIBITIONS ]
            </Button>
          }
        />

        {/* Primary Hero Bento Card */}
        <div className="mb-16">
          <BentoCard
            project={featuredProjects[0]}
            onSelect={onSelectProject}
            className="min-h-[560px]"
          />
        </div>

        {/* Dual Asymmetrical Project Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <ProjectCard
              project={featuredProjects[1]}
              onSelect={onSelectProject}
              aspectRatio="landscape"
            />
          </div>
          <div className="lg:col-span-5">
            <ProjectCard
              project={featuredProjects[2]}
              onSelect={onSelectProject}
              aspectRatio="portrait"
            />
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. CAPABILITIES TEASER (CONFIDENCE) */}
      {/* ========================================================================= */}
      <section className="relative z-10 py-32 md:py-48 bg-[#0E0E12]/80 backdrop-blur-md border-t border-white/[0.08]">
        <div className="max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16">
          <SectionTitle
            title="CAPABILITIES"
            subtitle="Core technical disciplines driving permanent physical installations."
            action={
              <Button
                variant="outline"
                size="md"
                onClick={() => onNavigate('capabilities')}
              >
                [ FULL SPECIFICATIONS ]
              </Button>
            }
          />

          {/* Editorial Capability Teaser Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PLACEHOLDER_CAPABILITIES.map((cap, idx) => (
              <FeatureCard
                key={cap.id}
                capability={cap}
                index={idx}
                onSelect={() => onNavigate('capabilities')}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. TARGET SECTORS (POSSIBILITY) */}
      {/* ========================================================================= */}
      <section className="relative z-10 py-32 md:py-48 max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16">
        <SectionTitle
          title="TARGET SECTORS"
          subtitle="Experiential applications across flagships, cultural museums, and research centers."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PLACEHOLDER_INDUSTRIES.map((ind, idx) => (
            <IndustryCard key={ind.id} industry={ind} index={idx} />
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. TESTIMONIAL QUOTE */}
      {/* ========================================================================= */}
      <section className="relative z-10 py-28 bg-[#0E0E12]/90 border-y border-white/[0.08]">
        <div className="max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {PLACEHOLDER_TESTIMONIALS.map((test) => (
              <TestimonialCard key={test.id} testimonial={test} />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. CLOSING CTA (INSPIRATION) */}
      {/* ========================================================================= */}
      <div className="relative z-10">
        <CTASection onInquire={() => onNavigate('contact')} />
      </div>
    </div>
  );
};
