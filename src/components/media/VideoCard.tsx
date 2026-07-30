import React, { useRef, useState } from 'react';
import { Volume2, VolumeX, Play, Pause } from 'lucide-react';

interface VideoCardProps {
  src: string;
  poster?: string;
  caption?: string;
  aspectRatio?: 'landscape' | 'wide' | 'square';
  className?: string;
}

export const VideoCard: React.FC<VideoCardProps> = ({
  src,
  poster,
  caption,
  aspectRatio = 'wide',
  className = '',
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const aspectStyles = {
    landscape: 'aspect-[16/10]',
    wide: 'aspect-[21/9]',
    square: 'aspect-square',
  };

  return (
    <div className={`relative bg-[#090A0F] border border-white/[0.07] rounded-sm overflow-hidden group ${aspectStyles[aspectRatio]} ${className}`}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity duration-500"
      />

      {/* Dark Ambient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#090A0F]/80 via-transparent to-black/20 pointer-events-none" />

      {/* Video Controls Bar */}
      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <button
            onClick={togglePlay}
            className="w-8 h-8 rounded-sm bg-[#090A0F]/80 border border-white/10 hover:border-[#00F0FF] flex items-center justify-center text-white transition-colors"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={toggleMute}
            className="w-8 h-8 rounded-sm bg-[#090A0F]/80 border border-white/10 hover:border-[#00F0FF] flex items-center justify-center text-white transition-colors"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
          {caption && (
            <span className="hidden sm:inline font-mono-tech text-xs text-[#9CA3AF] ml-2">
              {caption}
            </span>
          )}
        </div>

        <span className="font-mono-tech text-[10px] text-[#00F0FF] bg-[#090A0F]/80 px-2 py-1 border border-white/10 rounded-sm">
          [ REAL-TIME_LOOP / 240FPS ]
        </span>
      </div>
    </div>
  );
};
