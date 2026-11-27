import React from 'react';
import { ArrowUpRight, Orbit } from 'lucide-react';
import { CinematicText } from '../components/CinematicText';
import { SpeechBubble } from '../components/SpeechBubble';

export const JourneyContinuesSection: React.FC = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden border-t border-[#171717]/5">
      {/* Background Architectural Light Lines */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <CinematicText
            chapterTag="Chapter 04 — Looking Ahead"
            headline="The Horizon Keeps Expanding"
            subtext="Technology never stands still, and neither do we. Our mission is to continuously learn, push boundaries, and engineer platforms that thrive far into tomorrow."
            className="flex flex-col items-center text-center"
          />
        </div>

        {/* Cinematic Vision Card */}
        <div className="relative bg-[#FAFAFA] border-2 border-[#171717] rounded-3xl p-8 sm:p-14 overflow-hidden shadow-[8px_8px_0px_0px_#171717]">
          
          {/* Subtle Red Portal Backdrop */}
          <div className="absolute right-[-80px] top-[-80px] w-96 h-96 rounded-full border-[12px] border-[#E02020]/15 pointer-events-none" />
          <div className="absolute right-[-40px] top-[-40px] w-80 h-80 rounded-full bg-[#E02020]/5 pointer-events-none blur-xl" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E02020] text-xs font-bold uppercase tracking-wider text-[#E02020]">
                <Orbit className="w-3.5 h-3.5" />
                <span>Next-Gen Ambition</span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-extrabold text-[#171717] leading-tight">
                Building durable partnerships, not one-off transactions.
              </h3>

              <p className="text-base sm:text-lg text-[#171717]/80 font-normal leading-relaxed">
                When you partner with ZEVO, you aren't hiring an anonymous outsourcing shop. 
                You are adding a dedicated team of passionate problem-solvers who care about your system's stability, 
                your product's user delight, and your commercial outcomes as much as you do.
              </p>

              {/* Vision Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-white border border-[#171717]/10">
                  <p className="font-bold text-[#171717] text-sm mb-1">Continuous Innovation</p>
                  <p className="text-xs text-[#171717]/70 font-normal">
                    Constant R&D into reactive frameworks, autonomic pipelines, and zero-latency cloud paradigms.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-[#171717]/10">
                  <p className="font-bold text-[#171717] text-sm mb-1">Transparent Velocity</p>
                  <p className="text-xs text-[#171717]/70 font-normal">
                    Open roadmaps, crystal-clear code repositories, and weekly tangible deployments you can touch.
                  </p>
                </div>
              </div>

              {/* CTA link to contact */}
              <div className="pt-4">
                <a
                  href="#connect"
                  className="inline-flex items-center gap-2.5 px-8 py-3.5 rounded-full bg-[#E02020] text-white font-semibold text-sm hover:bg-[#c41818] transition-all transform hover:-translate-y-0.5 shadow-[0_6px_20px_rgba(224,32,32,0.28)]"
                >
                  <span>Begin The Next Chapter With Us</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Mascot Showcase: Zevo Excited / Open Arms Pose */}
            <div className="lg:col-span-5 flex flex-col items-center text-center">
              <SpeechBubble
                text="The city is ready, the circuits are humming, and the best ideas are the ones we haven't built yet. Come build with us!"
                className="mb-6 max-w-sm"
              />

              <div className="relative w-64 sm:w-72">
                <div className="absolute inset-0 bg-[#E02020]/15 rounded-full blur-2xl transform scale-90 -z-10" />
                <img
                  src="/assets/mascot/zevo-excited.png"
                  alt="Zevo welcoming future partners with excited open arms"
                  className="w-full h-auto object-contain filter drop-shadow-[0_12px_24px_rgba(23,23,23,0.12)] animate-float"
                />
              </div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#171717]/60 mt-4">
                Your Idea • Our Architecture • Shared Future
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
