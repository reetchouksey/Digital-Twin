import React, { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { SceneErrorBoundary } from './ErrorBoundary';
import { Fallback2D } from './Fallback2D';
import { TwinHero } from './TwinHero';
import { TwinMorph } from './TwinMorph';
import { CameraRig } from './CameraRig';
import { DataTags } from './DataTags';
import { Particles } from './Particles';
import { MachineData } from '../../data/content';

interface SceneRootProps {
  scrollProgress: number;
  activeMachineId?: string | null;
  onSelectMachine?: (machine: MachineData | null) => void;
  conveyorSpeed?: number;
  wireframeProgress?: number;
  isWeak?: boolean;
  isTouchDevice?: boolean;
  reducedMotion?: boolean;
  theme?: 'dark' | 'light';
  simulatedAlertId?: string | null;
}

export const SceneRoot: React.FC<SceneRootProps> = ({
  scrollProgress,
  activeMachineId,
  onSelectMachine,
  conveyorSpeed = 1.0,
  wireframeProgress = 0,
  isWeak = false,
  isTouchDevice = false,
  reducedMotion = false,
  theme = 'dark',
  simulatedAlertId = null,
}) => {
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [hasWebGl, setHasWebGl] = useState<boolean | null>(null);

  const isLight = theme === 'light';

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      setHasWebGl(Boolean(gl));
    } catch {
      setHasWebGl(false);
    }

    const handleVisibility = () => {
      setIsTabVisible(!document.hidden);
    };

    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  if (hasWebGl === false) {
    return <Fallback2D />;
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <SceneErrorBoundary fallback={<Fallback2D />}>
        <Canvas
          camera={{ position: [11.0, 7.5, 13.5], fov: 42, near: 0.1, far: 100 }}
          dpr={isWeak ? 1 : [1, 1.5]}
          frameloop={isTabVisible ? 'always' : 'never'}
          gl={{
            powerPreference: 'high-performance',
            antialias: !isWeak,
            alpha: true,
          }}
          className="pointer-events-auto"
        >
          {/* Studio Lighting Rig - Optimized for High-End 3D PBR Reflections */}
          <ambientLight intensity={isLight ? 1.3 : 0.9} />
          <directionalLight
            position={[14, 20, 16]}
            intensity={isLight ? 2.2 : 2.0}
            color="#FFFFFF"
          />
          {/* Accent Rim Lights */}
          <pointLight
            position={[-9, 7, -7]}
            color={isLight ? '#0284C7' : '#B6FF3B'}
            intensity={isLight ? 1.8 : 2.2}
            distance={32}
          />
          <pointLight
            position={[9, 6, 9]}
            color={isLight ? '#64748B' : '#38BDF8'}
            intensity={isLight ? 1.2 : 1.4}
            distance={30}
          />

          {/* Camera Animation Rig */}
          <CameraRig
            scrollProgress={scrollProgress}
            isTouchDevice={isTouchDevice}
            reducedMotion={reducedMotion}
          />

          <Suspense fallback={null}>
            {/* The Floating Isometric Twin Hero Factory with Human Spatial Engineers */}
            <TwinHero
              conveyorSpeed={conveyorSpeed}
              activeMachineId={activeMachineId}
              onSelectMachine={onSelectMachine}
              wireframeProgress={wireframeProgress}
              reducedMotion={reducedMotion}
              theme={theme}
              showEngineers={!isWeak}
              showFloatingTags={!isWeak && scrollProgress < 0.08}
              simulatedAlertId={simulatedAlertId}
            />

            {/* Wireframe Morph Blueprint Transition */}
            <TwinMorph progress={wireframeProgress} theme={theme} />

            {/* Small Floating Mono Labels Above Machines (Visible in Hero, hidden on scroll to prevent text collision) */}
            <DataTags
              activeMachineId={activeMachineId}
              onSelectMachine={onSelectMachine}
              visible={!isWeak && scrollProgress < 0.08}
              theme={theme}
              simulatedAlertId={simulatedAlertId}
            />

            {/* Very Light Ambient Dust Particles */}
            {!isWeak && !reducedMotion && <Particles count={90} theme={theme} />}
          </Suspense>
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
};