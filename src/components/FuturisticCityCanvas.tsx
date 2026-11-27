import React from 'react';

interface FuturisticCityCanvasProps {
  className?: string;
}

export const FuturisticCityCanvas: React.FC<FuturisticCityCanvasProps> = ({
  className = ''
}) => {
  return (
    <div className={`absolute inset-0 w-full h-full overflow-hidden select-none pointer-events-none ${className}`}>
      {/* Sunlight Atmosphere */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#FFFFFF] via-[#FAFAFC] to-[#F2F4F7]" />

      <svg
        className="w-full h-full"
        viewBox="0 0 1440 850"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="lightGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#171717" strokeWidth="0.5" strokeOpacity="0.04" />
          </pattern>

          <linearGradient id="glowRed" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E02020" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ff4d4d" stopOpacity="0.1" />
          </linearGradient>

          <linearGradient id="cloudWhite" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#E8EAED" />
          </linearGradient>
        </defs>

        <rect width="1440" height="850" fill="url(#lightGrid)" />

        {/* Dynamic Holographic Red Gateway Rings (Surreal City Gate) */}
        <g transform="translate(1100, 380)">
          <circle cx="0" cy="0" r="190" stroke="#E02020" strokeWidth="2" strokeDasharray="10 10" opacity="0.35" className="animate-portal" />
          <circle cx="0" cy="0" r="150" stroke="#E02020" strokeWidth="1" strokeOpacity="0.5" />
          <circle cx="0" cy="0" r="110" fill="url(#glowRed)" opacity="0.15" />
          <circle cx="0" cy="0" r="4" fill="#E02020" />
        </g>

        {/* Futuristic White Monolith Towers (Left Sky) */}
        <g opacity="0.85">
          {/* Main Spire */}
          <polygon points="120,680 170,340 210,340 260,680" fill="url(#cloudWhite)" stroke="#171717" strokeWidth="0.8" strokeOpacity="0.08" />
          <line x1="190" y1="280" x2="190" y2="680" stroke="#E02020" strokeWidth="2" strokeOpacity="0.85" />
          <polygon points="170,340 190,280 210,340" fill="#E02020" />

          {/* Secondary Prism */}
          <polygon points="260,680 300,420 330,420 370,680" fill="#FFFFFF" stroke="#171717" strokeWidth="0.8" strokeOpacity="0.08" />
          <line x1="315" y1="390" x2="315" y2="680" stroke="#171717" strokeWidth="1" strokeOpacity="0.1" />
        </g>

        {/* Floating Sky Bridge with Red Lightrail */}
        <path
          d="M100 600 C450 560 850 510 1350 480"
          stroke="#E02020"
          strokeWidth="2.5"
          fill="none"
          strokeDasharray="6 6"
          opacity="0.8"
        />
        
        {/* Sky Bridge Pylons */}
        <circle cx="450" cy="565" r="4" fill="#171717" />
        <circle cx="850" cy="515" r="4" fill="#E02020" />

        {/* Floating Geometric Pods */}
        <g transform="translate(620, 240)" className="animate-float">
          <polygon points="0,20 35,0 70,20 35,40" fill="#FFFFFF" stroke="#171717" strokeWidth="0.8" strokeOpacity="0.15" />
          <polygon points="0,20 35,40 35,65 0,45" fill="#E3E6EA" />
          <polygon points="35,40 70,20 70,45 35,65" fill="#E02020" opacity="0.9" />
        </g>

        <g transform="translate(980, 180)" className="animate-float" style={{ animationDelay: '1.5s' }}>
          <polygon points="0,15 25,0 50,15 25,30" fill="#FFFFFF" stroke="#171717" strokeWidth="0.8" strokeOpacity="0.15" />
          <polygon points="25,30 50,15 50,35 25,50" fill="#E02020" opacity="0.8" />
        </g>

        {/* City Light Telemetry Beam */}
        <line x1="0" y1="720" x2="1440" y2="720" stroke="#E02020" strokeWidth="1.5" strokeOpacity="0.3" />
      </svg>
    </div>
  );
};
