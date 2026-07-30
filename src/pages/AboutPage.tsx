import React from 'react';
import { Sparkles, Globe, ShieldCheck } from 'lucide-react';
import { SectionTitle } from '@/components/common/SectionTitle';
import { Button } from '@/components/common/Button';

interface AboutPageProps {
  onNavigate: (pageId: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#070709] text-[#F7F6F4] pt-36 pb-28">
      <div className="max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Manifesto Title */}
        <SectionTitle
          title="Studio Manifesto"
          subtitle="We view technology as an architectural material—combining physical spatial design with realtime light and sensory craft."
        />

        {/* Manifesto Block */}
        <div className="bg-[#0E0E12] border border-white/10 p-8 sm:p-14 lg:p-20 rounded-sm mb-24 shadow-[0_35px_90px_rgba(0,0,0,0.85)]">
          <div className="max-w-4xl space-y-10">
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight">
              &quot;Technology must not look like screens stuck on a wall. It must be integrated into the physical bones of the architecture.&quot;
            </h2>

            <p className="text-lg sm:text-2xl text-[#C5C2BD] leading-relaxed font-light">
              Standard agency approaches rely on off-the-shelf software and consumer displays. Our philosophy builds bespoke spatial light arrays, custom acoustic synthesis, and responsive physical kinetic structures from the ground up to achieve permanent architectural impact.
            </p>

            <div className="pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-8 font-sans text-xs uppercase tracking-widest text-[#C5C2BD]">
              <div>
                <span className="text-[#7E7C77] block mb-1">01 / PRINCIPLE</span>
                <div className="text-white font-bold text-sm">Instant Response</div>
              </div>
              <div>
                <span className="text-[#7E7C77] block mb-1">02 / PRINCIPLE</span>
                <div className="text-white font-bold text-sm">Architectural Craft</div>
              </div>
              <div>
                <span className="text-[#7E7C77] block mb-1">03 / PRINCIPLE</span>
                <div className="text-[#E2DFD8] font-bold text-sm">Continuous Permanence</div>
              </div>
            </div>
          </div>
        </div>

        {/* Spatial Research Labs */}
        <div className="mb-24">
          <SectionTitle
            title="Spatial Research Labs"
            subtitle="Rapid prototyping environments equipped for physical sculpture, soundfield calibration, and optical testing."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="bg-[#0E0E12] border border-white/10 p-10 rounded-sm space-y-5">
              <Sparkles className="w-8 h-8 text-[#E2DFD8]" />
              <h3 className="font-display text-2xl font-bold text-white">
                Physical Craft Lab
              </h3>
              <p className="text-sm text-[#C5C2BD] leading-relaxed font-light">
                Precision metal fabrication, custom housing design, and thermal stress testing for permanent physical installations.
              </p>
            </div>

            <div className="bg-[#0E0E12] border border-white/10 p-10 rounded-sm space-y-5">
              <Globe className="w-8 h-8 text-[#E2DFD8]" />
              <h3 className="font-display text-2xl font-bold text-white">
                Optical Light Chamber
              </h3>
              <p className="text-sm text-[#C5C2BD] leading-relaxed font-light">
                Full-scale optical beamforming projection mapping and acoustic wavefield sound calibration environment.
              </p>
            </div>

            <div className="bg-[#0E0E12] border border-white/10 p-10 rounded-sm space-y-5">
              <ShieldCheck className="w-8 h-8 text-[#E2DFD8]" />
              <h3 className="font-display text-2xl font-bold text-white">
                Operational Care
              </h3>
              <p className="text-sm text-[#C5C2BD] leading-relaxed font-light">
                24/7 automated remote care checking light output, thermal balance, and physical motion across global sites.
              </p>
            </div>
          </div>
        </div>

        {/* Call to Collaboration */}
        <div className="bg-[#0E0E12] border border-white/10 p-10 rounded-sm flex flex-col sm:flex-row items-center justify-between gap-8">
          <div>
            <div className="font-sans text-xs text-[#E2DFD8] uppercase tracking-widest font-medium">GLOBAL COLLABORATIONS</div>
            <div className="font-display text-2xl font-bold text-white mt-1">
              Ready to discuss an architectural installation?
            </div>
          </div>

          <Button
            variant="accent"
            size="md"
            onClick={() => onNavigate('contact')}
          >
            Start a Conversation
          </Button>
        </div>
      </div>
    </div>
  );
};
