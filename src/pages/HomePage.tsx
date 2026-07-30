import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDown, Sparkles, Sliders, ChevronDown } from 'lucide-react';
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
    <div className="relative min-h-screen bg-[#090A0F] text-[#F3F4F6] overflow-hidden">
      {/* Background Interactive Spatial Particles & Cursor Follow Light */}
      <AmbientParticles />
      <CursorGlow />

      {/* ========================================================================= */}
      {/* FULLSCREEN ATMOSPHERIC CINEMATIC HERO */}
      {/* ========================================================================= */}
      <section className="relative min-h-[100vh] flex flex-col justify-between pt-32 pb-16 overflow-hidden border-b border-white/[0.07] z-10">
        {/* Volumetric Radial Light Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] bg-[#00F0FF]/10 blur-[180px] rounded-full pointer-events-none" />

        {/* Ambient Dark Backdrop Image with Vignette */}
        <div className="absolute inset-0 z-0 opacity-25 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=2000&auto=format&fit=crop"
            alt="Spatial Installation Background"
            className="w-full h-full object-cover filter brightness-75 contrast-125 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090A0F] via-[#090A0F]/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 w-full my-auto">
          {/* Top Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="inline-flex items-center gap-2 bg-[#111319]/80 backdrop-blur-md border border-white/15 px-4 py-2 rounded-full font-mono-tech text-xs text-[#00F0FF]">
              <span className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse" />
              <span>EXPERIENTIAL TECHNOLOGY FRAMEWORK</span>
            </div>
          </motion.div>

          {/* Main Editorial Headline */}
          <div className="max-w-5xl">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight text-white leading-[0.92] mb-8"
            >
              PHYSICAL SPACES. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#F3F4F6] to-[#9CA3AF]">
                REAL-TIME LIGHT.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg sm:text-2xl text-[#9CA3AF] max-w-3xl font-normal leading-relaxed mb-12"
            >
              [PLACEHOLDER_COPY / A reusable, production-ready website template engineered for experiential technology studios, interactive spatial installations, and high-performance visual systems.]
            </motion.p>

            {/* Action Triggers */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="flex flex-wrap items-center gap-5"
            >
              <Button
                variant="accent"
                size="lg"
                icon={ArrowUpRight}
                onClick={() => onNavigate('work')}
              >
                [ EXPLORE WORK ARCHIVE ]
              </Button>

              <Button
                variant="secondary"
                size="lg"
                icon={Sliders}
                iconPosition="left"
                onClick={() => onNavigate('capabilities')}
              >
                [ TECHNICAL SPECIFICATIONS ]
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 w-full flex items-center justify-between pt-12 border-t border-white/10">
          <div className="flex items-center gap-8 font-mono-tech text-xs text-[#9CA3AF]">
            {STUDIO_METRICS.slice(0, 2).map((m, i) => (
              <span key={i} className="hidden sm:inline">
                {m.label.replace('[METRIC / ', '').replace(']', '')}: <strong className="text-[#00F0FF]">{m.value} {m.unit}</strong>
              </span>
            ))}
          </div>

          <button
            onClick={scrollToContent}
            className="flex items-center gap-2 font-mono-tech text-xs text-[#9CA3AF] hover:text-[#00F0FF] transition-colors"
          >
            <span>SCROLL TO INSTALLATIONS</span>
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
      {/* FEATURED PROJECTS (EDITORIAL ASYMMETRICAL SHOWCASE) */}
      {/* ========================================================================= */}
      <section className="relative z-10 py-28 md:py-40 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <SectionTitle
          index="01"
          title="FEATURED INSTALLATIONS"
          subtitle="[PLACEHOLDER_COPY / Asymmetrical showcase of interactive installations, spatial computing, and physical kinetic architecture.]"
          action={
            <Button
              variant="outline"
              size="md"
              icon={ArrowUpRight}
              onClick={() => onNavigate('work')}
            >
              [ VIEW ALL 06 PROJECTS ]
            </Button>
          }
        />

        {/* Hero Bento Card */}
        <div className="mb-14">
          <BentoCard
            project={featuredProjects[0]}
            onSelect={onSelectProject}
            className="min-h-[520px]"
          />
        </div>

        {/* Dual Asymmetrical Project Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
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
      {/* CORE ENGINEERING PILLARS */}
      {/* ========================================================================= */}
      <section className="relative z-10 py-28 md:py-40 bg-[#0D0F14]/70 backdrop-blur-md border-t border-white/[0.07]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
          <SectionTitle
            index="02"
            title="SYSTEM CAPABILITIES & ARCHITECTURE"
            subtitle="[PLACEHOLDER_COPY / Modular technical capabilities spanning custom hardware fabrication, real-time shader pipelines, and spatial acoustics.]"
            action={
              <Button
                variant="outline"
                size="md"
                onClick={() => onNavigate('capabilities')}
              >
                [ DETAILED SPECIFICATIONS ]
              </Button>
            }
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PLACEHOLDER_CAPABILITIES.map((cap, idx) => (
              <FeatureCard key={cap.id} capability={cap} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* TARGET SECTOR ARCHITECTURE */}
      {/* ========================================================================= */}
      <section className="relative z-10 py-28 md:py-40 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <SectionTitle
          index="03"
          title="TARGET SECTOR ARCHITECTURE"
          subtitle="[PLACEHOLDER_COPY / Experiential technology applications across luxury flagships, corporate innovation labs, and architectural landmarks.]"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PLACEHOLDER_INDUSTRIES.map((ind, idx) => (
            <IndustryCard key={ind.id} industry={ind} index={idx} />
          ))}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* CLIENT TESTIMONIAL & RELIABILITY */}
      {/* ========================================================================= */}
      <section className="relative z-10 py-24 bg-[#0D0F14]/90 border-y border-white/[0.07]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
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
