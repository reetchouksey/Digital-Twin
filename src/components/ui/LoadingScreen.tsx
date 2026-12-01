import React, { useState, useEffect } from 'react';
import { APP_NAME } from '../../config';

interface LoadingScreenProps {
  onLoaded?: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onLoaded }) => {
  const [progress, setProgress] = useState(15);
  const [stage, setStage] = useState('Initializing spatial telemetry...');
  const [isFading, setIsFading] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setProgress(45);
      setStage('Loading procedural geometry & kinematics...');
    }, 200);

    const timer2 = setTimeout(() => {
      setProgress(85);
      setStage('Connecting 3D twin shader pipeline...');
    }, 450);

    const timer3 = setTimeout(() => {
      setProgress(100);
      setStage('Synchronizing real-time digital twin...');
    }, 700);

    const timer4 = setTimeout(() => {
      setIsFading(true);
    }, 950);

    const timer5 = setTimeout(() => {
      setIsHidden(true);
      onLoaded?.();
    }, 1300);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
      clearTimeout(timer5);
    };
  }, [onLoaded]);

  if (isHidden) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-twin-black transition-opacity duration-500 ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-sm px-6 flex flex-col items-center text-center">
        {/* Animated Hex Logo */}
        <div className="w-14 h-14 rounded-2xl bg-twin-graphite border border-twin-cyan/50 flex items-center justify-center text-twin-cyan shadow-glow-cyan mb-6 animate-pulse">
          <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
            <line x1="12" y1="22.08" x2="12" y2="12" />
          </svg>
        </div>

        <h2 className="text-xl font-heading font-bold text-twin-white tracking-tight mb-2">
          {APP_NAME}
        </h2>

        <p className="text-xs font-mono text-twin-muted mb-6 h-4 transition-all">
          {stage}
        </p>

        {/* Progress Bar Container */}
        <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden p-0.5 border border-white/5">
          <div
            className="h-full bg-gradient-to-r from-twin-cyan to-twin-green rounded-full transition-all duration-300 ease-out shadow-glow-sm"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="w-full flex items-center justify-between text-[10px] font-mono text-twin-muted mt-2">
          <span>SYSTEM CALIBRATION</span>
          <span className="text-twin-cyan font-bold">{progress}%</span>
        </div>
      </div>
    </div>
  );
};

