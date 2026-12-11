"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, MeshDistortMaterial, Sparkles } from "@react-three/drei";
import { useRef } from "react";
import type { Mesh } from "three";

function Blob() {
  const ref = useRef<Mesh>(null);
  useFrame(({ pointer }, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.15;
    ref.current.rotation.x += (pointer.y * 0.4 - ref.current.rotation.x) * 0.05;
    ref.current.position.x += (pointer.x * 0.4 - ref.current.position.x) * 0.05;
  });
  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={1.2}>
      <mesh ref={ref} scale={1.6}>
        <icosahedronGeometry args={[1, 64]} />
        <MeshDistortMaterial
          color="#8b5cf6"
          roughness={0.15}
          metalness={0.6}
          distort={0.38}
          speed={1.6}
        />
      </mesh>
    </Float>
  );
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 4, 4]} intensity={2} color="#c4b5fd" />
      <pointLight position={[-4, -2, 2]} intensity={30} color="#f0abfc" />
      <Blob />
      <Sparkles count={80} scale={8} size={2} speed={0.3} color="#c4b5fd" />
      <Environment preset="night" />
    </Canvas>
  );
}
