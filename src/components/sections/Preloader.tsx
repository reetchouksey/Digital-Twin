import React, { useState, useEffect } from 'react';

interface PreloaderProps {
  onComplete?: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [count, setCount] = useState(0);
  const [isSlidingUp, setIsSlidingUp] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Fast high-precision counter animation
    const startTime = Date.now();
    const duration = 1200; // 1.2s

    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(1, elapsed / duration);
      // Ease out expo
      const current = Math.floor(progress * 100);
      setCount(current);

      if (progress >= 1) {
        clearInterval(timer);
        setTimeout(() => {
          setIsSlidingUp(true);
          setTimeout(() => {
            setIsDone(true);
            onComplete?.();
          }, 800);
        }, 200);
      }
    }, 16);

    return () => clearInterval(timer);
  }, [onComplete]);

  if (isDone) return null;

  return (
    <div
      className={`
        fixed inset-0 h-[100dvh] z-[100] bg-[#0A0B0D] text-[#F2F2EE] flex flex-col justify-between p-4 sm:p-8 md:p-12 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] overflow-hidden
        transition-transform duration-700 ease-[cubic-bezier(0.85,0,0.15,1)]
        ${isSlidingUp ? '-translate-y-full' : 'translate-y-0'}
      `} /* responsive fix */
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between text-xs font-mono text-white/50 uppercase tracking-widest">
        <span>Digital Twin</span>
        <span>[ 000 ] Operations Overview</span>
      </div>

      {/* Center Giant Counter */}
      <div className="flex flex-col items-center justify-center my-auto">
        <div className="text-[clamp(4.5rem,20vw,14rem)] font-display font-extrabold tracking-tightest leading-none text-[#F2F2EE]"> {/* responsive fix */}
          {count < 10 ? `0${count}` : count}
        </div>
        <div className="mt-4 flex items-center gap-2 text-xs sm:text-sm font-mono tracking-wider text-white/60 uppercase">
          <span className="w-2 h-2 rounded-full bg-[#B6FF3B] animate-ping" />
          <span>Preparing your 3D view</span>
        </div>
      </div>

      {/* Bottom Progress Line */}
      <div className="w-full">
        <div className="w-full h-[1px] bg-white/10 relative overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full bg-[#B6FF3B] transition-all duration-75 ease-out"
            style={{ width: `${count}%` }}
          />
        </div>
        <div className="flex justify-between items-center text-[11px] font-mono text-white/40 mt-3 uppercase tracking-wider">
          <span>Live 3D Operations View</span>
          <span>{count}%</span>
        </div>
      </div>
    </div>
  );
};

