import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';

interface ImageCardProps {
  src: string;
  alt: string;
  caption?: string;
  aspectRatio?: 'landscape' | 'portrait' | 'square' | 'wide' | 'auto';
  className?: string;
}

export const ImageCard: React.FC<ImageCardProps> = ({
  src,
  alt,
  caption,
  aspectRatio = 'landscape',
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const aspectStyles = {
    landscape: 'aspect-[16/10]',
    portrait: 'aspect-[4/5]',
    square: 'aspect-square',
    wide: 'aspect-[21/9]',
    auto: 'h-auto',
  };

  return (
    <>
      <div
        className={`group relative bg-[#111319] border border-white/[0.07] hover:border-[#00F0FF]/40 transition-all duration-300 rounded-sm overflow-hidden cursor-pointer ${aspectStyles[aspectRatio]} ${className}`}
        onClick={() => setIsOpen(true)}
      >
        {/* Placeholder skeleton loader */}
        {!isLoaded && (
          <div className="absolute inset-0 bg-[#1D212A] animate-placeholder-pulse flex items-center justify-center">
            <span className="font-mono-tech text-xs text-[#6B7280]">
              [ LOADING_MEDIA / IMAGE_ASSET ]
            </span>
          </div>
        )}

        <img
          src={src}
          alt={alt}
          onLoad={() => setIsLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-700 ${
            isLoaded ? 'opacity-85 group-hover:opacity-100 group-hover:scale-105' : 'opacity-0'
          }`}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#090A0F]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
          <div className="flex items-center justify-between">
            {caption ? (
              <span className="font-mono-tech text-xs text-[#F3F4F6] truncate max-w-[80%]">
                {caption}
              </span>
            ) : (
              <span className="font-mono-tech text-xs text-[#9CA3AF]">
                [ VIEW_FULL_RESOLUTION ]
              </span>
            )}
            <div className="w-8 h-8 rounded-sm bg-[#090A0F]/90 border border-white/20 flex items-center justify-center text-white">
              <Maximize2 className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
            onClick={() => setIsOpen(false)}
          >
            <div className="relative max-w-6xl w-full max-h-[90vh] flex flex-col items-center">
              <button
                onClick={() => setIsOpen(false)}
                className="absolute -top-12 right-0 p-2 text-white/70 hover:text-white font-mono-tech text-xs flex items-center gap-1"
              >
                <span>[ CLOSE ]</span>
                <X className="w-5 h-5" />
              </button>
              <img
                src={src}
                alt={alt}
                className="max-w-full max-h-[80vh] object-contain rounded-sm border border-white/10"
              />
              {caption && (
                <p className="mt-4 font-mono-tech text-xs md:text-sm text-[#9CA3AF] text-center">
                  {caption}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
