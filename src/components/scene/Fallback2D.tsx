import React from 'react';

export const Fallback2D: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 flex items-center justify-center overflow-hidden bg-twin-black/80">
      {/* Background isometric grid SVG */}
      <svg
        className="w-full h-full opacity-40"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="grid-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#39FF88" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#0E1418" stopOpacity="0" />
          </linearGradient>
          <pattern id="iso-grid" width="60" height="34.64" patternUnits="userSpaceOnUse">
            <path
              d="M 60 0 L 0 34.64 M 0 0 L 60 34.64 M 30 0 L 30 34.64"
              fill="none"
              stroke="#00E5FF"
              strokeWidth="0.5"
              strokeOpacity="0.15"
            />
          </pattern>
        </defs>

        <rect width="1000" height="1000" fill="url(#iso-grid)" />

        {/* Central Isometric Factory Silhouette */}
        <g transform="translate(500, 500)" className="animate-pulse-slow">
          {/* Base Floor Plane */}
          <polygon
            points="0,-180 320,0 0,180 -320,0"
            fill="#0E1418"
            stroke="#00E5FF"
            strokeWidth="1.5"
            strokeOpacity="0.5"
          />

          {/* Machine 1 (Isometric Box) */}
          <g transform="translate(-140, -40)">
            <polygon points="0,-40 50,-10 0,20 -50,-10" fill="#141E24" stroke="#00E5FF" strokeWidth="1" />
            <polygon points="-50,-10 0,20 0,80 -50,50" fill="#0E1418" stroke="#00E5FF" strokeWidth="1" />
            <polygon points="50,-10 0,20 0,80 50,50" fill="#19252D" stroke="#00E5FF" strokeWidth="1" />
            <circle cx="0" cy="-10" r="4" fill="#39FF88" className="animate-ping" />
          </g>

          {/* Machine 2 (Center Robot Arm) */}
          <g transform="translate(0, 10)">
            <polygon points="0,-60 60,-20 0,20 -60,-20" fill="#141E24" stroke="#39FF88" strokeWidth="1" />
            <polygon points="-60,-20 0,20 0,90 -60,50" fill="#0E1418" stroke="#39FF88" strokeWidth="1" />
            <polygon points="60,-20 0,20 0,90 60,50" fill="#19252D" stroke="#39FF88" strokeWidth="1" />
            <circle cx="0" cy="-20" r="5" fill="#00E5FF" />
          </g>

          {/* Machine 3 */}
          <g transform="translate(140, -40)">
            <polygon points="0,-40 50,-10 0,20 -50,-10" fill="#141E24" stroke="#FFB020" strokeWidth="1" />
            <polygon points="-50,-10 0,20 0,80 -50,50" fill="#0E1418" stroke="#FFB020" strokeWidth="1" />
            <polygon points="50,-10 0,20 0,80 50,50" fill="#19252D" stroke="#FFB020" strokeWidth="1" />
            <circle cx="0" cy="-10" r="4" fill="#FFB020" />
          </g>

          {/* Conveyor Line */}
          <path
            d="M -140,40 L 0,110 L 140,40"
            fill="none"
            stroke="#00E5FF"
            strokeWidth="3"
            strokeDasharray="6 4"
            className="animate-scanline"
          />

          {/* Radar Ring */}
          <circle cx="0" cy="0" r="160" fill="none" stroke="#00E5FF" strokeWidth="1" strokeDasharray="8 6" opacity="0.3" />
        </g>
      </svg>
    </div>
  );
};

