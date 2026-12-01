import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SAMPLE_MACHINES, MachineData } from '../../data/content';
import { HumanEngineers } from './HumanEngineers';

interface TwinHeroProps {
  conveyorSpeed?: number;
  activeMachineId?: string | null;
  onSelectMachine?: (machine: MachineData | null) => void;
  wireframeProgress?: number;
  reducedMotion?: boolean;
  theme?: 'dark' | 'light';
  showEngineers?: boolean;
  showFloatingTags?: boolean;
  simulatedAlertId?: string | null;
}

export const TwinHero: React.FC<TwinHeroProps> = ({
  conveyorSpeed = 1.0,
  activeMachineId,
  onSelectMachine,
  wireframeProgress = 0,
  reducedMotion = false,
  theme = 'dark',
  showEngineers = true,
  showFloatingTags = true,
  simulatedAlertId = null,
}) => {
  const containerRef = useRef<THREE.Group>(null);
  const robotTurretRef = useRef<THREE.Group>(null);
  const robotArmLowerRef = useRef<THREE.Group>(null);
  const robotArmUpperRef = useRef<THREE.Group>(null);
  const agvRef = useRef<THREE.Group>(null);
  const crateMeshRef1 = useRef<THREE.InstancedMesh>(null);
  const crateMeshRef2 = useRef<THREE.InstancedMesh>(null);

  const CRATE_COUNT = 8;
  const tempMatrix = useMemo(() => new THREE.Object3D(), []);
  const crateProgress1 = useRef(Array.from({ length: CRATE_COUNT }, (_, i) => i / CRATE_COUNT));
  const crateProgress2 = useRef(Array.from({ length: CRATE_COUNT }, (_, i) => (i / CRATE_COUNT + 0.5) % 1));

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const dt = Math.min(delta, 0.1);

    // Dynamic 3D mouse parallax tilt
    if (containerRef.current && !reducedMotion) {
      const mouseX = state.mouse.x;
      const mouseY = state.mouse.y;

      // Soft natural floating breathing
      containerRef.current.position.y = Math.sin(t * 0.9) * 0.12;

      // Smooth mouse rotation
      containerRef.current.rotation.x = THREE.MathUtils.lerp(
        containerRef.current.rotation.x,
        mouseY * 0.14,
        0.06
      );
      containerRef.current.rotation.y = THREE.MathUtils.lerp(
        containerRef.current.rotation.y,
        mouseX * 0.22,
        0.06
      );
    }

    // Articulated 6-Axis Robot Kinematics
    if (robotTurretRef.current && !reducedMotion) {
      robotTurretRef.current.rotation.y = Math.sin(t * 1.2) * 0.85;
    }
    if (robotArmLowerRef.current && !reducedMotion) {
      robotArmLowerRef.current.rotation.z = -0.3 + Math.sin(t * 2.4) * 0.28;
    }
    if (robotArmUpperRef.current && !reducedMotion) {
      robotArmUpperRef.current.rotation.z = 0.5 + Math.cos(t * 2.4) * 0.35;
    }

    // Mobile AGV navigation path
    if (agvRef.current && !reducedMotion) {
      const agvP = (t * 0.12) % (Math.PI * 2);
      agvRef.current.position.x = Math.sin(agvP) * 3.8;
      agvRef.current.position.z = Math.cos(agvP) * 2.8 + 1.2;
      agvRef.current.rotation.y = -agvP + Math.PI / 2;
    }

    // Conveyor 1 Crates
    const speedRate = 0.15 * conveyorSpeed * dt;
    if (crateMeshRef1.current) {
      for (let i = 0; i < CRATE_COUNT; i++) {
        crateProgress1.current[i] = (crateProgress1.current[i] + speedRate) % 1;
        const p = crateProgress1.current[i];
        const x = -5.5 + p * 11;
        tempMatrix.position.set(x, 0.62, 0);
        tempMatrix.scale.set(0.55, 0.42, 0.55);
        tempMatrix.updateMatrix();
        crateMeshRef1.current.setMatrixAt(i, tempMatrix.matrix);
      }
      crateMeshRef1.current.instanceMatrix.needsUpdate = true;
    }

    // Conveyor 2 Crates
    if (crateMeshRef2.current) {
      for (let i = 0; i < CRATE_COUNT; i++) {
        crateProgress2.current[i] = (crateProgress2.current[i] + speedRate * 0.9) % 1;
        const p = crateProgress2.current[i];
        const z = -4.5 + p * 9;
        tempMatrix.position.set(-2, 0.62, z);
        tempMatrix.scale.set(0.5, 0.38, 0.5);
        tempMatrix.updateMatrix();
        crateMeshRef2.current.setMatrixAt(i, tempMatrix.matrix);
      }
      crateMeshRef2.current.instanceMatrix.needsUpdate = true;
    }
  });

  const isLight = theme === 'light';

  // Palette definition for Light & Dark modes
  const platformColor = isLight ? '#F1F5F9' : '#0F1522';
  const platformEdgeColor = isLight ? '#CBD5E1' : '#1A2233';
  const gridPrimary = isLight ? '#0284C7' : '#223046';
  const gridSecondary = isLight ? '#E2E8F0' : '#121824';

  const machineBaseColor = isLight ? '#FFFFFF' : '#1B2333';
  const machineUpperColor = isLight ? '#F8FAFC' : '#232D42';
  const machineAccentTrim = isLight ? '#0F172A' : '#334155';
  const glassColor = isLight ? '#BAE6FD' : '#0284C7';

  const accentLime = isLight ? '#0284C7' : '#B6FF3B'; // Cyan in light, Lime in dark
  const warningColor = '#FFB020';
  const alertColor = '#FF4D4D';

  return (
    <group ref={containerRef} position={[0, 0, 0]}>
      {/* Soft Ambient Contact Shadow on Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.06, 0]}>
        <ringGeometry args={[0, 12.5, 64]} />
        <meshBasicMaterial
          color={isLight ? '#94A3B8' : '#020408'}
          opacity={isLight ? 0.45 : 0.8}
          transparent
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Main Solid Factory Platform Slab */}
      <mesh position={[0, 0.1, 0]}>
        <boxGeometry args={[14.2, 0.22, 11.2]} />
        <meshStandardMaterial
          color={platformColor}
          metalness={isLight ? 0.3 : 0.85}
          roughness={isLight ? 0.4 : 0.25}
        />
      </mesh>

      {/* High-Tech Glowing Perimeter Edge Trim on Platform */}
      <mesh position={[0, 0.21, 0]}>
        <boxGeometry args={[14.3, 0.02, 11.3]} />
        <meshStandardMaterial
          color={accentLime}
          emissive={accentLime}
          emissiveIntensity={isLight ? 0.6 : 0.8}
        />
      </mesh>

      {/* Platform Side Skirt Chamfer */}
      <mesh position={[0, 0.04, 0]}>
        <boxGeometry args={[14.5, 0.08, 11.5]} />
        <meshStandardMaterial color={platformEdgeColor} roughness={0.7} />
      </mesh>

      {/* Architectural CAD Floor Grid */}
      <gridHelper
        args={[14, 14, gridPrimary, gridSecondary]}
        position={[0, 0.225, 0]}
      />

      {/* Floor Guidance Navigation Paths (Glowing Neon floor lines) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.228, 1.2]}>
        <ringGeometry args={[3.7, 3.82, 48]} />
        <meshBasicMaterial color={accentLime} transparent opacity={isLight ? 0.6 : 0.8} side={THREE.DoubleSide} />
      </mesh>

      {/* 3D Human Engineers & Construction Systems */}
      {showEngineers && (
        <HumanEngineers visible={true} showLabel={showFloatingTags} theme={theme} />
      )}

      {/* Autonomous Guided Vehicle (AGV) Patrol */}
      <group ref={agvRef} position={[0, 0.32, 1.2]}>
        <mesh position={[0, 0.12, 0]}>
          <boxGeometry args={[0.9, 0.22, 0.65]} />
          <meshStandardMaterial color={isLight ? '#0F172A' : '#1E293B'} metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Safety bumper yellow/black */}
        <mesh position={[0, 0.12, 0.33]}>
          <boxGeometry args={[0.88, 0.08, 0.02]} />
          <meshStandardMaterial color={warningColor} emissive={warningColor} emissiveIntensity={1.2} />
        </mesh>
        {/* AGV Cargo Payload on top */}
        <mesh position={[0, 0.32, 0]}>
          <boxGeometry args={[0.55, 0.24, 0.45]} />
          <meshStandardMaterial color={isLight ? '#0284C7' : '#334155'} />
        </mesh>
        {/* Blinking Top Beacon */}
        <mesh position={[0, 0.48, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.08, 12]} />
          <meshStandardMaterial color={accentLime} emissive={accentLime} emissiveIntensity={2.5} />
        </mesh>
      </group>

      {/* 6 Rich Detailed Industrial Machines */}
      {SAMPLE_MACHINES.map((m) => {
        const isHovered = activeMachineId === m.id;
        const isSimulatedAlert = simulatedAlertId === m.id;
        const machineStatus = isSimulatedAlert ? 'alert' : m.status;
        const statusColor = machineStatus === 'alert' ? alertColor : machineStatus === 'running' ? accentLime : warningColor;

        return (
          <group
            key={m.id}
            position={m.coordinates}
            onClick={(e) => {
              e.stopPropagation();
              onSelectMachine?.(m);
            }}
          >
            {/* Machine Heavy Foundation Plinth */}
            <mesh position={[0, 0.28, 0]}>
              <boxGeometry args={[2.1, 0.12, 1.9]} />
              <meshStandardMaterial color={machineAccentTrim} metalness={0.8} roughness={0.4} />
            </mesh>

            {/* Machine Solid Main Chassis */}
            <mesh position={[0, 0.65, 0]}>
              <boxGeometry args={[1.9, 0.65, 1.7]} />
              <meshStandardMaterial
                color={isHovered ? (isLight ? '#F1F5F9' : '#2A364E') : machineBaseColor}
                metalness={isLight ? 0.4 : 0.85}
                roughness={0.25}
              />
            </mesh>

            {/* Upper Machine Chamber / Hood */}
            <mesh position={[0, 1.15, 0]}>
              <boxGeometry args={[1.5, 0.45, 1.4]} />
              <meshStandardMaterial
                color={machineUpperColor}
                metalness={isLight ? 0.3 : 0.8}
                roughness={0.3}
              />
            </mesh>

            {/* Tempered Glass Inspection Window with internal illumination */}
            <mesh position={[0, 0.72, 0.86]}>
              <boxGeometry args={[1.1, 0.35, 0.02]} />
              <meshStandardMaterial
                color={glassColor}
                transparent
                opacity={0.8}
                roughness={0.1}
                metalness={0.9}
              />
            </mesh>

            {/* Internal Spindle / Tooling inside window */}
            <mesh position={[0, 0.72, 0.65]}>
              <cylinderGeometry args={[0.12, 0.12, 0.28, 16]} />
              <meshStandardMaterial color={accentLime} emissive={accentLime} emissiveIntensity={1.5} />
            </mesh>

            {/* Glowing Digital Telemetry UI Screen on Front */}
            <mesh position={[0.5, 1.15, 0.71]}>
              <boxGeometry args={[0.35, 0.22, 0.01]} />
              <meshStandardMaterial
                color={accentLime}
                emissive={accentLime}
                emissiveIntensity={isHovered ? 2.5 : 1.6}
              />
            </mesh>

            {/* Emissive Status Horizontal Bar */}
            <mesh position={[0, 0.98, 0.86]}>
              <boxGeometry args={[1.7, 0.04, 0.02]} />
              <meshStandardMaterial
                color={statusColor}
                emissive={statusColor}
                emissiveIntensity={isHovered ? 3.0 : 1.8}
              />
            </mesh>

            {/* Mast Beacon Pin on Roof */}
            <mesh position={[0.55, 1.42, -0.4]}>
              <cylinderGeometry args={[0.02, 0.02, 0.18, 8]} />
              <meshStandardMaterial color="#64748B" />
            </mesh>
            <mesh position={[0.55, 1.54, -0.4]}>
              <sphereGeometry args={[0.06, 16, 16]} />
              <meshStandardMaterial
                color={statusColor}
                emissive={statusColor}
                emissiveIntensity={isHovered ? 3.5 : 2.0}
              />
            </mesh>

            {/* Floor Pulse Aura when hovered or alert */}
            {(isHovered || isSimulatedAlert) && (
              <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.23, 0]}>
                <ringGeometry args={[1.4, isSimulatedAlert ? 1.7 : 1.55, 48]} />
                <meshBasicMaterial color={statusColor} transparent opacity={isSimulatedAlert ? 0.95 : 0.85} side={THREE.DoubleSide} />
              </mesh>
            )}
          </group>
        );
      })}

      {/* Main Conveyor Belt 1 (Left to Right) */}
      <group position={[0, 0.38, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[11.8, 0.22, 0.9]} />
          <meshStandardMaterial color={isLight ? '#334155' : '#0B0F17'} metalness={0.9} roughness={0.3} />
        </mesh>
        {/* Conveyor Rubber Top Belt */}
        <mesh position={[0, 0.115, 0]}>
          <boxGeometry args={[11.75, 0.02, 0.78]} />
          <meshStandardMaterial color={isLight ? '#1E293B' : '#05070A'} roughness={0.9} />
        </mesh>
        {/* Conveyor Edge Neon Guide Rails */}
        <mesh position={[0, 0.14, 0.44]}>
          <boxGeometry args={[11.8, 0.03, 0.02]} />
          <meshStandardMaterial color={accentLime} emissive={accentLime} emissiveIntensity={1.5} />
        </mesh>
        <mesh position={[0, 0.14, -0.44]}>
          <boxGeometry args={[11.8, 0.03, 0.02]} />
          <meshStandardMaterial color={accentLime} emissive={accentLime} emissiveIntensity={1.5} />
        </mesh>
      </group>

      {/* Cross Conveyor Belt 2 (Front to Back) */}
      <group position={[-2, 0.38, 0]}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.9, 0.22, 9.6]} />
          <meshStandardMaterial color={isLight ? '#334155' : '#0B0F17'} metalness={0.9} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.115, 0]}>
          <boxGeometry args={[0.78, 0.02, 9.55]} />
          <meshStandardMaterial color={isLight ? '#1E293B' : '#05070A'} roughness={0.9} />
        </mesh>
        <mesh position={[0.44, 0.14, 0]}>
          <boxGeometry args={[0.02, 0.03, 9.6]} />
          <meshStandardMaterial color={accentLime} emissive={accentLime} emissiveIntensity={1.5} />
        </mesh>
        <mesh position={[-0.44, 0.14, 0]}>
          <boxGeometry args={[0.02, 0.03, 9.6]} />
          <meshStandardMaterial color={accentLime} emissive={accentLime} emissiveIntensity={1.5} />
        </mesh>
      </group>

      {/* Instanced Crates on Belt 1 (Solid high-contrast industrial packages) */}
      <instancedMesh ref={crateMeshRef1} args={[undefined, undefined, CRATE_COUNT]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color={isLight ? '#0284C7' : '#F59E0B'}
          metalness={0.7}
          roughness={0.3}
        />
      </instancedMesh>

      {/* Instanced Crates on Belt 2 */}
      <instancedMesh ref={crateMeshRef2} args={[undefined, undefined, CRATE_COUNT]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color={isLight ? '#334155' : '#E2E8F0'}
          metalness={0.8}
          roughness={0.2}
        />
      </instancedMesh>

      {/* Articulated 6-Axis Robotic Kinematic Arm (Center) */}
      <group position={[0, 0.25, -2]}>
        {/* Heavy Stationary Pedestal */}
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.55, 0.65, 0.4, 32]} />
          <meshStandardMaterial color={isLight ? '#475569' : '#141824'} metalness={0.9} roughness={0.25} />
        </mesh>

        {/* Rotating Turret Base */}
        <group ref={robotTurretRef} position={[0, 0.4, 0]}>
          <mesh position={[0, 0.22, 0]}>
            <cylinderGeometry args={[0.42, 0.45, 0.44, 24]} />
            <meshStandardMaterial color={isLight ? '#0F172A' : '#1F2937'} metalness={0.85} roughness={0.3} />
          </mesh>

          {/* Lower Arm Pivot Joint */}
          <group ref={robotArmLowerRef} position={[0, 0.42, 0]}>
            <mesh position={[0, 0.6, 0]}>
              <boxGeometry args={[0.22, 1.25, 0.26]} />
              <meshStandardMaterial color={isLight ? '#F8FAFC' : '#374151'} metalness={0.75} roughness={0.3} />
            </mesh>
            {/* Hydraulic Cylinder on Lower Arm */}
            <mesh position={[0.15, 0.5, 0]}>
              <cylinderGeometry args={[0.04, 0.04, 0.8, 12]} />
              <meshStandardMaterial color={accentLime} metalness={0.9} roughness={0.1} />
            </mesh>

            {/* Elbow Joint & Upper Arm */}
            <group ref={robotArmUpperRef} position={[0, 1.25, 0]}>
              <mesh position={[0, 0.1, 0]}>
                <sphereGeometry args={[0.18, 16, 16]} />
                <meshStandardMaterial color={isLight ? '#0F172A' : '#111827'} />
              </mesh>
              <mesh position={[0, 0.55, 0]}>
                <boxGeometry args={[0.18, 0.95, 0.2]} />
                <meshStandardMaterial color={isLight ? '#E2E8F0' : '#4B5563'} metalness={0.8} />
              </mesh>

              {/* Articulated End-Effector / Gripper Head */}
              <group position={[0, 1.05, 0]}>
                <mesh>
                  <boxGeometry args={[0.26, 0.1, 0.2]} />
                  <meshStandardMaterial color={accentLime} emissive={accentLime} emissiveIntensity={1.8} />
                </mesh>
                {/* Laser Welding / Alignment Ray pointing down */}
                <mesh position={[0, -0.4, 0]}>
                  <cylinderGeometry args={[0.005, 0.005, 0.8, 8]} />
                  <meshBasicMaterial color={accentLime} transparent opacity={0.7} />
                </mesh>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
};