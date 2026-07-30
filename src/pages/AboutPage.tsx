import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Globe, Cpu, Award, Terminal } from 'lucide-react';
import { SectionTitle } from '@/components/common/SectionTitle';
import { Button } from '@/components/common/Button';

interface AboutPageProps {
  onNavigate: (pageId: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#090A0F] text-[#F3F4F6] pt-32 pb-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Section Title */}
        <SectionTitle
          index="01"
          title="STUDIO PHILOSOPHY & MANIFESTO"
          subtitle="[PLACEHOLDER_COPY / We view technology as architectural material—combining low-latency hardware engineering with spatial art.]"
        />

        {/* Manifesto Block */}
        <div className="bg-[#111319] border border-white/10 p-8 sm:p-12 lg:p-16 rounded-sm mb-20 corner-crosshairs">
          <div className="max-w-4xl space-y-8">
            <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              &quot;TECHNOLOGY MUST NOT LOOK LIKE AN AFTERTHOUGHT SCREEN STUCK ON A WALL. IT MUST BE INTEGRATED INTO THE PHYSICAL BONES OF THE ARCHITECTURE.&quot;
            </h2>

            <p className="text-base sm:text-lg text-[#9CA3AF] leading-relaxed font-normal">
              [PLACEHOLDER_COPY / Standard agency approaches rely on off-the-shelf software and consumer hardware. Our engineering philosophy builds bespoke FPGA controllers, custom spatial audio arrays, and realtime graphics engines from the ground up to achieve permanent architectural longevity.]
            </p>

            <div className="pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono-tech text-xs">
              <div>
                <span className="text-[#6B7280]">01 / PRINCIPLE</span>
                <div className="text-white font-bold mt-1">[ ZERO-LATENCY STANDARD ]</div>
              </div>
              <div>
                <span className="text-[#6B7280]">02 / PRINCIPLE</span>
                <div className="text-white font-bold mt-1">[ PERMANENT RIGGING ]</div>
              </div>
              <div>
                <span className="text-[#6B7280]">03 / PRINCIPLE</span>
                <div className="text-[#00F0FF] font-bold mt-1">[ 100% CUSTOM CODEBASE ]</div>
              </div>
            </div>
          </div>
        </div>

        {/* Spatial Lab Capabilities */}
        <div className="mb-20">
          <SectionTitle
            index="02"
            title="SPATIAL RESEARCH LABS"
            subtitle="[PLACEHOLDER_COPY / Rapid prototyping labs equipped with multi-channel LiDAR tracking, 5-axis CNC titanium milling, and high-frequency sound chambers.]"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#111319] border border-white/10 p-8 rounded-sm space-y-4">
              <Cpu className="w-8 h-8 text-[#00F0FF]" />
              <h3 className="font-display text-xl font-bold text-white">
                HARDWARE FABRICATION LAB
              </h3>
              <p className="text-xs md:text-sm text-[#9CA3AF] leading-relaxed">
                [PLACEHOLDER_COPY / Precision metal milling, custom PCB layout design, and thermal stress testing for permanent architectural enclosures.]
              </p>
            </div>

            <div className="bg-[#111319] border border-white/10 p-8 rounded-sm space-y-4">
              <Globe className="w-8 h-8 text-[#00F0FF]" />
              <h3 className="font-display text-xl font-bold text-white">
                SPATIAL SIMULATION CHAMBER
              </h3>
              <p className="text-xs md:text-sm text-[#9CA3AF] leading-relaxed">
                [PLACEHOLDER_COPY / 1:1 scale optical projection mapping and wavefield acoustic isolation testing environment.]
              </p>
            </div>

            <div className="bg-[#111319] border border-white/10 p-8 rounded-sm space-y-4">
              <ShieldCheck className="w-8 h-8 text-[#00F0FF]" />
              <h3 className="font-display text-xl font-bold text-white">
                TELEMETRY & FAILOVER SUITE
              </h3>
              <p className="text-xs md:text-sm text-[#9CA3AF] leading-relaxed">
                [PLACEHOLDER_COPY / 24/7 automated cloud monitoring infrastructure checking frame rates, thermal nodes, and power draw globally.]
              </p>
            </div>
          </div>
        </div>

        {/* Global Deployment Footer Trigger */}
        <div className="bg-[#111319] border border-white/10 p-8 rounded-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="font-mono-tech text-xs text-[#00F0FF]">[ GLOBAL SITE DEPLOYMENT ]</div>
            <div className="font-display text-xl font-bold text-white mt-1">
              READY TO DISCUSS AN ARCHITECTURAL INSTALLATION?
            </div>
          </div>

          <Button
            variant="accent"
            size="md"
            onClick={() => onNavigate('contact')}
          >
            [ INITIATE DISCUSSIONS ]
          </Button>
        </div>
      </div>
    </div>
  );
};
