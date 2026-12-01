import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Html } from '@react-three/drei';

interface HumanEngineersProps {
  visible?: boolean;
  showLabel?: boolean;
  theme?: 'dark' | 'light';
  constructionStage?: number;
}

export const HumanEngineers: React.FC<HumanEngineersProps> = ({
  visible = true,
  showLabel = true,
  theme = 'dark',
}) => {
  const engineer1Ref = useRef<THREE.Group>(null);
  const engineer2Ref = useRef<THREE.Group>(null);
  const droneRef = useRef<THREE.Group>(null);
  const droneRotor1 = useRef<THREE.Mesh>(null);
  const droneRotor2 = useRef<THREE.Mesh>(null);
  const droneRotor3 = useRef<THREE.Mesh>(null);
  const droneRotor4 = useRef<THREE.Mesh>(null);
  const scanSweepRef = useRef<THREE.Group>(null);
  const calibrationRingRef = useRef<THREE.Group>(null);
  const laserBeamRef = useRef<THREE.Mesh>(null);

  const isLight = theme === 'light';
  const accentColor = isLight ? '#0284C7' : '#B6FF3B'; // Electric cyan / lime
  const laserColor = isLight ? '#0EA5E9' : '#39FF88';
  const suitColor = isLight ? '#334155' : '#1A202C';
  const vestColor = isLight ? '#E11D48' : '#FF9900'; // High-vis safety vest
  const helmetColor = isLight ? '#F1F5F9' : '#FBBF24'; // Yellow safety hard-hat

  // Procedural point cloud for "How 3D model is built"
  const pointCloud = useMemo(() => {
    const count = 180;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Form a loose point cloud in the shape of a machine being scanned
      const u = Math.random();
      const v = Math.random();
      const w = Math.random();
      positions[i * 3 + 0] = -4.0 + (u - 0.5) * 2.6;
      positions[i * 3 + 1] = 0.5 + v * 1.8;
      positions[i * 3 + 2] = -2.0 + (w - 0.5) * 2.4;
    }
    return positions;
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Engineer 1 (Holding tablet, scanning CNC machine)
    if (engineer1Ref.current) {
      engineer1Ref.current.position.y = 0.2 + Math.sin(t * 1.5) * 0.015;
      engineer1Ref.current.rotation.y = -0.5 + Math.sin(t * 0.8) * 0.06;
    }

    // Engineer 2 (Inspecting conveyor alignment)
    if (engineer2Ref.current) {
      engineer2Ref.current.position.y = 0.2 + Math.cos(t * 1.3) * 0.015;
    }

    // Survey Drone floating overhead
    if (droneRef.current) {
      droneRef.current.position.x = -1.5 + Math.sin(t * 0.7) * 1.8;
      droneRef.current.position.y = 4.2 + Math.sin(t * 1.8) * 0.25;
      droneRef.current.position.z = -1.0 + Math.cos(t * 0.5) * 1.2;
      droneRef.current.rotation.y = t * 0.2;
      droneRef.current.rotation.z = Math.sin(t * 0.7) * 0.08;
    }

    // Spinning drone rotors
    const rotorSpeed = 25;
    if (droneRotor1.current) droneRotor1.current.rotation.y += rotorSpeed * 0.016;
    if (droneRotor2.current) droneRotor2.current.rotation.y -= rotorSpeed * 0.016;
    if (droneRotor3.current) droneRotor3.current.rotation.y += rotorSpeed * 0.016;
    if (droneRotor4.current) droneRotor4.current.rotation.y -= rotorSpeed * 0.016;

    // Sweeping laser scanner plane
    if (scanSweepRef.current) {
      scanSweepRef.current.position.x = -4.0 + Math.sin(t * 1.4) * 2.0;
    }

    // Rotating calibration rings
    if (calibrationRingRef.current) {
      calibrationRingRef.current.rotation.z = t * 0.25;
    }

    // Laser pointer aiming from tablet
    if (laserBeamRef.current) {
      const beamScale = 0.95 + Math.sin(t * 8) * 0.05;
      laserBeamRef.current.scale.set(beamScale, 1, beamScale);
    }
  });

  if (!visible) return null;

  const renderEngineerAvatar = (hasTablet = true) => (
    <group>
      {/* Safety Boots */}
      <mesh position={[-0.14, 0.1, 0]}>
        <boxGeometry args={[0.15, 0.2, 0.24]} />
        <meshStandardMaterial color="#0F172A" roughness={0.8} />
      </mesh>
      <mesh position={[0.14, 0.1, 0]}>
        <boxGeometry args={[0.15, 0.2, 0.24]} />
        <meshStandardMaterial color="#0F172A" roughness={0.8} />
      </mesh>

      {/* Legs */}
      <mesh position={[-0.14, 0.48, 0]}>
        <cylinderGeometry args={[0.08, 0.09, 0.55, 12]} />
        <meshStandardMaterial color={suitColor} roughness={0.5} />
      </mesh>
      <mesh position={[0.14, 0.48, 0]}>
        <cylinderGeometry args={[0.08, 0.09, 0.55, 12]} />
        <meshStandardMaterial color={suitColor} roughness={0.5} />
      </mesh>

      {/* Torso & High-Vis Safety Vest */}
      <mesh position={[0, 1.05, 0]}>
        <boxGeometry args={[0.46, 0.6, 0.28]} />
        <meshStandardMaterial color={vestColor} roughness={0.3} />
      </mesh>
      {/* Reflective Silver Strips on Vest */}
      <mesh position={[0, 1.15, 0.145]}>
        <boxGeometry args={[0.42, 0.05, 0.02]} />
        <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0, 0.95, 0.145]}>
        <boxGeometry args={[0.42, 0.05, 0.02]} />
        <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={0.8} />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.5, 0]}>
        <sphereGeometry args={[0.16, 16, 16]} />
        <meshStandardMaterial color="#E2E8F0" roughness={0.4} />
      </mesh>

      {/* Safety Hard-Hat */}
      <mesh position={[0, 1.58, 0]}>
        <cylinderGeometry args={[0.18, 0.2, 0.14, 16]} />
        <meshStandardMaterial color={helmetColor} roughness={0.2} metalness={0.5} />
      </mesh>
      {/* Helmet Brim */}
      <mesh position={[0, 1.54, 0.08]}>
        <boxGeometry args={[0.3, 0.03, 0.16]} />
        <meshStandardMaterial color={helmetColor} roughness={0.2} />
      </mesh>

      {/* Augmented Reality Visor with active scan display */}
      <mesh position={[0, 1.48, 0.15]}>
        <boxGeometry args={[0.24, 0.07, 0.04]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={2.5} />
      </mesh>

      {/* Arms & Hands */}
      {hasTablet ? (
        <group position={[0, 1.05, 0]}>
          {/* Left Arm holding tablet */}
          <mesh position={[-0.26, -0.05, 0.16]} rotation={[0.65, 0, 0]}>
            <cylinderGeometry args={[0.065, 0.065, 0.42, 10]} />
            <meshStandardMaterial color={suitColor} />
          </mesh>
          {/* Right Arm directing scan */}
          <mesh position={[0.26, -0.05, 0.16]} rotation={[0.65, 0, 0]}>
            <cylinderGeometry args={[0.065, 0.065, 0.42, 10]} />
            <meshStandardMaterial color={suitColor} />
          </mesh>

          {/* High-Tech Diagnostic Telemetry Tablet */}
          <group position={[0, -0.08, 0.35]} rotation={[-0.45, 0, 0]}>
            <mesh>
              <boxGeometry args={[0.36, 0.25, 0.02]} />
              <meshStandardMaterial color="#0A0B0D" metalness={0.9} roughness={0.2} />
            </mesh>
            {/* Glowing screen showing 3D wireframe feed */}
            <mesh position={[0, 0, 0.012]}>
              <boxGeometry args={[0.32, 0.21, 0.005]} />
              <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={1.8} />
            </mesh>
          </group>
        </group>
      ) : (
        <group position={[0, 1.05, 0]}>
          <mesh position={[-0.28, -0.15, 0]}>
            <cylinderGeometry args={[0.065, 0.065, 0.46, 10]} />
            <meshStandardMaterial color={suitColor} />
          </mesh>
          <mesh position={[0.28, -0.15, 0]}>
            <cylinderGeometry args={[0.065, 0.065, 0.46, 10]} />
            <meshStandardMaterial color={suitColor} />
          </mesh>
        </group>
      )}
    </group>
  );

  return (
    <group position={[0, 0, 0]}>
      {/* Spatial Engineer 1: Calibrating CNC station with AR tablet */}
      <group ref={engineer1Ref} position={[-2.4, 0.2, -1.2]} rotation={[0, 0.85, 0]}>
        {renderEngineerAvatar(true)}

        {/* Live Laser Beam projecting from tablet to machine */}
        <mesh
          ref={laserBeamRef}
          position={[-0.8, 0.8, -0.5]}
          rotation={[0.3, 0.8, 0]}
        >
          <cylinderGeometry args={[0.008, 0.008, 1.8, 8]} />
          <meshBasicMaterial color={laserColor} transparent opacity={0.85} />
        </mesh>
      </group>

      {/* Spatial Engineer 2: Inspecting conveyor alignment & tolerance */}
      <group ref={engineer2Ref} position={[2.6, 0.2, 1.6]} rotation={[0, -1.1, 0]}>
        {renderEngineerAvatar(false)}
      </group>

      {/* Overhead LIDAR Survey Drone with Spinning Rotors */}
      <group ref={droneRef} position={[-1.5, 4.2, -1.0]}>
        {/* Drone Center Body */}
        <mesh>
          <boxGeometry args={[0.6, 0.12, 0.6]} />
          <meshStandardMaterial color="#0F172A" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Drone Dome / GPS Sensor */}
        <mesh position={[0, 0.09, 0]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={1.5} />
        </mesh>
        {/* 4 Carbon Arms */}
        <mesh position={[0.3, 0, 0.3]}>
          <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
        <mesh position={[-0.3, 0, 0.3]}>
          <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
        <mesh position={[0.3, 0, -0.3]}>
          <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
        <mesh position={[-0.3, 0, -0.3]}>
          <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
          <meshStandardMaterial color="#334155" />
        </mesh>

        {/* 4 Spinning Rotors */}
        <mesh ref={droneRotor1} position={[0.42, 0.08, 0.42]}>
          <boxGeometry args={[0.45, 0.01, 0.04]} />
          <meshBasicMaterial color="#94A3B8" transparent opacity={0.7} />
        </mesh>
        <mesh ref={droneRotor2} position={[-0.42, 0.08, 0.42]}>
          <boxGeometry args={[0.45, 0.01, 0.04]} />
          <meshBasicMaterial color="#94A3B8" transparent opacity={0.7} />
        </mesh>
        <mesh ref={droneRotor3} position={[0.42, 0.08, -0.42]}>
          <boxGeometry args={[0.45, 0.01, 0.04]} />
          <meshBasicMaterial color="#94A3B8" transparent opacity={0.7} />
        </mesh>
        <mesh ref={droneRotor4} position={[-0.42, 0.08, -0.42]}>
          <boxGeometry args={[0.45, 0.01, 0.04]} />
          <meshBasicMaterial color="#94A3B8" transparent opacity={0.7} />
        </mesh>

        {/* Downward LIDAR Scanner Beam Fan */}
        <mesh position={[0, -1.8, 0]} rotation={[0, 0, 0]}>
          <coneGeometry args={[2.2, 3.6, 24, 1, true]} />
          <meshBasicMaterial
            color={laserColor}
            transparent
            opacity={0.12}
            side={THREE.DoubleSide}
            wireframe
          />
        </mesh>
      </group>

      {/* Active Point Cloud (Real LIDAR points constructing machine) */}
      <points position={[0, 0, 0]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={pointCloud.length / 3}
            array={pointCloud}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          color={accentColor}
          transparent
          opacity={0.8}
        />
      </points>

      {/* Sweeping Laser Scanner Plane across CNC Station */}
      <group ref={scanSweepRef} position={[-4, 1.2, -2]}>
        {/* Vertical glowing laser line */}
        <mesh>
          <boxGeometry args={[0.04, 2.2, 2.4]} />
          <meshBasicMaterial color={laserColor} transparent opacity={0.35} />
        </mesh>
        {/* Intense core laser beam */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.01, 2.2, 0.01]} />
          <meshStandardMaterial color="#FFFFFF" emissive={laserColor} emissiveIntensity={3} />
        </mesh>
      </group>

      {/* Holographic Calibration Matrix Ring on the Platform Floor */}
      <group
        ref={calibrationRingRef}
        position={[-4, 0.23, -2]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <ringGeometry args={[1.5, 1.54, 48]} />
        <meshBasicMaterial color={accentColor} transparent opacity={0.65} side={THREE.DoubleSide} />
        <ringGeometry args={[1.8, 1.83, 48]} />
        <meshBasicMaterial color={accentColor} transparent opacity={0.35} side={THREE.DoubleSide} />
        <ringGeometry args={[2.1, 2.12, 48]} />
        <meshBasicMaterial color={accentColor} transparent opacity={0.2} side={THREE.DoubleSide} />
      </group>

      {/* Floating 3D Label near surveyed unit (hidden when scrolled past Hero) */}
      {showLabel && (
        <group position={[-4, 2.5, -2]}>
          <Html center distanceFactor={14} className="pointer-events-none select-none">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-black/80 dark:bg-black/90 backdrop-blur-md border border-[#B6FF3B]/50 text-[10px] font-mono text-[#B6FF3B] whitespace-nowrap shadow-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-[#B6FF3B] animate-ping" />
              <span>LIVE FLOOR MODELING</span>
            </div>
          </Html>
        </group>
      )}
    </group>
  );
};