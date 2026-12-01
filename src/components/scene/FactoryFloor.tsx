import React from 'react';
import * as THREE from 'three';
import { SAMPLE_MACHINES, MachineData } from '../../data/content';

interface FactoryFloorProps {
  activeMachineId?: string | null;
  onSelectMachine?: (machine: MachineData | null) => void;
  wireframeMode?: number; // 0 = solid digital, 1 = wireframe real
  theme?: 'dark' | 'light';
}

export const FactoryFloor: React.FC<FactoryFloorProps> = ({
  activeMachineId,
  onSelectMachine,
  wireframeMode = 0,
  theme = 'dark',
}) => {
  const isLight = theme === 'light';

  return (
    <group position={[0, -0.5, 0]}>
      {/* Base Floor Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[36, 36]} />
        <meshStandardMaterial
          color={isLight ? '#E2E8F0' : '#070B0E'}
          roughness={isLight ? 0.9 : 0.8}
          metalness={0.2}
          wireframe={wireframeMode > 0.6}
        />
      </mesh>

      {/* Grid Floor Lines */}
      <gridHelper
        args={[36, 36, isLight ? '#0284C7' : '#00E5FF', isLight ? '#CBD5E1' : '#11222C']}
        position={[0, 0.01, 0]}
      />

      {/* Outer Glow Boundary Line */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <ringGeometry args={[11.8, 12, 64]} />
        <meshBasicMaterial
          color={isLight ? '#0284C7' : '#00E5FF'}
          transparent
          opacity={isLight ? 0.45 : 0.35}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Machines Layout */}
      {SAMPLE_MACHINES.map((m) => {
        const isHovered = activeMachineId === m.id;
        const statusColor =
          m.status === 'running'
            ? '#39FF88'
            : m.status === 'alert'
              ? '#FF4D4D'
              : '#FFB020';

        const bodyColor = isLight
          ? isHovered
            ? '#38BDF8'
            : '#475569'
          : isHovered
            ? '#162B38'
            : '#111A20';

        const basePadColor = isLight ? '#94A3B8' : '#0E1418';
        const hoodColor = isLight ? '#334155' : '#1A262F';

        return (
          <group
            key={m.id}
            position={m.coordinates}
            onClick={(e) => {
              e.stopPropagation();
              onSelectMachine?.(m);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'auto';
            }}
          >
            {/* Machine Base Pad */}
            <mesh position={[0, 0.05, 0]}>
              <boxGeometry args={[2.4, 0.1, 2.4]} />
              <meshStandardMaterial
                color={basePadColor}
                metalness={0.8}
                roughness={0.4}
                wireframe={wireframeMode > 0.5}
              />
            </mesh>

            {/* Machine Main Body */}
            <mesh position={[0, 0.65, 0]}>
              <boxGeometry args={[1.8, 1.1, 1.8]} />
              <meshStandardMaterial
                color={bodyColor}
                metalness={0.7}
                roughness={0.3}
                wireframe={wireframeMode > 0.5}
              />
            </mesh>

            {/* Machine Top Hood / Chamber */}
            <mesh position={[0, 1.35, 0]}>
              <boxGeometry args={[1.4, 0.3, 1.4]} />
              <meshStandardMaterial
                color={hoodColor}
                metalness={0.7}
                roughness={0.2}
                wireframe={wireframeMode > 0.5}
              />
            </mesh>

            {/* Machine Status Band (Emissive Glow) */}
            <mesh position={[0, 1.1, 0]}>
              <boxGeometry args={[1.85, 0.08, 1.85]} />
              <meshStandardMaterial
                color={statusColor}
                emissive={statusColor}
                emissiveIntensity={isHovered ? 2.2 : 1.2}
                roughness={0.1}
                wireframe={wireframeMode > 0.7}
              />
            </mesh>

            {/* Status Beacon on top */}
            <mesh position={[0, 1.6, 0]}>
              <cylinderGeometry args={[0.08, 0.08, 0.2, 16]} />
              <meshStandardMaterial
                color={statusColor}
                emissive={statusColor}
                emissiveIntensity={isHovered ? 2.5 : 1.5}
              />
            </mesh>

            {/* Glowing Selection Ring on Floor when Selected/Hovered */}
            {isHovered && (
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.04, 0]}>
                <ringGeometry args={[1.6, 1.75, 32]} />
                <meshBasicMaterial
                  color={isLight ? '#0284C7' : '#00E5FF'}
                  transparent
                  opacity={0.85}
                  side={THREE.DoubleSide}
                />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
};
