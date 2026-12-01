import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ForkliftsProps {
  wireframe?: boolean;
}

export const Forklifts: React.FC<ForkliftsProps> = ({ wireframe = false }) => {
  const agv1Ref = useRef<THREE.Group>(null);
  const agv2Ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // AGV 1 follows a rounded rectangle loop on the positive Z side
    if (agv1Ref.current) {
      const radiusX = 6.5;
      const radiusZ = 3.5;
      const speed = 0.4;
      const angle = t * speed;

      const x = Math.cos(angle) * radiusX;
      const z = 4.2 + Math.sin(angle) * radiusZ;
      agv1Ref.current.position.set(x, 0.25, z);

      // Facing tangent direction
      const dx = -Math.sin(angle) * radiusX;
      const dz = Math.cos(angle) * radiusZ;
      agv1Ref.current.rotation.y = Math.atan2(dx, dz);
    }

    // AGV 2 follows a loop on the negative Z side
    if (agv2Ref.current) {
      const radiusX = 6.0;
      const radiusZ = 3.0;
      const speed = 0.35;
      const angle = -t * speed + Math.PI;

      const x = Math.cos(angle) * radiusX;
      const z = -4.5 + Math.sin(angle) * radiusZ;
      agv2Ref.current.position.set(x, 0.25, z);

      const dx = Math.sin(angle) * radiusX;
      const dz = -Math.cos(angle) * radiusZ;
      agv2Ref.current.rotation.y = Math.atan2(dx, dz);
    }
  });

  const renderAgvModel = (beaconColor: string) => (
    <group>
      {/* AGV Chassis Body */}
      <mesh position={[0, 0.15, 0]}>
        <boxGeometry args={[1.2, 0.3, 1.8]} />
        <meshStandardMaterial
          color="#16222A"
          metalness={0.8}
          roughness={0.3}
          wireframe={wireframe}
        />
      </mesh>

      {/* Front Bumper / Sensor Bar */}
      <mesh position={[0, 0.12, 0.95]}>
        <boxGeometry args={[1.1, 0.15, 0.1]} />
        <meshStandardMaterial
          color="#00E5FF"
          emissive="#00E5FF"
          emissiveIntensity={1.4}
        />
      </mesh>

      {/* Rear Safety Light */}
      <mesh position={[0, 0.12, -0.95]}>
        <boxGeometry args={[1.1, 0.15, 0.1]} />
        <meshStandardMaterial
          color="#FF4D4D"
          emissive="#FF4D4D"
          emissiveIntensity={1.2}
        />
      </mesh>

      {/* Flashing Amber Warning Beacon */}
      <mesh position={[0, 0.42, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.18, 12]} />
        <meshStandardMaterial
          color={beaconColor}
          emissive={beaconColor}
          emissiveIntensity={2.0}
        />
      </mesh>

      {/* Carried Payload Crate */}
      <mesh position={[0, 0.45, 0.1]}>
        <boxGeometry args={[0.8, 0.35, 0.8]} />
        <meshStandardMaterial
          color="#0E1418"
          metalness={0.6}
          roughness={0.5}
          wireframe={wireframe}
        />
      </mesh>
    </group>
  );

  return (
    <group>
      <group ref={agv1Ref}>{renderAgvModel('#FFB020')}</group>
      <group ref={agv2Ref}>{renderAgvModel('#00E5FF')}</group>
    </group>
  );
};

