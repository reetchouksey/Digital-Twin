import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ParticlesProps {
  count?: number;
  theme?: 'dark' | 'light';
}

export const Particles: React.FC<ParticlesProps> = ({ count = 160, theme = 'dark' }) => {
  const pointsRef = useRef<THREE.Points>(null);

  const [positions, speeds, basePositions] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const base = new Float32Array(count * 3);
    const spd = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 26;
      const y = Math.random() * 8 + 0.2;
      const z = (Math.random() - 0.5) * 26;

      pos[i * 3 + 0] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      base[i * 3 + 0] = x;
      base[i * 3 + 1] = y;
      base[i * 3 + 2] = z;

      spd[i] = 0.2 + Math.random() * 0.45;
    }

    return [pos, spd, base];
  }, [count]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    const posAttr = pointsRef.current.geometry.attributes.position;
    const array = posAttr.array as Float32Array;

    const dt = Math.min(delta, 0.1);

    // Mouse force field coordinates in 3D ground space
    const targetX = state.mouse.x * 12;
    const targetZ = -state.mouse.y * 12;

    for (let i = 0; i < count; i++) {
      // Drift upwards
      array[i * 3 + 1] += speeds[i] * dt;
      // Slight sinusoidal wobble
      array[i * 3 + 0] += Math.sin(array[i * 3 + 1] * 1.5) * 0.006;

      // Mouse interactive force-field (Lusion signature physics)
      const dx = array[i * 3 + 0] - targetX;
      const dz = array[i * 3 + 2] - targetZ;
      const distSq = dx * dx + dz * dz;

      // If particle is within mouse proximity radius, push it away
      if (distSq < 16 && distSq > 0.01) {
        const force = (4 - Math.sqrt(distSq)) * 0.08;
        array[i * 3 + 0] += (dx / Math.sqrt(distSq)) * force;
        array[i * 3 + 2] += (dz / Math.sqrt(distSq)) * force;
      }

      // Reset when floating too high
      if (array[i * 3 + 1] > 9) {
        array[i * 3 + 1] = 0.2;
      }
    }
    posAttr.needsUpdate = true;
  });

  const isLight = theme === 'light';

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={isLight ? 0.14 : 0.12}
        color={isLight ? '#0284C7' : '#00E5FF'}
        transparent
        opacity={isLight ? 0.6 : 0.75}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
};
