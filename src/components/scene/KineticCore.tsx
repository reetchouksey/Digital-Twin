import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface KineticCoreProps {
  scrollProgress: number;
  reducedMotion?: boolean;
  theme?: 'dark' | 'light';
}

export const KineticCore: React.FC<KineticCoreProps> = ({
  scrollProgress,
  reducedMotion = false,
  theme = 'dark',
}) => {
  const outerGroupRef = useRef<THREE.Group>(null);
  const innerKnotRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  const isLight = theme === 'light';

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();

    // Mouse coordinates in normalized device space [-1, 1]
    const mouseX = state.mouse.x;
    const mouseY = state.mouse.y;

    if (outerGroupRef.current) {
      // Gentle floating oscillation + mouse tilt inertia
      outerGroupRef.current.position.y = 5.5 + Math.sin(t * 1.2) * 0.4;
      outerGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        outerGroupRef.current.rotation.x,
        mouseY * 0.35,
        0.05
      );
      outerGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        outerGroupRef.current.rotation.y,
        t * 0.25 + mouseX * 0.5,
        0.05
      );

      // Scale down and fade as user scrolls away from hero (progress > 0.15)
      const scale = Math.max(0.001, 1 - scrollProgress * 5);
      outerGroupRef.current.scale.set(scale, scale, scale);
    }

    if (innerKnotRef.current) {
      innerKnotRef.current.rotation.z = -t * 0.35;
      innerKnotRef.current.rotation.x = t * 0.2;
    }

    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.5;
    }
  });

  if (scrollProgress > 0.22) return null;

  const coreColor = isLight ? '#0284C7' : '#00E5FF';
  const accentColor = isLight ? '#059669' : '#39FF88';

  return (
    <group ref={outerGroupRef} position={[0, 5.5, 0]}>
      {/* Outer Wireframe Sacred Geometry (Icosahedron Cage) */}
      <mesh>
        <icosahedronGeometry args={[2.2, 1]} />
        <meshBasicMaterial
          color={coreColor}
          wireframe
          transparent
          opacity={isLight ? 0.4 : 0.6}
        />
      </mesh>

      {/* Internal Kinetic Floating Torus Knot */}
      <mesh ref={innerKnotRef}>
        <torusKnotGeometry args={[1.1, 0.22, 96, 16]} />
        <meshStandardMaterial
          color={isLight ? '#334155' : '#141E24'}
          roughness={0.2}
          metalness={0.9}
          emissive={coreColor}
          emissiveIntensity={isLight ? 0.6 : 0.9}
        />
      </mesh>

      {/* Floating Holographic Compass Ring */}
      <mesh ref={ringRef} rotation={[Math.PI / 3, 0, 0]}>
        <ringGeometry args={[2.5, 2.56, 48]} />
        <meshBasicMaterial
          color={accentColor}
          transparent
          opacity={0.5}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
};

