import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Lightbulb, 
  Search, 
  Layers, 
  Palette, 
  Cpu, 
  Rocket
} from 'lucide-react';
import { WORK_STAGES } from '../data/siteData';

export const TurningIdeasSection: React.FC = () => {
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);

  const stageIcons = [
    <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5" key="1" />,
    <Search className="w-4 h-4 sm:w-5 sm:h-5" key="2" />,
    <Layers className="w-4 h-4 sm:w-5 sm:h-5" key="3" />,
    <Palette className="w-4 h-4 sm:w-5 sm:h-5" key="4" />,
    <Cpu className="w-4 h-4 sm:w-5 sm:h-5" key="5" />,
    <Rocket className="w-4 h-4 sm:w-5 sm:h-5" key="6" />,
  ];

  return (
    <section id="process" className="h-screen w-full flex items-center justify-center bg-[#FAFAFC] relative overflow-hidden pt-12 pb-2 border-t border-[#171717]/5">
      {/* Background Architectural Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#171717_0.75px,transparent_0.75px)] [background-size:24px_24px] opacity-[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-center h-full max-h-[750px]">
        
        {/* Section Header */}
        <div className="flex items-end justify-between mb-2">
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-[#171717] tracking-tight">
              <span className="font-extrabold text-xl sm:text-2xl">How I Work</span> — <span className="text-xs sm:text-sm font-medium text-[#171717]/70">Click Any Stage To Expand</span>
            </h2>
          </div>

          <div className="text-xs font-bold text-[#171717]">
            <span className="text-[#E02020]">0{activeStageIndex + 1}</span> / 06 Active
          </div>
        </div>

        {/* 6-Card Horizontal Accordion Deck - Clean, pure layout: Title, Character with Speech Bubble, Card Name & Page Number */}
        <div className="flex flex-row gap-2 h-[410px] sm:h-[430px] w-full">
          {WORK_STAGES.map((st, idx) => {
            const isActive = idx === activeStageIndex;

            return (
              <motion.div
                key={st.step}
                onClick={() => setActiveStageIndex(idx)}
                layout
                transition={{ 
                  layout: { duration: 0.5, ease: [0.25, 1, 0.5, 1] } 
                }}
                className={`relative rounded-2xl border cursor-pointer overflow-hidden flex flex-col justify-between transition-colors duration-300 ${
                  isActive
                    ? 'flex-[4] bg-white border-[#E02020] shadow-[0_8px_30px_rgba(224,32,32,0.12)] p-4 sm:p-5'
                    : 'flex-[1] bg-white/80 border-[#171717]/10 hover:border-[#E02020]/50 hover:bg-white p-2.5'
                }`}
              >
                <AnimatePresence mode="wait">
                  {isActive ? (
                    /* ACTIVE EXPANDED CARD: Title top, Character + Speech Bubble middle, Card Name & Page number bottom */
                    <motion.div
                      key="expanded"
                      initial={{ opacity: 0, filter: 'blur(3px)' }}
                      animate={{ opacity: 1, filter: 'blur(0px)' }}
                      exit={{ opacity: 0, filter: 'blur(3px)' }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      className="flex flex-col justify-between h-full"
                    >
                      {/* 1. TOP: Title Only */}
                      <div className="flex items-center justify-between pb-1 border-b border-[#171717]/5">
                        <motion.h3 
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                          className="text-lg sm:text-2xl font-black text-[#171717] tracking-tight leading-snug"
                        >
                          {st.title}
                        </motion.h3>

                        <div className="w-8 h-8 rounded-xl bg-[#E02020]/10 text-[#E02020] flex items-center justify-center flex-shrink-0">
                          {stageIcons[idx]}
                        </div>
                      </div>

                      {/* 2. MIDDLE: Speech Bubble & Large Character Mascot occupying available space */}
                      <div className="flex flex-col items-center justify-center my-auto py-2">
                        {/* Speech Bubble */}
                        <motion.div 
                          initial={{ opacity: 0, y: -4, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{ duration: 0.3, delay: 0.05 }}
                          className="bg-[#FAFAFC] border border-[#171717]/10 rounded-xl px-4 py-2 mb-2 max-w-sm text-center shadow-2xs"
                        >
                          <div className="flex items-center justify-center gap-1.5 mb-0.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E02020] animate-pulse" />
                            <span className="text-[9px] font-bold uppercase tracking-wider text-[#E02020]">
                              Zevo
                            </span>
                          </div>
                          <p className="text-xs sm:text-[13px] font-medium text-[#171717] leading-snug">
                            {st.dialogue}
                          </p>
                        </motion.div>

                        {/* Large Mascot with Portal Backdrop */}
                        <motion.div 
                          initial={{ opacity: 0, scale: 0.92 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.35, delay: 0.1 }}
                          className="relative w-44 sm:w-56 h-48 sm:h-56 flex items-center justify-center"
                        >
                          <div className="absolute inset-0 m-auto w-40 sm:w-48 h-40 sm:h-48 rounded-full border border-dashed border-[#E02020]/30 animate-spin-slow -z-10" />
                          <div className="absolute inset-0 m-auto w-32 sm:w-36 h-32 sm:h-36 rounded-full bg-gradient-to-tr from-[#E02020]/15 to-transparent -z-10" />
                          <img
                            src={st.characterImg}
                            alt={`Zevo at ${st.title}`}
                            className="max-h-full max-w-full object-contain filter drop-shadow-md select-none animate-float"
                          />
                        </motion.div>
                      </div>

                      {/* 3. BOTTOM: Card Name & Page Number as usual */}
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.25, delay: 0.15 }}
                        className="pt-2 border-t border-[#171717]/10 flex items-center justify-between text-xs text-[#171717]/70 font-semibold"
                      >
                        <span className="text-[#171717] font-bold">{st.shortTitle}</span>
                        <span className="text-[#E02020] font-black">0{idx + 1} / 06</span>
                      </motion.div>

                    </motion.div>
                  ) : (
                    /* COLLAPSED CARD VIEW */
                    <motion.div 
                      key="collapsed"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex flex-col justify-between items-center h-full py-1.5"
                    >
                      {/* Step Number */}
                      <span className="text-xs font-black text-[#171717]/40">
                        {st.step}
                      </span>

                      {/* Vertical Stage Title */}
                      <div className="flex items-center justify-center my-auto">
                        <span className="text-xs font-bold text-[#171717] tracking-wider uppercase [writing-mode:vertical-rl] rotate-180 truncate max-h-[190px]">
                          {st.shortTitle}
                        </span>
                      </div>

                      {/* Step Icon */}
                      <div className="w-7 h-7 rounded-lg bg-gray-100 flex items-center justify-center text-[#171717]/60 group-hover:bg-[#E02020] group-hover:text-white transition-colors">
                        {stageIcons[idx]}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
