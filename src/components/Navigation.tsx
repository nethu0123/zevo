import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavigationProps {
  activeSection?: string;
}

export const Navigation: React.FC<NavigationProps> = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isClickScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef<number | null>(null);

  const navItems = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'Process', href: '#process', id: 'process' },
    { label: 'Why Zevo', href: '#why', id: 'why' },
    { label: 'My Story', href: '#story', id: 'story' },
    { label: "Let's Connect", href: '#connect', id: 'connect' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // If the user recently clicked a nav item, don't let intermediate scroll events override the pill
      if (isClickScrollingRef.current) return;

      const scrollPos = window.scrollY + window.innerHeight / 3;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string, id: string) => {
    setMobileMenuOpen(false);
    
    // Instantly glide the pill to the clicked target
    setActiveSection(id);
    isClickScrollingRef.current = true;

    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }
    // Re-enable scroll spy once the smooth scroll has finished
    scrollTimeoutRef.current = setTimeout(() => {
      isClickScrollingRef.current = false;
    }, 800);

    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#171717]/10 py-2.5 transition-all duration-300 shadow-[0_2px_15px_rgba(0,0,0,0.03)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          
          {/* Logo with supplied Wordmark image directly inside navbar */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home', 'home');
            }}
            className="flex items-center gap-3 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-white border border-[#171717]/10 p-1 flex items-center justify-center transition-transform group-hover:scale-105 shadow-xs">
              <img
                src="/assets/logo/zevo-logo.png"
                alt="ZEVO Logo"
                className="w-full h-full object-contain"
              />
            </div>
            
            {/* Wordmark image + Technology Partner label */}
            <div className="flex flex-col justify-center">
              <img
                src="/assets/wordmark/zevo-wordmark.png"
                alt="ZEVO"
                className="h-5 sm:h-6 w-auto object-contain object-left select-none"
              />
              <span className="text-[9px] sm:text-[10px] font-semibold tracking-wider text-[#171717]/70 uppercase mt-0.5 leading-none">
                Technology Partner
              </span>
            </div>
          </a>

          {/* Desktop Nav with Smooth Liquid Sliding Pill */}
          <nav className="hidden md:flex items-center gap-1 bg-[#F2F4F7] p-1.5 rounded-full border border-[#171717]/10 relative">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href, item.id);
                  }}
                  className={`relative px-4 py-1.5 text-xs lg:text-sm font-semibold rounded-full transition-colors duration-200 z-10 ${
                    isActive
                      ? 'text-white'
                      : 'text-[#171717]/75 hover:text-[#171717]'
                  }`}
                >
                  {/* Liquid animated pill background */}
                  {isActive && (
                    <motion.div
                      layoutId="liquidActiveNavbarPill"
                      className="absolute inset-0 bg-[#E02020] rounded-full shadow-[0_4px_14px_rgba(224,32,32,0.4)] -z-10"
                      transition={{
                        type: 'spring',
                        stiffness: 500,
                        damping: 35,
                        mass: 0.5
                      }}
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Action Button */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => handleNavClick('#connect', 'connect')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#171717] hover:bg-[#E02020] text-white text-xs font-semibold tracking-wide transition-all transform hover:-translate-y-0.5 shadow-sm cursor-pointer"
            >
              <span>Let's Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#171717] rounded-lg hover:bg-gray-100"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#E02020]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 p-4 bg-white border border-[#171717]/10 rounded-2xl shadow-xl space-y-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href, item.id);
                  }}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive ? 'bg-[#E02020] text-white' : 'text-[#171717] hover:bg-gray-100'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        )}

      </div>
    </header>
  );
};
