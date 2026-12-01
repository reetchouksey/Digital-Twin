import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface RobotArmProps {
  position?: [number, number, number];
  wireframe?: boolean;
}

export const RobotArm: React.FC<RobotArmProps> = ({
  position = [0, 0, 0],
  wireframe = false,
}) => {
  const turretRef = useRef<THREE.Group>(null);
  const shoulderRef = useRef<THREE.Group>(null);
  const elbowRef = useRef<THREE.Group>(null);
  const wristRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Turret rotates back and forth between -50 deg and +50 deg
    if (turretRef.current) {
      turretRef.current.rotation.y = Math.sin(t * 0.9) * 0.8;
    }

    // Shoulder dips down and up
    if (shoulderRef.current) {
      shoulderRef.current.rotation.z = -0.3 + Math.sin(t * 1.8) * 0.25;
    }

    // Elbow counter-rotates to simulate picking
    if (elbowRef.current) {
      elbowRef.current.rotation.z = 0.5 + Math.cos(t * 1.8) * 0.3;
    }

    // Wrist keeps gripper horizontal
    if (wristRef.current) {
      wristRef.current.rotation.z = -Math.sin(t * 1.8) * 0.2;
    }
  });

  return (
    <group position={position}>
      {/* Base Pedestal */}
      <mesh position={[0, 0.2, 0]}>
        <cylinderGeometry args={[0.55, 0.65, 0.4, 24]} />
        <meshStandardMaterial
          color="#0B1014"
          metalness={0.9}
          roughness={0.3}
          wireframe={wireframe}
        />
      </mesh>

      {/* Emissive Base Ring */}
      <mesh position={[0, 0.35, 0]}>
        <cylinderGeometry args={[0.56, 0.56, 0.05, 24]} />
        <meshStandardMaterial
          color="#00E5FF"
          emissive="#00E5FF"
          emissiveIntensity={1.5}
        />
      </mesh>

      {/* Rotating Turret */}
      <group ref={turretRef} position={[0, 0.4, 0]}>
        <mesh position={[0, 0.25, 0]}>
          <cylinderGeometry args={[0.42, 0.42, 0.5, 20]} />
          <meshStandardMaterial
            color="#141E24"
            metalness={0.8}
            roughness={0.3}
            wireframe={wireframe}
          />
        </mesh>

        {/* Shoulder Joint Pivot */}
        <group ref={shoulderRef} position={[0, 0.5, 0]}>
          {/* Joint Axis Hub */}
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.22, 0.22, 0.5, 16]} />
            <meshStandardMaterial
              color="#00E5FF"
              emissive="#00E5FF"
              emissiveIntensity={0.8}
            />
          </mesh>

          {/* Lower Arm Link */}
          <mesh position={[0, 0.7, 0]}>
            <boxGeometry args={[0.22, 1.3, 0.26]} />
            <meshStandardMaterial
              color="#1B2831"
              metalness={0.7}
              roughness={0.3}
              wireframe={wireframe}
            />
          </mesh>

          {/* Elbow Joint Pivot */}
          <group ref={elbowRef} position={[0, 1.35, 0]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.18, 0.18, 0.4, 16]} />
              <meshStandardMaterial
                color="#39FF88"
                emissive="#39FF88"
                emissiveIntensity={0.8}
              />
            </mesh>

            {/* Forearm Link */}
            <mesh position={[0, 0.6, 0]}>
              <boxGeometry args={[0.18, 1.1, 0.2]} />
              <meshStandardMaterial
                color="#141E24"
                metalness={0.7}
                roughness={0.3}
                wireframe={wireframe}
              />
            </mesh>

            {/* Wrist and Gripper */}
            <group ref={wristRef} position={[0, 1.15, 0]}>
              <mesh position={[0, 0.1, 0]}>
                <boxGeometry args={[0.25, 0.1, 0.2]} />
                <meshStandardMaterial
                  color="#00E5FF"
                  emissive="#00E5FF"
                  emissiveIntensity={1.2}
                />
              </mesh>
              {/* Gripper Finger 1 */}
              <mesh position={[-0.1, 0.25, 0]}>
                <boxGeometry args={[0.04, 0.22, 0.08]} />
                <meshStandardMaterial color="#39FF88" emissive="#39FF88" emissiveIntensity={0.6} />
              </mesh>
              {/* Gripper Finger 2 */}
              <mesh position={[0.1, 0.25, 0]}>
                <boxGeometry args={[0.04, 0.22, 0.08]} />
                <meshStandardMaterial color="#39FF88" emissive="#39FF88" emissiveIntensity={0.6} />
              </mesh>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
};

