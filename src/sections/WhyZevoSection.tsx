import React from 'react';
import { motion } from 'framer-motion';
import { 
  Target, 
  Cpu, 
  ShieldCheck, 
  Zap, 
  MessageSquareCheck, 
  HeartHandshake 
} from 'lucide-react';
import { WHY_ZEVO_POINTS } from '../data/siteData';

export const WhyZevoSection: React.FC = () => {
  const icons = [
    <Target className="w-5 h-5" key="1" />,
    <Cpu className="w-5 h-5" key="2" />,
    <ShieldCheck className="w-5 h-5" key="3" />,
    <Zap className="w-5 h-5" key="4" />,
    <MessageSquareCheck className="w-5 h-5" key="5" />,
    <HeartHandshake className="w-5 h-5" key="6" />,
  ];

  return (
    <section id="why" className="h-screen w-full flex items-center justify-center bg-[#FAFAFC] relative overflow-hidden pt-12 pb-2 border-t border-[#171717]/5">
      {/* Background Architectural Grid Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#171717_0.75px,transparent_0.75px)] [background-size:24px_24px] opacity-[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-center h-full max-h-[750px]">
        
        {/* Header: Clean title without subtitle */}
        <div className="mb-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#171717] tracking-tight">
            Why Partner With ZEVO
          </h2>
        </div>

        {/* Minimalist 3x2 Grid + Large Character Filling Empty Space (8 cols Grid, 4 cols Character) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          
          {/* 8 Columns: 3x2 Matrix of Clean Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {WHY_ZEVO_POINTS.map((pt, idx) => (
              <motion.div
                key={pt.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="group relative bg-white border border-[#171717]/10 rounded-2xl p-4 shadow-2xs hover:border-[#E02020]/60 hover:shadow-[0_4px_20px_rgba(224,32,32,0.06)] transition-all flex flex-col justify-between h-[180px] sm:h-[190px]"
              >
                {/* Top Row: Number & Icon */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black tracking-widest text-[#171717]/40 group-hover:text-[#E02020] transition-colors">
                    0{idx + 1}
                  </span>
                  
                  <div className="w-8 h-8 rounded-xl bg-[#FAFAFC] border border-[#171717]/10 flex items-center justify-center text-[#171717]/70 group-hover:bg-[#E02020] group-hover:text-white group-hover:border-[#E02020] transition-all">
                    {icons[idx]}
                  </div>
                </div>

                {/* Card Title & Description */}
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-[#171717] leading-snug group-hover:text-[#E02020] transition-colors">
                    {pt.title}
                  </h3>
                  <p className="text-xs text-[#171717]/75 leading-relaxed font-normal line-clamp-3">
                    {pt.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* 4 Columns: Large Character Mascot Occupying All Right Space */}
          <div className="lg:col-span-4 flex items-center justify-center h-full">
            <div className="relative w-56 sm:w-64 lg:w-72 h-64 sm:h-72 lg:h-80 flex items-center justify-center">
              {/* Subtle Red Portal Backdrop */}
              <div className="absolute inset-0 m-auto w-52 sm:w-60 lg:w-64 h-52 sm:h-60 lg:h-64 rounded-full border border-dashed border-[#E02020]/30 animate-spin-slow -z-10" />
              <div className="absolute inset-0 m-auto w-40 sm:w-48 lg:w-52 h-40 sm:h-48 lg:h-52 rounded-full bg-gradient-to-tr from-[#E02020]/15 to-transparent -z-10" />
              
              <img
                src="/assets/mascot/zevo-key-trust.png"
                alt="Zevo trustworthy partner"
                className="max-h-full max-w-full object-contain filter drop-shadow-md select-none animate-float"
              />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
