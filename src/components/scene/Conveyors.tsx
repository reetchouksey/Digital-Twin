import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ConveyorsProps {
  speed?: number; // 0.5 to 2.5
  wireframe?: boolean;
}

export const Conveyors: React.FC<ConveyorsProps> = ({
  speed = 1.0,
  wireframe = false,
}) => {
  const crateMeshRef1 = useRef<THREE.InstancedMesh>(null);
  const crateMeshRef2 = useRef<THREE.InstancedMesh>(null);

  const COUNT = 10;
  const tempObject = useMemo(() => new THREE.Object3D(), []);

  // Track crate progress offsets
  const cratesProgress1 = useRef<number[]>(
    Array.from({ length: COUNT }, (_, i) => i / COUNT)
  );
  const cratesProgress2 = useRef<number[]>(
    Array.from({ length: COUNT }, (_, i) => (i / COUNT + 0.5) % 1)
  );

  useFrame((_, delta) => {
    const rate = 0.12 * speed * Math.min(delta, 0.1);

    // Line 1: moves from x = -6 to x = 6 at z = 0
    if (crateMeshRef1.current) {
      for (let i = 0; i < COUNT; i++) {
        cratesProgress1.current[i] = (cratesProgress1.current[i] + rate) % 1;
        const progress = cratesProgress1.current[i];
        const x = -6 + progress * 12;
        const y = 0.55;
        const z = 0;

        tempObject.position.set(x, y, z);
        tempObject.rotation.set(0, 0, 0);
        tempObject.scale.set(0.45, 0.35, 0.45);
        tempObject.updateMatrix();
        crateMeshRef1.current.setMatrixAt(i, tempObject.matrix);
      }
      crateMeshRef1.current.instanceMatrix.needsUpdate = true;
    }

    // Line 2: moves from z = -5 to z = 5 at x = -2
    if (crateMeshRef2.current) {
      for (let i = 0; i < COUNT; i++) {
        cratesProgress2.current[i] = (cratesProgress2.current[i] + rate * 0.9) % 1;
        const progress = cratesProgress2.current[i];
        const x = -2;
        const y = 0.55;
        const z = -5 + progress * 10;

        tempObject.position.set(x, y, z);
        tempObject.rotation.set(0, 0, 0);
        tempObject.scale.set(0.4, 0.3, 0.4);
        tempObject.updateMatrix();
        crateMeshRef2.current.setMatrixAt(i, tempObject.matrix);
      }
      crateMeshRef2.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Belt 1 Frame */}
      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[12.2, 0.25, 0.9]} />
        <meshStandardMaterial
          color="#0E1418"
          roughness={0.7}
          metalness={0.5}
          wireframe={wireframe}
        />
      </mesh>
      {/* Belt 1 Running Strip */}
      <mesh position={[0, 0.38, 0]}>
        <boxGeometry args={[12, 0.05, 0.7]} />
        <meshStandardMaterial
          color="#16222A"
          roughness={0.3}
          metalness={0.8}
          wireframe={wireframe}
        />
      </mesh>
      {/* Belt 1 Edge Lights */}
      <mesh position={[0, 0.4, 0.4]}>
        <boxGeometry args={[12, 0.03, 0.04]} />
        <meshStandardMaterial
          color="#00E5FF"
          emissive="#00E5FF"
          emissiveIntensity={1.2}
        />
      </mesh>
      <mesh position={[0, 0.4, -0.4]}>
        <boxGeometry args={[12, 0.03, 0.04]} />
        <meshStandardMaterial
          color="#00E5FF"
          emissive="#00E5FF"
          emissiveIntensity={1.2}
        />
      </mesh>

      {/* Belt 2 Frame */}
      <mesh position={[-2, 0.25, 0]}>
        <boxGeometry args={[0.9, 0.25, 10.2]} />
        <meshStandardMaterial
          color="#0E1418"
          roughness={0.7}
          metalness={0.5}
          wireframe={wireframe}
        />
      </mesh>
      {/* Belt 2 Running Strip */}
      <mesh position={[-2, 0.38, 0]}>
        <boxGeometry args={[0.7, 0.05, 10]} />
        <meshStandardMaterial
          color="#16222A"
          roughness={0.3}
          metalness={0.8}
          wireframe={wireframe}
        />
      </mesh>
      {/* Belt 2 Edge Light */}
      <mesh position={[-1.6, 0.4, 0]}>
        <boxGeometry args={[0.04, 0.03, 10]} />
        <meshStandardMaterial
          color="#39FF88"
          emissive="#39FF88"
          emissiveIntensity={1.2}
        />
      </mesh>

      {/* Instanced Crates on Belt 1 */}
      <instancedMesh
        ref={crateMeshRef1}
        args={[undefined, undefined, COUNT]}
        castShadow
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#1F333E"
          metalness={0.4}
          roughness={0.4}
          emissive="#00E5FF"
          emissiveIntensity={0.2}
          wireframe={wireframe}
        />
      </instancedMesh>

      {/* Instanced Crates on Belt 2 */}
      <instancedMesh
        ref={crateMeshRef2}
        args={[undefined, undefined, COUNT]}
        castShadow
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color="#1C2D25"
          metalness={0.4}
          roughness={0.4}
          emissive="#39FF88"
          emissiveIntensity={0.2}
          wireframe={wireframe}
        />
      </instancedMesh>
    </group>
  );
};

