import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SAMPLE_MACHINES } from '../../data/content';

interface TwinMorphProps {
  progress: number; // 0 = solid digital, 1 = wireframe blueprint
  theme?: 'dark' | 'light';
}

export const TwinMorph: React.FC<TwinMorphProps> = ({ progress, theme = 'dark' }) => {
  const scanPlaneRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (scanPlaneRef.current && progress > 0.05 && progress < 0.95) {
      const t = state.clock.getElapsedTime();
      scanPlaneRef.current.position.x = Math.sin(t * 1.5) * 6;
    }
  });

  const wireframeOpacity = Math.max(0, Math.min(1, progress * 0.8));
  if (wireframeOpacity < 0.02) return null;

  const isLight = theme === 'light';
  const wireColor = isLight ? '#0284C7' : '#B6FF3B';

  return (
    <group position={[0, 0, 0]}>
      {SAMPLE_MACHINES.map((m) => (
        <group key={`morph-cage-${m.id}`} position={m.coordinates}>
          <mesh position={[0, 0.7, 0]}>
            <boxGeometry args={[2.2, 1.5, 2.0]} />
            <meshBasicMaterial
              color={wireColor}
              wireframe
              transparent
              opacity={wireframeOpacity}
            />
          </mesh>
        </group>
      ))}

      {/* Sweeping laser plane */}
      {progress > 0.1 && progress < 0.9 && (
        <mesh ref={scanPlaneRef} position={[0, 1.5, 0]}>
          <planeGeometry args={[0.06, 5]} />
          <meshBasicMaterial
            color={wireColor}
            transparent
            opacity={wireframeOpacity * 0.9}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}
    </group>
  );
};