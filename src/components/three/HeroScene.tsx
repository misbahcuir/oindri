"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

// Positions are built once at module load (deterministic seed), outside render.
function makeDust(count: number) {
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const p = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    p[i * 3] = (rand() - 0.5) * 14;
    p[i * 3 + 1] = (rand() - 0.5) * 9;
    p[i * 3 + 2] = (rand() - 0.5) * 6;
  }
  return p;
}
const DUST = makeDust(900);

/** Slow drifting brass dust, like light catching particles above a stage. */
function Dust() {
  const ref = useRef<THREE.Points>(null);
  const positions = DUST;

  useFrame(({ clock, pointer }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.y = t * 0.02 + pointer.x * 0.08;
    ref.current.rotation.x = pointer.y * 0.05;
    ref.current.position.y = Math.sin(t * 0.2) * 0.15;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.028}
        color="#e6cf9f"
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 1.75]} gl={{ alpha: true, antialias: false }}>
      <Dust />
    </Canvas>
  );
}
