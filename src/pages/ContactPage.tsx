import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, CheckCircle2, Globe, Shield, ArrowUpRight } from 'lucide-react';
import { SectionTitle } from '@/components/common/SectionTitle';
import { Button } from '@/components/common/Button';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    sector: 'Luxury Flagship',
    spatialScale: '500 - 1500 SQM',
    systemType: 'Spatial Architecture & Light',
    timeline: '2026',
    specifications: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#070709] text-[#F7F6F4] pt-36 pb-28">
      <div className="max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16">
        <SectionTitle
          title="Start a Conversation"
          subtitle="We collaborate with visionary architects, cultural institutions, and global brands to build unforgettable physical spaces."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left Column: Collaboration Form */}
          <div className="lg:col-span-7 bg-[#0E0E12] border border-white/10 p-8 sm:p-12 rounded-sm shadow-[0_30px_70px_rgba(0,0,0,0.8)]">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-16 text-center space-y-5"
              >
                <div className="w-16 h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-[#E2DFD8] mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-3xl font-bold text-white">
                  Message Received
                </h3>
                <p className="font-sans text-sm text-[#C5C2BD] max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out. A partner from our studio will connect with you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 font-sans text-xs text-[#E2DFD8] underline uppercase tracking-widest"
                >
                  Send Another Message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="font-sans text-xs text-[#E2DFD8] pb-3 border-b border-white/10 font-medium uppercase tracking-widest">
                  Tell Us About Your Project
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label className="block font-sans text-xs text-[#C5C2BD] mb-2.5 uppercase tracking-wider font-medium">
                      Your Name & Title
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Creative Director"
                      className="w-full bg-[#070709] border border-white/10 focus:border-[#E2DFD8] text-sm font-sans text-white px-4 py-3.5 rounded-sm outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-sans text-xs text-[#C5C2BD] mb-2.5 uppercase tracking-wider font-medium">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@organization.com"
                      className="w-full bg-[#070709] border border-white/10 focus:border-[#E2DFD8] text-sm font-sans text-white px-4 py-3.5 rounded-sm outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <label className="block font-sans text-xs text-[#C5C2BD] mb-2.5 uppercase tracking-wider font-medium">
                      Project Sector
                    </label>
                    <select
                      value={formData.sector}
                      onChange={(e) => setFormData({ ...formData, sector: e.target.value })}
                      className="w-full bg-[#070709] border border-white/10 focus:border-[#E2DFD8] text-sm font-sans text-white px-4 py-3.5 rounded-sm outline-none transition-colors"
                    >
                      <option value="Luxury Flagship">Luxury Flagship & Retail</option>
                      <option value="Architecture Museum">Architecture & Cultural Museums</option>
                      <option value="Automotive Mobility">Automotive & Mobility Pavilion</option>
                      <option value="Enterprise Lab">Enterprise Innovation Experience</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-sans text-xs text-[#C5C2BD] mb-2.5 uppercase tracking-wider font-medium">
                      Estimated Spatial Scale
                    </label>
                    <select
                      value={formData.spatialScale}
                      onChange={(e) => setFormData({ ...formData, spatialScale: e.target.value })}
                      className="w-full bg-[#070709] border border-white/10 focus:border-[#E2DFD8] text-sm font-sans text-white px-4 py-3.5 rounded-sm outline-none transition-colors"
                    >
                      <option value="< 500 SQM">&lt; 500 m²</option>
                      <option value="500 - 1500 SQM">500 - 1,500 m²</option>
                      <option value="1500 - 3000 SQM">1,500 - 3,000 m²</option>
                      <option value="3000+ SQM">3,000+ m² (Landmark Scale)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-sans text-xs text-[#C5C2BD] mb-2.5 uppercase tracking-wider font-medium">
                    Project Vision & Details
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.specifications}
                    onChange={(e) => setFormData({ ...formData, specifications: e.target.value })}
                    placeholder="Share your goals, physical site context, timeline, or creative intent..."
                    className="w-full bg-[#070709] border border-white/10 focus:border-[#E2DFD8] text-sm font-sans text-white px-4 py-3.5 rounded-sm outline-none transition-colors resize-none"
                  />
                </div>

                <Button
                  variant="accent"
                  size="lg"
                  icon={ArrowUpRight}
                  className="w-full justify-center"
                >
                  Start a Conversation
                </Button>
              </form>
            )}
          </div>

          {/* Right Column: Our Studios */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#0E0E12] border border-white/10 p-8 sm:p-10 rounded-sm space-y-8">
              <div className="font-sans text-xs text-[#E2DFD8] pb-3 border-b border-white/10 font-medium uppercase tracking-widest flex items-center justify-between">
                <span>Our Studios</span>
                <Globe className="w-4 h-4" />
              </div>

              <div className="space-y-5 font-sans text-sm">
                <div className="p-5 bg-[#070709] border border-white/10 rounded-sm">
                  <div className="text-white font-bold text-base">Tokyo Studio</div>
                  <div className="text-[#C5C2BD] mt-1">Minato-ku, Spatial Architecture District</div>
                  <div className="text-[#E2DFD8] text-xs mt-1">JST (UTC +9)</div>
                </div>

                <div className="p-5 bg-[#070709] border border-white/10 rounded-sm">
                  <div className="text-white font-bold text-base">London Studio</div>
                  <div className="text-[#C5C2BD] mt-1">Shoreditch Light & Kinetic Architecture Hub</div>
                  <div className="text-[#E2DFD8] text-xs mt-1">BST (UTC +1)</div>
                </div>

                <div className="p-5 bg-[#070709] border border-white/10 rounded-sm">
                  <div className="text-white font-bold text-base">New York Studio</div>
                  <div className="text-[#C5C2BD] mt-1">Brooklyn Spatial Research Facility</div>
                  <div className="text-[#E2DFD8] text-xs mt-1">EDT (UTC -4)</div>
                </div>
              </div>
            </div>

            {/* Direct Email */}
            <div className="bg-[#0E0E12] border border-white/10 p-8 rounded-sm space-y-3 font-sans text-xs">
              <div className="text-[#7E7C77] uppercase tracking-wider font-medium">Direct Inquiries</div>
              <div className="text-white font-semibold text-base">inquiries@experiential-studio.com</div>
              <div className="text-[#C5C2BD] flex items-center gap-2 pt-1">
                <Shield className="w-3.5 h-3.5 text-[#E2DFD8]" />
                <span>We maintain strict confidentiality across all collaborations.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
