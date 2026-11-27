import React from 'react';

export const CuriousBeginningSection: React.FC = () => {
  return (
    <section id="story" className="h-screen w-full flex items-center justify-center bg-white relative overflow-hidden pt-12 pb-2 border-t border-[#171717]/5">
      {/* Background Architectural Canvas lines */}
      <div className="absolute inset-0 bg-[radial-gradient(#171717_0.75px,transparent_0.75px)] [background-size:24px_24px] opacity-[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col justify-center h-full max-h-[750px]">
        
        {/* Header */}
        <div className="mb-3">
          <h2 className="text-xl sm:text-2xl font-black text-[#171717] tracking-tight">
            My Story
          </h2>
        </div>

        {/* Feature Story Card with Zevo highlighted in bold red & new character pose */}
        <div className="bg-[#FAFAFC] border border-[#171717]/10 rounded-2xl p-6 sm:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.03)] relative overflow-hidden">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            
            {/* Left 6 Columns: Exact Text with Zevo / ZEVO in Red */}
            <div className="lg:col-span-6 space-y-4">
              
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#171717] tracking-tight leading-snug">
                I'm <span className="text-[#E02020]">Zevo</span>. A curious mind with a million questions and a world of ideas.
              </h3>

              <div className="space-y-3 text-sm sm:text-[15px] text-[#171717]/85 leading-relaxed font-normal">
                <p>
                  I've never been one to follow the usual path. I love exploring the unknown, questioning the ordinary and imagining what others might overlook.
                </p>
                <p>
                  Then I discovered technology - a world where imagination could become reality.
                </p>
                <p>
                  But I didn't want to just explore possibilities. I wanted to create them.
                </p>
                <p className="font-semibold text-[#171717]">
                  That's how <span className="text-[#E02020] font-bold">ZEVO</span> began - turning bold ideas into meaningful digital experiences.
                </p>
                <p className="text-[#E02020] font-bold">
                  And this is only the beginning. There's so much more to discover.
                </p>
              </div>

            </div>

            {/* Right 6 Columns: Large Distinct Mascot Character */}
            <div className="lg:col-span-6 flex items-center justify-center relative">
              <div className="relative w-full max-w-[420px] h-[340px] sm:h-[400px] lg:h-[440px] flex items-center justify-center">
                {/* Decorative Tech Rings */}
                <div className="absolute inset-0 m-auto w-72 sm:w-80 lg:w-96 h-72 sm:h-80 lg:h-96 rounded-full border border-dashed border-[#E02020]/25 animate-spin-slow -z-10" />
                <div className="absolute inset-0 m-auto w-56 sm:w-64 lg:w-76 h-56 sm:h-64 lg:h-76 rounded-full bg-gradient-to-tr from-[#E02020]/15 via-[#E02020]/5 to-transparent blur-xl -z-10" />
                
                <img
                  src="/assets/mascot/zevo-curious-lying.png"
                  alt="Zevo Curious Explorer"
                  className="w-full h-full object-contain filter drop-shadow-xl select-none animate-float scale-105"
                />
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
