import React, { useState } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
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
    <div className="min-h-screen bg-[#070709] text-[#F7F6F4] pt-36 pb-28">
      <div className="max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section Header */}
        <SectionTitle
          title="Studio Capabilities"
          subtitle="Detailed breakdown of custom physical rigging, realtime light engines, wavefield sound synthesis, and continuous operational care."
        />

        {/* Interactive Architecture Pillar Switcher */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {PLACEHOLDER_CAPABILITIES.map((cap, idx) => (
            <button
              key={cap.id}
              onClick={() => setSelectedPillar(idx)}
              className={`p-6 rounded-sm border text-left transition-all ${
                selectedPillar === idx
                  ? 'bg-[#181820] border-[#E2DFD8] text-white shadow-[0_15px_40px_rgba(0,0,0,0.8)]'
                  : 'bg-[#0E0E12] border-white/10 text-[#C5C2BD] hover:text-white hover:border-white/20'
              }`}
            >
              <div className="font-sans text-xs text-[#E2DFD8] mb-2 font-medium">
                0{idx + 1}
              </div>
              <div className="font-display text-base md:text-lg font-bold truncate">
                {cap.title}
              </div>
            </button>
          ))}
        </div>

        {/* Selected Pillar Technical Deep-Dive Card */}
        <div className="bg-[#0E0E12] border border-white/10 p-10 lg:p-16 rounded-sm mb-24 shadow-[0_35px_90px_rgba(0,0,0,0.85)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7 space-y-8">
              <div className="flex items-center gap-4">
                <Tag variant="accent" size="md">
                  {activeCap.code}
                </Tag>
                <span className="font-sans text-xs text-[#C5C2BD] uppercase tracking-wider font-medium">
                  ARCHITECTURAL INTEGRATION DISCIPLINE
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white">
                {activeCap.title}
              </h2>

              <p className="text-lg text-[#C5C2BD] leading-relaxed font-light">
                {activeCap.summary}
              </p>

              {/* Feature Checklist */}
              <div className="space-y-4 pt-6 border-t border-white/10">
                {activeCap.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-3.5 font-sans text-sm text-[#F7F6F4]">
                    <CheckCircle2 className="w-4 h-4 text-[#E2DFD8] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Column: Benchmark */}
            <div className="lg:col-span-5 bg-[#070709] border border-white/10 p-8 rounded-sm flex flex-col justify-between">
              <div>
                <div className="font-sans text-xs text-[#E2DFD8] mb-4 uppercase tracking-widest font-medium">
                  PERFORMANCE BENCHMARK
                </div>

                <div className="font-display text-3xl font-bold text-white mb-3">
                  {activeCap.metricsSpec}
                </div>

                <p className="text-xs text-[#7E7C77] leading-relaxed font-sans">
                  All hardware components and custom software drivers undergo rigorous stress testing to guarantee 99.99% operational permanence across global installations.
                </p>
              </div>

              <div className="mt-10 pt-6 border-t border-white/10 flex items-center justify-between text-xs font-sans text-[#C5C2BD]">
                <span>CRAFT STANDARD</span>
                <span className="text-white font-medium">PERMANENT ARCHITECTURE</span>
              </div>
            </div>
          </div>
        </div>

        {/* All Capabilities Grid */}
        <div className="space-y-10">
          <h3 className="font-sans text-xs text-[#E2DFD8] uppercase tracking-widest font-medium">
            ALL DISCIPLINE PILLARS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PLACEHOLDER_CAPABILITIES.map((cap, idx) => (
              <FeatureCard key={cap.id} capability={cap} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
