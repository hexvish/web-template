import React, { useState } from 'react';
import { Send, MapPin, Mail, Clock, CheckCircle2 } from 'lucide-react';
import { SectionTitle } from '@/components/common/SectionTitle';
import { Button } from '@/components/common/Button';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    projectType: 'Spatial Installation',
    scale: '500 - 1,000 m²',
    timeline: 'Within 6-12 months',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const offices = [
    {
      city: 'Tokyo Studio',
      address: 'Minato-ku Spatial Architecture District',
      timezone: 'JST (UTC +9)',
      email: 'tokyo@acemetrics.io',
    },
    {
      city: 'London Hub',
      address: 'Shoreditch Kinetic Architecture Hub',
      timezone: 'BST (UTC +1)',
      email: 'london@acemetrics.io',
    },
    {
      city: 'New York Facility',
      address: 'Brooklyn Spatial Research Facility',
      timezone: 'EDT (UTC -4)',
      email: 'ny@acemetrics.io',
    },
  ];

  return (
    <div className="min-h-screen bg-[#070709] text-[#F7F6F4] pt-36 pb-28">
      <div className="max-w-[1480px] mx-auto px-6 sm:px-10 lg:px-16">
        {/* Title */}
        <SectionTitle
          title="Start a Conversation"
          subtitle="Tell us about your spatial installation, kinetic lighting project, or physical hardware requirements."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Contact Form Section */}
          <div className="lg:col-span-7 bg-[#0E0E12] border border-white/10 p-8 sm:p-12 rounded-sm shadow-[0_30px_70px_rgba(0,0,0,0.8)]">
            {isSubmitted ? (
              <div className="py-16 text-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-[#181820] border border-[#E2DFD8] text-[#E2DFD8] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-sans text-3xl font-bold text-white">
                  Inquiry Received
                </h3>
                <p className="font-sans text-base text-[#C5C2BD] max-w-md mx-auto leading-relaxed font-light">
                  Thank you for reaching out. A partner from our Tokyo, London, or New York studio will review your project requirements and respond within 24 hours.
                </p>
                <Button variant="secondary" size="md" onClick={() => setIsSubmitted(false)}>
                  Submit Another Inquiry
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-2">
                    <label className="block font-sans text-xs uppercase tracking-wider text-[#E2DFD8] font-medium">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Kenji Sato"
                      className="w-full bg-[#070709] border border-white/10 focus:border-[#E2DFD8] text-sm text-white px-4 py-3.5 rounded-sm outline-none transition-colors"
                    />
                  </div>

                  {/* Organization */}
                  <div className="space-y-2">
                    <label className="block font-sans text-xs uppercase tracking-wider text-[#E2DFD8] font-medium">
                      Organization / Practice *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      placeholder="e.g. Global Architectural Group"
                      className="w-full bg-[#070709] border border-white/10 focus:border-[#E2DFD8] text-sm text-white px-4 py-3.5 rounded-sm outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label className="block font-sans text-xs uppercase tracking-wider text-[#E2DFD8] font-medium">
                    Corporate Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. sato@global-arch.com"
                    className="w-full bg-[#070709] border border-white/10 focus:border-[#E2DFD8] text-sm text-white px-4 py-3.5 rounded-sm outline-none transition-colors"
                  />
                </div>

                {/* Project Category Selection */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block font-sans text-xs uppercase tracking-wider text-[#E2DFD8] font-medium">
                      Project Discipline
                    </label>
                    <select
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full bg-[#070709] border border-white/10 focus:border-[#E2DFD8] text-sm text-white px-4 py-3.5 rounded-sm outline-none transition-colors"
                    >
                      <option>Spatial Architecture</option>
                      <option>Real-Time Light & Shaders</option>
                      <option>Spatial Audio Architecture</option>
                      <option>Sensory Floor / Materials</option>
                      <option>Permanent Exhibition Operations</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="block font-sans text-xs uppercase tracking-wider text-[#E2DFD8] font-medium">
                      Target Timeline
                    </label>
                    <select
                      value={formData.timeline}
                      onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                      className="w-full bg-[#070709] border border-white/10 focus:border-[#E2DFD8] text-sm text-white px-4 py-3.5 rounded-sm outline-none transition-colors"
                    >
                      <option>Immediate (Within 3 months)</option>
                      <option>Within 6-12 months</option>
                      <option>Concept Phase (12+ months)</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label className="block font-sans text-xs uppercase tracking-wider text-[#E2DFD8] font-medium">
                    Project Overview & Site Specifications
                  </label>
                  <textarea
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe spatial scale, physical location, architectural vision, or key hardware constraints..."
                    className="w-full bg-[#070709] border border-white/10 focus:border-[#E2DFD8] text-sm text-white p-4 rounded-sm outline-none transition-colors resize-none"
                  />
                </div>

                {/* Submit */}
                <Button variant="primary" size="lg" icon={Send} className="w-full justify-center">
                  Submit Project Inquiry
                </Button>
              </form>
            )}
          </div>

          {/* Studios Info Sidebar */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#0E0E12] border border-white/10 p-8 rounded-sm space-y-6">
              <div className="font-sans text-xs text-[#E2DFD8] uppercase tracking-widest font-medium">
                DIRECT CONTACT
              </div>

              <div className="space-y-4 font-sans text-sm text-[#C5C2BD]">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#E2DFD8]" />
                  <span>inquiries@acemetrics.io</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#E2DFD8]" />
                  <span>24-Hour Studio Review Response</span>
                </div>
              </div>
            </div>

            {/* Offices List */}
            <div className="space-y-6">
              <div className="font-sans text-xs text-[#E2DFD8] uppercase tracking-widest font-medium">
                GLOBAL RESEARCH STUDIOS
              </div>

              <div className="space-y-4">
                {offices.map((off, idx) => (
                  <div
                    key={idx}
                    className="bg-[#0E0E12] border border-white/10 p-6 rounded-sm space-y-2 hover:border-white/20 transition-colors"
                  >
                    <div className="flex items-center justify-between font-sans text-sm font-bold text-white">
                      <span className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#E2DFD8]" />
                        {off.city}
                      </span>
                      <span className="text-xs text-[#7E7C77] font-normal">{off.timezone}</span>
                    </div>
                    <div className="font-sans text-xs text-[#C5C2BD]">{off.address}</div>
                    <div className="font-sans text-xs text-[#E2DFD8] font-medium pt-1">
                      {off.email}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
