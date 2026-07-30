import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { Play, Pause } from 'lucide-react';

interface VideoCardProps {
  src: string;
  poster?: string;
  caption?: string;
  aspectRatio?: 'landscape' | 'portrait' | 'wide';
}

export const VideoCard: React.FC<VideoCardProps> = ({
  src,
  poster = 'https://images.unsplash.com/photo-1508739773434-c26b3d09e071?q=80&w=1600&auto=format&fit=crop',
  caption,
  aspectRatio = 'landscape',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const isInView = useInView(containerRef, { amount: 0.5 });
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isInView) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }, [isInView]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const aspectStyles = {
    landscape: 'aspect-[16/10]',
    portrait: 'aspect-[4/5]',
    wide: 'aspect-[21/9]',
  };

  return (
    <div
      ref={containerRef}
      className={`relative w-full ${aspectStyles[aspectRatio]} bg-[#070709] border border-white/10 rounded-sm overflow-hidden group cursor-pointer shadow-[0_30px_70px_rgba(0,0,0,0.8)]`}
      onClick={togglePlay}
    >
      {/* Poster Image Dissolve */}
      <motion.img
        src={poster}
        alt="Video Poster"
        animate={{ opacity: isLoaded && isPlaying ? 0 : 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 w-full h-full object-cover z-10 filter brightness-90"
      />

      {/* Embedded HTML5 Video */}
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        onLoadedData={() => setIsLoaded(true)}
        className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-700"
      />

      {/* Control Overlay Dissolve */}
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500 z-20 flex flex-col justify-between p-6">
        <div className="flex justify-end">
          <div className="w-10 h-10 rounded-full bg-[#070709]/80 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-80 group-hover:opacity-100 transition-all duration-300">
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
          </div>
        </div>

        {caption && (
          <div className="font-sans text-xs text-[#E2DFD8] bg-[#070709]/80 backdrop-blur-md px-4 py-2 border border-white/10 rounded-full self-start font-medium uppercase tracking-wider">
            {caption}
          </div>
        )}
      </div>
    </div>
  );
};
