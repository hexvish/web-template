import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sliders, Copy, Check, Shield, Layers, Type, Move } from 'lucide-react';
import { DESIGN_TOKENS } from '@/design-system/tokens';

interface DesignSystemInspectorProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DesignSystemInspector: React.FC<DesignSystemInspectorProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'colors' | 'typography' | 'spacing' | 'motion'>('colors');
  const [copied, setCopied] = useState(false);

  const handleCopyTokens = () => {
    navigator.clipboard.writeText(JSON.stringify(DESIGN_TOKENS, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-2xl bg-[#090A0F] border-l border-white/10 p-6 md:p-8 flex flex-col justify-between overflow-y-auto"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-sm bg-[#00F0FF]/10 border border-[#00F0FF]/30 flex items-center justify-center text-[#00F0FF]">
                    <Sliders className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      DESIGN SYSTEM TOKEN INSPECTOR
                    </h3>
                    <p className="font-mono-tech text-xs text-[#9CA3AF]">
                      [ LIVE ENGINE ARCHITECTURE & TOKENS ]
                    </p>
                  </div>
                </div>

                <button
                  onClick={onClose}
                  className="p-2 text-[#9CA3AF] hover:text-white bg-[#111319] border border-white/10 rounded-sm"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Tabs */}
              <div className="flex items-center gap-2 py-6 border-b border-white/10 font-mono-tech text-xs">
                {(['colors', 'typography', 'spacing', 'motion'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3.5 py-2 rounded-sm border uppercase transition-colors ${
                      activeTab === tab
                        ? 'bg-[#00F0FF] text-[#090A0F] border-[#00F0FF] font-bold'
                        : 'bg-[#111319] text-[#9CA3AF] border-white/10 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              {/* Tab Contents */}
              <div className="py-6 space-y-6">
                {activeTab === 'colors' && (
                  <div className="space-y-4">
                    <div className="font-mono-tech text-xs text-[#00F0FF]">
                      // COLOR PALETTE & TOKENS
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {Object.entries(DESIGN_TOKENS.colors).map(([key, val]) => (
                        <div
                          key={key}
                          className="bg-[#111319] border border-white/10 p-3 rounded-sm flex items-center justify-between"
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className="w-8 h-8 rounded-sm border border-white/20 shadow-inner shrink-0"
                              style={{ backgroundColor: val }}
                            />
                            <div className="flex flex-col">
                              <span className="font-mono-tech text-xs font-semibold text-white">
                                {key}
                              </span>
                              <span className="font-mono-tech text-[10px] text-[#6B7280]">
                                {val}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'typography' && (
                  <div className="space-y-4">
                    <div className="font-mono-tech text-xs text-[#00F0FF]">
                      // TYPOGRAPHY SPECIFICATIONS
                    </div>

                    <div className="space-y-3 font-mono-tech text-xs">
                      <div className="bg-[#111319] border border-white/10 p-4 rounded-sm">
                        <span className="text-[#6B7280]">DISPLAY FONT:</span>
                        <div className="font-display text-2xl font-bold text-white mt-1">
                          Syne Display Heavy 800
                        </div>
                      </div>

                      <div className="bg-[#111319] border border-white/10 p-4 rounded-sm">
                        <span className="text-[#6B7280]">TECHNICAL MONO FONT:</span>
                        <div className="font-mono-tech text-base text-[#00F0FF] mt-1">
                          Space Grotesk Technical [ 01 / 240Hz ]
                        </div>
                      </div>

                      <div className="bg-[#111319] border border-white/10 p-4 rounded-sm">
                        <span className="text-[#6B7280]">BODY SANS FONT:</span>
                        <div className="font-sans text-sm text-[#9CA3AF] mt-1">
                          Inter Clean Editorial Text Body scale (14px - 18px leading relaxed)
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'spacing' && (
                  <div className="space-y-4">
                    <div className="font-mono-tech text-xs text-[#00F0FF]">
                      // SPACING & BREAKPOINTS
                    </div>

                    <div className="space-y-2 font-mono-tech text-xs">
                      {Object.entries(DESIGN_TOKENS.spacing).map(([key, val]) => (
                        <div
                          key={key}
                          className="bg-[#111319] border border-white/10 p-3 rounded-sm flex justify-between"
                        >
                          <span className="text-[#9CA3AF]">{key}</span>
                          <span className="text-white font-semibold">{val}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'motion' && (
                  <div className="space-y-4">
                    <div className="font-mono-tech text-xs text-[#00F0FF]">
                      // MOTION PRESETS & EASING CURVES
                    </div>

                    <div className="bg-[#111319] border border-white/10 p-4 rounded-sm font-mono-tech text-xs space-y-3">
                      <div>
                        <span className="text-[#6B7280]">PRIMARY BEZIER:</span>
                        <div className="text-[#00F0FF] mt-0.5">cubic-bezier(0.16, 1, 0.3, 1)</div>
                      </div>
                      <div>
                        <span className="text-[#6B7280]">SCROLL REVEAL DISTANCE:</span>
                        <div className="text-white mt-0.5">30px vertical translate / 0.6s duration</div>
                      </div>
                      <div>
                        <span className="text-[#6B7280]">MAGNETIC SPRING PHYSICS:</span>
                        <div className="text-white mt-0.5">stiffness: 250, damping: 20, mass: 0.5</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-white/10 flex items-center justify-between">
              <span className="font-mono-tech text-xs text-[#6B7280]">
                [ EXPERIENTIAL DESIGN SYSTEM v2.4 ]
              </span>

              <button
                onClick={handleCopyTokens}
                className="flex items-center gap-2 font-mono-tech text-xs uppercase px-4 py-2.5 bg-[#00F0FF] text-[#090A0F] font-bold rounded-sm hover:bg-white transition-colors"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? '[ COPIED TO CLIPBOARD ]' : '[ COPY TOKENS JSON ]'}</span>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
