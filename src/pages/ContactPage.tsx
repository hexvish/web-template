import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, Globe, Shield } from 'lucide-react';
import { SectionTitle } from '@/components/common/SectionTitle';
import { Button } from '@/components/common/Button';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    sector: 'Luxury Flagship',
    spatialScale: '500 - 1500 SQM',
    systemType: 'Spatial Architecture & Real-Time Graphics',
    timeline: 'Q3/Q4 2026',
    specifications: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#090A0F] text-[#F3F4F6] pt-32 pb-24">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        <SectionTitle
          index="01"
          title="PROJECT INITIATION PROTOCOL"
          subtitle="[PLACEHOLDER_COPY / Direct technical channel to discuss spatial installations, hardware custom fabrication, or realtime engine architecture.]"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Form Container */}
          <div className="lg:col-span-7 bg-[#111319] border border-white/10 p-8 sm:p-10 rounded-sm corner-crosshairs">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-16 text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF] flex items-center justify-center text-[#00F0FF] mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-2xl font-bold text-white">
                  [ INQUIRY PROTOCOL TRANSMITTED ]
                </h3>
                <p className="font-mono-tech text-xs text-[#9CA3AF] max-w-md mx-auto">
                  [PLACEHOLDER_RESPONSE / Your technical parameters have been received. Our senior engineering director will respond within &lt; 24 hours.]
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 font-mono-tech text-xs text-[#00F0FF] underline uppercase"
                >
                  [ TRANSMIT ANOTHER SPECIFICATION ]
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="font-mono-tech text-xs text-[#00F0FF] pb-2 border-b border-white/10 flex items-center justify-between">
                  <span>// TECHNICAL SPECIFICATION FORM</span>
                  <span>[ CONFIDENTIAL ]</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-mono-tech text-xs text-[#9CA3AF] mb-2 uppercase">
                      [ CONTACT NAME / TITLE ]
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="[ e.g. Executive Director ]"
                      className="w-full bg-[#090A0F] border border-white/10 focus:border-[#00F0FF] text-xs font-mono-tech text-white px-4 py-3 rounded-sm outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-mono-tech text-xs text-[#9CA3AF] mb-2 uppercase">
                      [ DIRECT EMAIL ADDRESS ]
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="[ director@organization.com ]"
                      className="w-full bg-[#090A0F] border border-white/10 focus:border-[#00F0FF] text-xs font-mono-tech text-white px-4 py-3 rounded-sm outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-mono-tech text-xs text-[#9CA3AF] mb-2 uppercase">
                      [ TARGET SECTOR ]
                    </label>
                    <select
                      value={formData.sector}
                      onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                      className="w-full bg-[#090A0F] border border-white/10 focus:border-[#00F0FF] text-xs font-mono-tech text-white px-4 py-3 rounded-sm outline-none transition-colors"
                    >
                      <option value="Luxury Flagship">Luxury Flagship & Retail</option>
                      <option value="Architecture Museum">Architecture & Museums</option>
                      <option value="Automotive Mobility">Automotive & Mobility R&D</option>
                      <option value="Enterprise Lab">Enterprise Innovation Lab</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-mono-tech text-xs text-[#9CA3AF] mb-2 uppercase">
                      [ ESTIMATED SPATIAL SCALE ]
                    </label>
                    <select
                      value={formData.spatialScale}
                      onChange={(e) => setFormData({ ...formData, spatialScale: e.target.value })}
                      className="w-full bg-[#090A0F] border border-white/10 focus:border-[#00F0FF] text-xs font-mono-tech text-white px-4 py-3 rounded-sm outline-none transition-colors"
                    >
                      <option value="< 500 SQM">&lt; 500 SQM</option>
                      <option value="500 - 1500 SQM">500 - 1,500 SQM</option>
                      <option value="1500 - 3000 SQM">1,500 - 3,000 SQM</option>
                      <option value="3000+ SQM">3,000+ SQM (Landmark Scale)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-mono-tech text-xs text-[#9CA3AF] mb-2 uppercase">
                    [ PROJECT SPECIFICATIONS / OUTLINE ]
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.specifications}
                    onChange={(e) => setFormData({ ...formData, specifications: e.target.value })}
                    placeholder="[ Outline physical site constraints, interactive requirements, hardware expectations, or timeline benchmarks... ]"
                    className="w-full bg-[#090A0F] border border-white/10 focus:border-[#00F0FF] text-xs font-mono-tech text-white px-4 py-3 rounded-sm outline-none transition-colors resize-none"
                  />
                </div>

                <Button
                  variant="accent"
                  size="lg"
                  icon={Send}
                  className="w-full justify-center"
                >
                  [ TRANSMIT TECHNICAL INQUIRY ]
                </Button>
              </form>
            )}
          </div>

          {/* Right Column: Studio Hub Specifications & Clocks */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#111319] border border-white/10 p-8 rounded-sm space-y-6">
              <div className="font-mono-tech text-xs text-[#00F0FF] pb-3 border-b border-white/10 flex items-center justify-between">
                <span>// GLOBAL STUDIO HUBS</span>
                <Globe className="w-4 h-4" />
              </div>

              <div className="space-y-4 font-mono-tech text-xs">
                <div className="p-4 bg-[#090A0F] border border-white/10 rounded-sm">
                  <div className="text-white font-bold">[ TOKYO LAB ]</div>
                  <div className="text-[#9CA3AF] mt-1">Minato-ku, Spatial Tech District</div>
                  <div className="text-[#00F0FF] mt-1">JST (UTC +9)</div>
                </div>

                <div className="p-4 bg-[#090A0F] border border-white/10 rounded-sm">
                  <div className="text-white font-bold">[ LONDON LAB ]</div>
                  <div className="text-[#9CA3AF] mt-1">Shoreditch Kinetic Architecture Hub</div>
                  <div className="text-[#00F0FF] mt-1">BST (UTC +1)</div>
                </div>

                <div className="p-4 bg-[#090A0F] border border-white/10 rounded-sm">
                  <div className="text-white font-bold">[ NEW YORK LAB ]</div>
                  <div className="text-[#9CA3AF] mt-1">Brooklyn Navy Yard Fab Facility</div>
                  <div className="text-[#00F0FF] mt-1">EDT (UTC -4)</div>
                </div>
              </div>
            </div>

            {/* Direct Channel Pill */}
            <div className="bg-[#111319] border border-white/10 p-6 rounded-sm space-y-3 font-mono-tech text-xs">
              <div className="text-[#6B7280]">DIRECT ENCRYPTED CHANNEL</div>
              <div className="text-white font-bold text-sm">inquiries@experiential-studio-template.com</div>
              <div className="text-[#00F0FF] flex items-center gap-1.5 pt-1">
                <Shield className="w-3.5 h-3.5" />
                <span>256-BIT ENCRYPTED TRANSMISSION</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
