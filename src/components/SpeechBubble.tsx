import React from 'react';
import { motion } from 'framer-motion';

interface SpeechBubbleProps {
  text: string;
  speaker?: string;
  className?: string;
}

export const SpeechBubble: React.FC<SpeechBubbleProps> = ({
  text,
  speaker = 'Zevo',
  className = ''
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`relative inline-block w-full max-w-md sm:max-w-lg bg-white rounded-2xl px-5 py-3 border border-[#171717]/10 shadow-[0_4px_16px_rgba(0,0,0,0.05)] ${className}`}
    >
      <div className="flex items-center gap-1.5 mb-1">
        <span className="w-1.5 h-1.5 rounded-full bg-[#E02020] animate-pulse" />
        <span className="text-[10px] font-bold tracking-wider uppercase text-[#E02020]">
          {speaker}
        </span>
      </div>
      <p className="text-xs sm:text-[13px] font-medium text-[#171717] leading-tight line-clamp-2">
        {text}
      </p>

      {/* Subtle Tail */}
      <div className="absolute -bottom-1.5 right-12 w-3 h-3 bg-white border-r border-b border-[#171717]/10 rotate-45 transform" />
    </motion.div>
  );
};
