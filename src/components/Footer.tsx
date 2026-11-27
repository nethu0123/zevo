import React from 'react';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-[#171717]/10 py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Tier */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#171717]/10 items-start">
          
          {/* Logo */}
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white border border-[#171717]/15 p-1 shadow-sm flex items-center justify-center">
                <img
                  src="/assets/logo/zevo-logo.png"
                  alt="ZEVO Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-2xl font-black text-[#171717] tracking-tight">
                ZE<span className="text-[#E02020]">V</span>O
              </span>
            </div>
            
            <p className="text-xs text-[#171717]/60 font-medium">
              Technology Partner & Digital Solutions
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#171717]">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-[#171717]/70">
              <li>
                <a href="#gateway" className="hover:text-[#E02020] transition-colors whitespace-nowrap">
                  Home
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-[#E02020] transition-colors whitespace-nowrap">
                  My Story
                </a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-[#E02020] transition-colors whitespace-nowrap">
                  Services
                </a>
              </li>
              <li>
                <a href="#approach" className="hover:text-[#E02020] transition-colors whitespace-nowrap">
                  How I Work
                </a>
              </li>
              <li>
                <a href="#why-zevo" className="hover:text-[#E02020] transition-colors whitespace-nowrap">
                  Why ZEVO
                </a>
              </li>
              <li>
                <a href="#connect" className="hover:text-[#E02020] transition-colors whitespace-nowrap">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#171717]">
              Services
            </p>
            <ul className="space-y-2 text-xs sm:text-sm font-medium text-[#171717]/70">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E02020]" />
                <a href="#solutions" className="hover:text-[#E02020] transition-colors">Digital Development</a>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E02020]" />
                <a href="#solutions" className="hover:text-[#E02020] transition-colors">Business Solutions</a>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E02020]" />
                <a href="#solutions" className="hover:text-[#E02020] transition-colors">AI & Automation</a>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E02020]" />
                <a href="#solutions" className="hover:text-[#E02020] transition-colors">Digital Experience & Growth</a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#171717]/60 font-medium text-center sm:text-left">
            © {new Date().getFullYear()} ZEVO. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#171717]/15 text-xs font-semibold text-[#171717] hover:border-[#E02020] hover:text-[#E02020] transition-colors cursor-pointer"
          >
            <span>Return to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};

