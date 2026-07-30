import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Box, Cpu, Waves, Activity, CheckCircle2, ShieldCheck, ArrowUpRight, Zap, Layers } from 'lucide-react';
import { PLACEHOLDER_CAPABILITIES } from '@/data/placeholderData';
import { SectionTitle } from '@/components/common/SectionTitle';
import { FeatureCard } from '@/components/cards/FeatureCard';
import { Button } from '@/components/common/Button';
import { Tag } from '@/components/common/Tag';

interface CapabilitiesPageProps {
  onNavigate: (pageId: string) => void;
}

export const CapabilitiesPage: React.FC<CapabilitiesPageProps> = ({ onNavigate }) => {
  const [selectedPillar, setSelectedPillar] = useState<number>(0);

  const activeCap = PLACEHOLDER_CAPABILITIES[selectedPillar];

  return (
    <div className="min-h-screen bg-[#090A0F] text-[#F3F4F6] pt-32 pb-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Header */}
        <SectionTitle
          index="01"
          title="ENGINEERING CAPABILITIES & PIPELINE"
          subtitle="[PLACEHOLDER_COPY / Detailed technical breakdown of modular hardware fabrication, real-time spatial graphics engines, wavefield sound synthesis, and zero-downtime control software.]"
        />

        {/* Interactive Architecture Pillar Switcher */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-12">
          {PLACEHOLDER_CAPABILITIES.map((cap, idx) => (
            <button
              key={cap.id}
              onClick={() => setSelectedPillar(idx)}
              className={`p-5 rounded-sm border text-left transition-all ${
                selectedPillar === idx
                  ? 'bg-[#1D212A] border-[#00F0FF] text-white shadow-[0_0_20px_rgba(0,240,255,0.15)]'
                  : 'bg-[#111319] border-white/10 text-[#9CA3AF] hover:text-white hover:border-white/20'
              }`}
            >
              <div className="font-mono-tech text-xs text-[#00F0FF] mb-2">
                0{idx + 1} // {cap.code}
              </div>
              <div className="font-display text-sm md:text-base font-bold truncate">
                {cap.title}
              </div>
            </button>
          ))}
        </div>

        {/* Selected Pillar Technical Deep-Dive Card */}
        <div className="bg-[#111319] border border-white/10 p-8 lg:p-12 rounded-sm mb-20 corner-crosshairs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <Tag variant="accent" size="md">
                  {activeCap.code}
                </Tag>
                <span className="font-mono-tech text-xs text-[#9CA3AF]">
                  [ HARDWARE-SOFTWARE INTEGRATION STANDARD ]
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                {activeCap.title}
              </h2>

              <p className="text-base text-[#9CA3AF] leading-relaxed font-normal">
                {activeCap.summary}
              </p>

              {/* Feature Checklist */}
              <div className="space-y-3 pt-4 border-t border-white/10">
                {activeCap.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-3 font-mono-tech text-sm text-[#F3F4F6]">
                    <CheckCircle2 className="w-4 h-4 text-[#00F0FF] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Spec Visual Box */}
            <div className="lg:col-span-5 bg-[#090A0F] border border-white/10 p-6 rounded-sm flex flex-col justify-between">
              <div>
                <div className="font-mono-tech text-xs text-[#00F0FF] mb-4 flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  <span>[ PERFORMANCE BENCHMARK ]</span>
                </div>

                <div className="font-display text-2xl font-bold text-white mb-2">
                  {activeCap.metricsSpec}
                </div>

                <p className="text-xs text-[#6B7280] leading-relaxed font-mono-tech">
                  [PLACEHOLDER_COPY / All software drivers and FPGA hardware layers undergo continuous automated telemetry logging to guarantee 99.99% operational readiness.]
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono-tech text-[#9CA3AF]">
                <span>ARCHITECTURE LEVEL</span>
                <span className="text-[#00F0FF]">ENTERPRISE GRADE</span>
              </div>
            </div>
          </div>
        </div>

        {/* 4-Pillar Grid Overview */}
        <div className="space-y-8">
          <h3 className="font-mono-tech text-xs text-[#00F0FF] uppercase tracking-wider">
            // ALL SYSTEM PILLARS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {PLACEHOLDER_CAPABILITIES.map((cap, idx) => (
              <FeatureCard key={cap.id} capability={cap} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
