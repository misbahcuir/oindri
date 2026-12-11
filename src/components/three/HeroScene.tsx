"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

const GOLD = { color: "#c9a25a", metalness: 0.45, roughness: 0.32 };
const NAVY = { color: "#13213c", metalness: 0.3, roughness: 0.5 };

/** One hanging pan: three chains and a shallow dish. */
function Pan({ x, swingRef }: { x: number; swingRef: React.RefObject<THREE.Group | null> }) {
  return (
    <group ref={swingRef} position={[x, 1.35, 0]}>
      {[0, 1, 2].map((i) => {
        const a = (i / 3) * Math.PI * 2;
        const r = 0.42;
        const end = new THREE.Vector3(Math.cos(a) * r, -1.15, Math.sin(a) * r);
        const mid = end.clone().multiplyScalar(0.5);
        const len = end.length();
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), end.clone().normalize());
        return (
          <mesh key={i} position={mid} quaternion={q}>
            <cylinderGeometry args={[0.008, 0.008, len, 6]} />
            <meshStandardMaterial {...GOLD} />
          </mesh>
        );
      })}
      <mesh position={[0, -1.18, 0]}>
        <sphereGeometry args={[0.5, 48, 16, 0, Math.PI * 2, Math.PI * 0.62, Math.PI * 0.38]} />
        <meshStandardMaterial {...GOLD} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function Scales() {
  const beam = useRef<THREE.Group>(null);
  const left = useRef<THREE.Group>(null);
  const right = useRef<THREE.Group>(null);
  const root = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    const tilt = Math.sin(t * 0.6) * 0.06 + pointer.x * 0.08;
    if (beam.current) beam.current.rotation.z = tilt;
    // pans hang straight down while the beam tilts
    if (left.current) {
      left.current.position.y = 1.35 - Math.sin(tilt) * 1.2;
    }
    if (right.current) {
      right.current.position.y = 1.35 + Math.sin(tilt) * 1.2;
    }
    if (root.current) root.current.rotation.y = Math.sin(t * 0.25) * 0.35 + pointer.x * 0.2;
  });

  return (
    <group ref={root} position={[0, -0.6, 0]}>
      {/* base */}
      <mesh position={[0, -1.55, 0]}>
        <cylinderGeometry args={[0.7, 0.85, 0.16, 48]} />
        <meshStandardMaterial {...NAVY} />
      </mesh>
      <mesh position={[0, -1.4, 0]}>
        <cylinderGeometry args={[0.35, 0.5, 0.14, 48]} />
        <meshStandardMaterial {...GOLD} />
      </mesh>
      {/* pillar */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.06, 0.09, 2.8, 24]} />
        <meshStandardMaterial {...GOLD} />
      </mesh>
      <mesh position={[0, 1.48, 0]}>
        <sphereGeometry args={[0.13, 32, 16]} />
        <meshStandardMaterial {...GOLD} />
      </mesh>
      {/* beam + pans */}
      <group position={[0, 1.35, 0]}>
        <group ref={beam}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.035, 0.035, 2.5, 16]} />
            <meshStandardMaterial {...GOLD} />
          </mesh>
          {[-1.2, 1.2].map((x) => (
            <mesh key={x} position={[x, 0, 0]}>
              <sphereGeometry args={[0.06, 16, 8]} />
              <meshStandardMaterial {...GOLD} />
            </mesh>
          ))}
        </group>
      </group>
      <group position={[0, 0, 0]}>
        <Pan x={-1.2} swingRef={left} />
        <Pan x={1.2} swingRef={right} />
      </group>
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0.2, 6.2], fov: 38 }} dpr={[1, 1.75]} gl={{ alpha: true, antialias: true }}>
      <hemisphereLight args={["#ffffff", "#e8dcc0", 1.1]} />
      <directionalLight position={[3, 5, 4]} intensity={2.2} />
      <directionalLight position={[-4, 2, -2]} intensity={0.8} color="#ffe9c4" />
      <Float speed={1.2} rotationIntensity={0} floatIntensity={0.35}>
        <Scales />
      </Float>
      <ContactShadows position={[0, -2.25, 0]} opacity={0.25} scale={6} blur={2.6} far={3} color="#13213c" />
    </Canvas>
  );
}
