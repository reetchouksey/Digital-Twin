import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface CameraRigProps {
  scrollProgress: number; // 0 to 1
  isTouchDevice?: boolean;
  reducedMotion?: boolean;
}

const KEYFRAMES = [
  { progress: 0.0, pos: new THREE.Vector3(11.0, 7.5, 13.5), target: new THREE.Vector3(1.4, 0.4, -0.4) }, // Wide Hero Framing Right
  { progress: 0.18, pos: new THREE.Vector3(9.5, 8.5, 13.0), target: new THREE.Vector3(-0.5, 0.5, 0) },  // Statement / Morph
  { progress: 0.38, pos: new THREE.Vector3(8.5, 9.5, 14.0), target: new THREE.Vector3(1.0, 0.5, 0) },   // Live Monitoring Ambient View
  { progress: 0.55, pos: new THREE.Vector3(0.01, 16, 0.01), target: new THREE.Vector3(0, 0, 0) },       // Top-Down Simulation
  { progress: 0.72, pos: new THREE.Vector3(-13, 3.8, 0.5), target: new THREE.Vector3(0, 0.8, 0) },      // Side Replay
  { progress: 0.88, pos: new THREE.Vector3(10, 6.5, 11), target: new THREE.Vector3(0, 0.5, 0) },       // Gallery & Cases
  { progress: 1.0, pos: new THREE.Vector3(16, 12, 19), target: new THREE.Vector3(0, 0, 0) },        // Final Pull Back
];

export const CameraRig: React.FC<CameraRigProps> = ({
  scrollProgress,
  isTouchDevice = false,
  reducedMotion = false,
}) => {
  const { camera, size } = useThree(); /* responsive fix */
  const mouse = useRef({ x: 0, y: 0 });
  const currentPos = useRef(new THREE.Vector3(13, 9, 16));
  const currentTarget = useRef(new THREE.Vector3(0, 0, 0));

  useEffect(() => {
    if (isTouchDevice || reducedMotion) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isTouchDevice, reducedMotion]);

  useFrame((_, delta) => {
    const clampedProgress = Math.min(Math.max(scrollProgress, 0), 1);

    // Find keyframe segment
    let idx = 0;
    for (let i = 0; i < KEYFRAMES.length - 1; i++) {
      if (clampedProgress >= KEYFRAMES[i].progress && clampedProgress <= KEYFRAMES[i + 1].progress) {
        idx = i;
        break;
      }
    }
    const start = KEYFRAMES[idx];
    const end = KEYFRAMES[idx + 1] || KEYFRAMES[idx];

    const span = Math.max(0.001, end.progress - start.progress);
    const alpha = (clampedProgress - start.progress) / span;
    const smoothAlpha = THREE.MathUtils.smoothstep(alpha, 0, 1);

    const desiredPos = new THREE.Vector3().lerpVectors(start.pos, end.pos, smoothAlpha);
    const desiredTarget = new THREE.Vector3().lerpVectors(start.target, end.target, smoothAlpha);

    /* responsive fix: keep 3D factory & floating tags inside portrait / narrow viewports without affecting desktop */
    const aspect = size.width / Math.max(size.height, 1);
    if (aspect < 1.15) {
      const pullBack = Math.min(1.55, 1.18 / Math.max(aspect, 0.55));
      desiredPos.multiplyScalar(pullBack);
      desiredTarget.x *= 0.25;
    }

    // Subtle desktop parallax
    if (!isTouchDevice && !reducedMotion) {
      desiredPos.x += mouse.current.x * 0.45;
      desiredPos.y += mouse.current.y * 0.25;
    }

    const lerpRate = Math.min(delta * 4.5, 0.25);
    currentPos.current.lerp(desiredPos, lerpRate);
    currentTarget.current.lerp(desiredTarget, lerpRate);

    camera.position.copy(currentPos.current);
    camera.lookAt(currentTarget.current);
  });

  return null;
};
