import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { PLACEHOLDER_PROJECTS, PLACEHOLDER_CAPABILITIES, PLACEHOLDER_INDUSTRIES, PLACEHOLDER_TESTIMONIALS, STUDIO_METRICS, ProjectPlaceholder } from '@/data/placeholderData';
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
      {/* FULLSCREEN ATMOSPHERIC CINEMATIC EXHIBITION HERO */}
      {/* ========================================================================= */}
      <section className="relative min-h-[100vh] flex flex-col justify-between pt-36 pb-20 overflow-hidden border-b border-white/[0.08] z-10">
        {/* Volumetric Radial Warm Light Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1100px] h-[550px] bg-[#E2DFD8]/5 blur-[200px] rounded-full pointer-events-none" />

        {/* Ambient Dark Backdrop Image with Vignette */}
        <div className="absolute inset-0 z-0 opacity-30 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=2000&auto=format&fit=crop"
            alt="Spatial Installation Background"
            className="w-full h-full object-cover filter brightness-75 contrast-125 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/75 to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16 w-full my-auto">
          {/* Top Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="flex items-center gap-3 mb-10"
          >
            <div className="inline-flex items-center gap-2 bg-[#0E0E12]/90 backdrop-blur-xl border border-white/15 px-5 py-2 rounded-full font-mono-tech text-xs text-[#E2DFD8] tracking-widest uppercase">
              <span className="w-2 h-2 rounded-full bg-[#E2DFD8] animate-pulse" />
              <span>EXPERIENTIAL ARCHITECTURE & LIGHT</span>
            </div>
          </motion.div>

          {/* Main Editorial Headline */}
          <div className="max-w-6xl">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-[100px] font-bold tracking-tight text-white leading-[0.92] mb-10"
            >
              PHYSICAL SPACES. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F7F6F4] to-[#C5C2BD]">
                BOUNDLESS LIGHT.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg sm:text-2xl lg:text-3xl text-[#C5C2BD] max-w-4xl font-light leading-relaxed mb-14"
            >
              We design and engineer physical spaces where light, sound, and kinetic hardware dissolve into extraordinary human experiences.
            </motion.p>

            {/* Action Triggers */}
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
                [ EXPLORE EXHIBITIONS ]
              </Button>

              <Button
                variant="secondary"
                size="lg"
                onClick={() => onNavigate('capabilities')}
              >
                [ STUDIO CAPABILITIES ]
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="relative z-10 max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16 w-full flex items-center justify-between pt-12 border-t border-white/10">
          <div className="flex items-center gap-10 font-mono-tech text-xs text-[#C5C2BD]">
            {STUDIO_METRICS.slice(0, 2).map((m, i) => (
              <span key={i} className="hidden sm:inline">
                {m.label}: <strong className="text-[#F7F6F4] font-semibold">{m.value} {m.unit}</strong>
              </span>
            ))}
          </div>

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
      {/* FEATURED PROJECTS (SHOWCASE) */}
      {/* ========================================================================= */}
      <section className="relative z-10 py-32 md:py-48 max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16">
        <SectionTitle
          index="01"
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

        {/* Hero Bento Card */}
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
      {/* CORE ENGINEERING CAPABILITIES */}
      {/* ========================================================================= */}
      <section className="relative z-10 py-32 md:py-48 bg-[#0E0E12]/80 backdrop-blur-md border-t border-white/[0.08]">
        <div className="max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16">
          <SectionTitle
            index="02"
            title="CAPABILITIES & ARCHITECTURE"
            subtitle="System architectures spanning custom hardware fabrication, real-time light engines, wavefield acoustics, and operational permanence."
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PLACEHOLDER_CAPABILITIES.map((cap, idx) => (
              <FeatureCard key={cap.id} capability={cap} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* TARGET SECTOR ARCHITECTURE */}
      {/* ========================================================================= */}
      <section className="relative z-10 py-32 md:py-48 max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16">
        <SectionTitle
          index="03"
          title="TARGET SECTORS"
          subtitle="Applications across luxury flagships, cultural museum landmarks, and mobility experience centers."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PLACEHOLDER_INDUSTRIES.map((ind, idx) => (
            <IndustryCard key={ind.id} industry={ind} index={idx} />
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* CLIENT TESTIMONIAL & RELIABILITY */}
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
      {/* CLOSING CTA */}
      {/* ========================================================================= */}
      <div className="relative z-10">
        <CTASection onInquire={() => onNavigate('contact')} />
      </div>
    </div>
  );
};
