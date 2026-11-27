import React from 'react';
import { motion } from 'framer-motion';

interface CinematicTextProps {
  chapterTag?: string;
  headline: string;
  subtext?: string;
  className?: string;
}

export const CinematicText: React.FC<CinematicTextProps> = ({
  chapterTag,
  headline,
  subtext,
  className = ''
}) => {
  return (
    <div className={`space-y-4 ${className}`}>
      {chapterTag && (
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E02020] bg-white text-xs font-bold tracking-widest uppercase text-[#E02020] shadow-sm"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#E02020]" />
          {chapterTag}
        </motion.div>
      )}

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#171717] tracking-tight leading-[1.15]"
      >
        {headline}
      </motion.h2>

      {subtext && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base sm:text-lg text-[#171717]/80 font-normal max-w-2xl leading-relaxed"
        >
          {subtext}
        </motion.p>
      )}
    </div>
  );
};
