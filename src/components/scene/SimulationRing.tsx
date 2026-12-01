import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const SimulationRing: React.FC = () => {
  const ringRef1 = useRef<THREE.Mesh>(null);
  const ringRef2 = useRef<THREE.Mesh>(null);
  const materialRef1 = useRef<THREE.MeshBasicMaterial>(null);
  const materialRef2 = useRef<THREE.MeshBasicMaterial>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Primary scan ring: cycle period 4 seconds
    const cycle1 = (t * 0.25) % 1;
    const scale1 = 0.5 + cycle1 * 13.5;
    const opacity1 = Math.sin(cycle1 * Math.PI) * 0.45;

    if (ringRef1.current && materialRef1.current) {
      ringRef1.current.scale.set(scale1, scale1, 1);
      materialRef1.current.opacity = opacity1;
    }

    // Secondary offset scan ring
    const cycle2 = (t * 0.25 + 0.5) % 1;
    const scale2 = 0.5 + cycle2 * 13.5;
    const opacity2 = Math.sin(cycle2 * Math.PI) * 0.35;

    if (ringRef2.current && materialRef2.current) {
      ringRef2.current.scale.set(scale2, scale2, 1);
      materialRef2.current.opacity = opacity2;
    }
  });

  return (
    <group position={[0, -0.47, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      {/* Primary sweeping ring */}
      <mesh ref={ringRef1}>
        <ringGeometry args={[0.96, 1.0, 64]} />
        <meshBasicMaterial
          ref={materialRef1}
          color="#00E5FF"
          transparent
          opacity={0.3}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Secondary sweeping ring */}
      <mesh ref={ringRef2}>
        <ringGeometry args={[0.96, 1.0, 64]} />
        <meshBasicMaterial
          ref={materialRef2}
          color="#39FF88"
          transparent
          opacity={0.2}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
};

