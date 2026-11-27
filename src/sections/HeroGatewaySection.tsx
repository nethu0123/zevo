import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SpeechBubble } from '../components/SpeechBubble';
import { FuturisticCityCanvas } from '../components/FuturisticCityCanvas';

export const HeroGatewaySection: React.FC = () => {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden pt-12">
      {/* Background Futuristic City Canvas */}
      <FuturisticCityCanvas />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Cleanly aligned Main Headline & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            
            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#171717] tracking-tight leading-[1.12]"
            >
              Technology built with curiosity,{' '}
              <span className="text-[#E02020]">engineered</span> for real business growth.
            </motion.h1>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <a
                href="#services"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#E02020] hover:bg-[#c41818] text-white font-semibold text-xs sm:text-sm tracking-wide transition-all transform hover:-translate-y-0.5 shadow-[0_4px_16px_rgba(224,32,32,0.25)]"
              >
                <span>Explore Solutions</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#connect"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-gray-50 text-[#171717] border border-[#171717]/15 font-semibold text-xs sm:text-sm transition-all"
              >
                <span>Let's Discuss Your Idea</span>
              </a>
            </motion.div>

          </div>

          {/* Right Column: Hero Mascot with Friendly Tech Peace Sign Pose */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            
            {/* Rectangular 2-line Speech Bubble directly above character */}
            <div className="mb-2 z-20 w-full max-w-sm flex justify-center">
              <SpeechBubble
                text="Hi there! I'm Zevo. Come explore my world and let's build something extraordinary together!"
              />
            </div>

            {/* Character Mascot — New Tech Peace Sign Pose */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="relative w-40 sm:w-48 lg:w-56 flex items-center justify-center"
            >
              {/* Subtle Red Portal Backdrop */}
              <div className="absolute inset-0 m-auto w-36 h-36 sm:w-44 sm:h-44 rounded-full border border-dashed border-[#E02020]/30 animate-spin-slow -z-10" />
              <div className="absolute inset-0 m-auto w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-tr from-[#E02020]/10 via-transparent to-white -z-10" />
              
              <img
                src="/assets/mascot/zevo-peace-hero.png"
                alt="Zevo welcoming you with peace sign"
                className="w-full h-auto object-contain select-none animate-float filter drop-shadow-[0_8px_16px_rgba(23,23,23,0.06)]"
              />
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
};
