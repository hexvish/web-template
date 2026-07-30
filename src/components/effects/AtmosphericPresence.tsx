import React, { useEffect, useRef } from 'react';

interface AtmosphericPresenceProps {
  intensity?: number;
  mood?: 'default' | 'violet' | 'cool-blue' | 'warm-architectural' | 'emerald';
}

export const AtmosphericPresence: React.FC<AtmosphericPresenceProps> = ({
  intensity = 1.0,
  mood = 'default',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    // Volumetric Haze Clouds
    const hazeClouds = [
      { x: width * 0.25, y: height * 0.25, radius: width * 0.4, vx: 0.1, vy: 0.05 },
      { x: width * 0.75, y: height * 0.55, radius: width * 0.45, vx: -0.08, vy: -0.06 },
      { x: width * 0.45, y: height * 0.85, radius: width * 0.35, vx: 0.06, vy: -0.04 },
    ];

    let time = 0;

    const render = () => {
      time += 0.006;
      ctx.clearRect(0, 0, width, height);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      const parallaxX = ((mx - width / 2) / width) * 12;
      const parallaxY = ((my - height / 2) / height) * 12;

      const effectiveIntensity = Math.max(0.15, intensity);

      let rgbStart = '226, 223, 216';
      let rgbMid = '212, 197, 169';

      if (mood === 'violet') {
        rgbStart = '190, 160, 240';
        rgbMid = '140, 110, 210';
      } else if (mood === 'cool-blue') {
        rgbStart = '160, 200, 245';
        rgbMid = '110, 150, 215';
      } else if (mood === 'warm-architectural') {
        rgbStart = '240, 215, 175';
        rgbMid = '205, 175, 135';
      } else if (mood === 'emerald') {
        rgbStart = '170, 215, 190';
        rgbMid = '120, 175, 145';
      }

      // 1. Slow Evolving Ambient Light Diffusion
      const gradAngleX = width * 0.5 + Math.sin(time * 0.6) * width * 0.25 + parallaxX;
      const gradAngleY = height * 0.35 + Math.cos(time * 0.5) * height * 0.2 + parallaxY;

      const ambientGlow = ctx.createRadialGradient(
        gradAngleX,
        gradAngleY,
        0,
        gradAngleX,
        gradAngleY,
        width * 0.6
      );
      ambientGlow.addColorStop(0, `rgba(${rgbStart}, ${0.06 * effectiveIntensity})`);
      ambientGlow.addColorStop(0.5, `rgba(${rgbMid}, ${0.02 * effectiveIntensity})`);
      ambientGlow.addColorStop(1, 'rgba(7, 7, 9, 0)');
      ctx.fillStyle = ambientGlow;
      ctx.fillRect(0, 0, width, height);

      // 2. Breathable Volumetric Haze Clouds
      hazeClouds.forEach((cloud, idx) => {
        cloud.x += cloud.vx;
        cloud.y += cloud.vy;

        if (cloud.x < -cloud.radius) cloud.x = width + cloud.radius;
        if (cloud.x > width + cloud.radius) cloud.x = -cloud.radius;
        if (cloud.y < -cloud.radius) cloud.y = height + cloud.radius;
        if (cloud.y > height + cloud.radius) cloud.y = -cloud.radius;

        const hazeGrad = ctx.createRadialGradient(
          cloud.x + parallaxX * (0.3 + idx * 0.2),
          cloud.y + parallaxY * (0.3 + idx * 0.2),
          0,
          cloud.x + parallaxX * (0.3 + idx * 0.2),
          cloud.y + parallaxY * (0.3 + idx * 0.2),
          cloud.radius
        );
        hazeGrad.addColorStop(0, `rgba(${rgbStart}, ${0.03 * effectiveIntensity})`);
        hazeGrad.addColorStop(0.7, `rgba(14, 14, 18, ${0.01 * effectiveIntensity})`);
        hazeGrad.addColorStop(1, 'rgba(7, 7, 9, 0)');

        ctx.fillStyle = hazeGrad;
        ctx.fillRect(0, 0, width, height);
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, [intensity, mood]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-1000"
    />
  );
};
