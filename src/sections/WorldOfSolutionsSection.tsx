import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code2, 
  Briefcase, 
  Bot, 
  TrendingUp, 
  CheckCircle2, 
  ArrowUpRight 
} from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/siteData';

export const WorldOfSolutionsSection: React.FC = () => {
  const [selectedCatId, setSelectedCatId] = useState<string>(SERVICE_CATEGORIES[0].id);
  const [activeSubtopicId, setActiveSubtopicId] = useState<string>(SERVICE_CATEGORIES[0].subtopics[0].id);

  const currentCategory = SERVICE_CATEGORIES.find((c) => c.id === selectedCatId) || SERVICE_CATEGORIES[0];
  const currentSubtopic = currentCategory.subtopics.find((s) => s.id === activeSubtopicId) || currentCategory.subtopics[0];

  const categoryIcons = [
    <Code2 className="w-5 h-5 sm:w-6 sm:h-6" key="dev" />,
    <Briefcase className="w-5 h-5 sm:w-6 sm:h-6" key="biz" />,
    <Bot className="w-5 h-5 sm:w-6 sm:h-6" key="ai" />,
    <TrendingUp className="w-5 h-5 sm:w-6 sm:h-6" key="growth" />,
  ];

  const handleActionClick = () => {
    const connectEl = document.querySelector('#connect');
    if (connectEl) {
      connectEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="h-screen w-full flex items-center justify-center bg-[#FAFAFC] relative overflow-hidden pt-12 pb-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-center h-full max-h-[750px]">
        
        {/* Section Title */}
        <div className="mb-2.5">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#171717] tracking-tight">
            ZEVO's World of Solutions
          </h2>
        </div>

        {/* 4 Category Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-2">
          {SERVICE_CATEGORIES.map((cat, index) => {
            const isSelected = cat.id === selectedCatId;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCatId(cat.id);
                  setActiveSubtopicId(cat.subtopics[0].id);
                }}
                className={`text-left p-2.5 sm:p-3 rounded-xl transition-all cursor-pointer border flex items-center justify-between ${
                  isSelected
                    ? 'bg-white border-[#E02020] shadow-[0_2px_10px_rgba(224,32,32,0.12)] -translate-y-0.5'
                    : 'bg-white/80 border-[#171717]/10 hover:border-[#171717]/30 hover:bg-white'
                }`}
              >
                <div className="flex flex-col pr-2 min-w-0">
                  <span className={`text-[8px] sm:text-[9px] font-bold tracking-wider uppercase ${
                    isSelected ? 'text-[#E02020]' : 'text-[#171717]/40'
                  }`}>
                    {cat.categoryNumber}
                  </span>
                  <h3 className="text-xs sm:text-[13px] font-bold text-[#171717] leading-tight truncate mt-0.5">
                    {cat.title}
                  </h3>
                  <p className="text-[9px] sm:text-[10px] text-[#E02020] font-medium truncate mt-0.5">
                    {cat.buildingName}
                  </p>
                </div>

                {/* Right Icon */}
                <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
                  isSelected 
                    ? 'bg-[#E02020] text-white shadow-sm scale-105' 
                    : 'bg-gray-100 text-[#171717]/70'
                }`}>
                  {categoryIcons[index]}
                </div>
              </button>
            );
          })}
        </div>

        {/* District Detail Showcase Container: Text in Left (8 cols), Large Character in Right (4 cols) for all 4 categories */}
        <div className="bg-white border border-[#171717]/10 rounded-2xl p-4 sm:p-5 shadow-[0_4px_16px_rgba(0,0,0,0.02)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
            
            {/* LEFT 8 COLS: Category Info & Subtopics */}
            <div className="lg:col-span-8 flex flex-col justify-start space-y-3">
              <div>
                <h3 className="text-base sm:text-xl font-bold text-[#171717] leading-snug">
                  {currentCategory.title}
                </h3>
              </div>

              {/* Subtopic Selector Pills */}
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {currentCategory.subtopics.map((sub) => {
                  const isActive = sub.id === currentSubtopic.id;
                  return (
                    <button
                      key={sub.id}
                      onClick={() => setActiveSubtopicId(sub.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#E02020] text-white shadow-[0_2px_8px_rgba(224,32,32,0.3)] scale-[1.02]'
                          : 'bg-[#F2F4F7] text-[#171717] hover:bg-gray-200 border border-[#171717]/10'
                      }`}
                    >
                      {sub.title}
                    </button>
                  );
                })}
              </div>

              {/* Subtopic Content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSubtopic.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15 }}
                  className="bg-[#FAFAFC] border border-[#171717]/10 rounded-xl p-3.5 space-y-2"
                >
                  <p className="text-xs sm:text-[13px] text-[#171717]/85 leading-relaxed font-normal">
                    {currentSubtopic.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-2 border-t border-[#171717]/10">
                    {currentSubtopic.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-xs text-[#171717] font-medium truncate">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#E02020] flex-shrink-0" />
                        <span className="truncate">{item}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Bottom CTA Button */}
              <div className="pt-1">
                <button
                  onClick={handleActionClick}
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#E02020] hover:bg-[#c41818] text-white text-xs font-bold transition-all transform hover:-translate-y-0.5 shadow-[0_2px_10px_rgba(224,32,32,0.25)] cursor-pointer"
                >
                  <span>Build your solution in {currentCategory.title}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* RIGHT 4 COLS: Large Character Mascot (No speech bubble, fully occupies space) */}
            <div className="lg:col-span-4 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentCategory.id}
                  initial={{ opacity: 0, scale: 0.9, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="relative w-44 sm:w-52 lg:w-56 h-48 sm:h-56 lg:h-60 flex items-center justify-center"
                >
                  {/* Subtle Red Portal Backdrop */}
                  <div className="absolute inset-0 m-auto w-40 sm:w-48 lg:w-52 h-40 sm:h-48 lg:h-52 rounded-full border border-dashed border-[#E02020]/30 animate-spin-slow -z-10" />
                  <div className="absolute inset-0 m-auto w-32 sm:w-36 h-32 sm:h-36 rounded-full bg-gradient-to-tr from-[#E02020]/15 to-transparent -z-10" />

                  <img
                    src={currentCategory.characterImg}
                    alt={`Zevo for ${currentCategory.title}`}
                    className="max-h-full max-w-full object-contain filter drop-shadow-md select-none animate-float"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
