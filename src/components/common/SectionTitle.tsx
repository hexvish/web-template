import React from 'react';
import { motion } from 'framer-motion';

interface SectionTitleProps {
  index?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
  action?: React.ReactNode;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  index,
  title,
  subtitle,
  align = 'left',
  className = '',
  action,
}) => {
  const alignStyles = {
    left: 'text-left items-start',
    center: 'text-center items-center mx-auto',
    right: 'text-right items-end ml-auto',
  };

  return (
    <div className={`flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14 md:mb-24 ${className}`}>
      <div className={`flex flex-col max-w-4xl ${alignStyles[align]}`}>
        {index && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 font-mono-tech text-xs uppercase tracking-widest text-[#E2DFD8] mb-4"
          >
            <span className="w-6 h-[1px] bg-[#E2DFD8]" />
            <span>EXHIBITION {index}</span>
          </motion.div>
        )}

        <motion.h2
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F7F6F4] leading-[1.02]"
        >
          {title}
        </motion.h2>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-base md:text-xl text-[#C5C2BD] max-w-2xl font-light leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}
      </div>

      {action && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="shrink-0"
        >
          {action}
        </motion.div>
      )}
    </div>
  );
};
