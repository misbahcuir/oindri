"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/* ---------- dimensions ---------- */
const PIVOT_Y = 2.05; // beam pivot height
const ARM = 1.25; // half beam length
const DROP = 1.15; // ring to pan
const PAN_R = 0.5;

/* ---------- materials (built once) ---------- */
function useMaterials() {
  return useMemo(
    () => ({
      gold: new THREE.MeshPhysicalMaterial({
        color: "#d2a04a",
        metalness: 1,
        roughness: 0.2,
        clearcoat: 0.4,
        clearcoatRoughness: 0.2,
      }),
      goldMatte: new THREE.MeshPhysicalMaterial({ color: "#b98c3e", metalness: 1, roughness: 0.32 }),
      navy: new THREE.MeshPhysicalMaterial({
        color: "#0b4f4a",
        metalness: 0.1,
        roughness: 0.25,
        clearcoat: 1,
        clearcoatRoughness: 0.08,
      }),
    }),
    []
  );
}

/* ---------- lathe profiles ---------- */
const v = (x: number, y: number) => new THREE.Vector2(x, y);

const baseProfile = [
  v(0, 0), v(0.95, 0), v(0.95, 0.08), v(0.9, 0.12), v(0.78, 0.14), v(0.78, 0.22),
  v(0.62, 0.26), v(0.55, 0.34), v(0, 0.34),
];
const columnProfile = [
  v(0, 0), v(0.2, 0), v(0.2, 0.06), v(0.13, 0.12), v(0.085, 0.3), v(0.07, 1.2),
  v(0.065, 1.45), v(0.12, 1.5), v(0.12, 1.56), v(0.06, 1.6), v(0.055, 1.62), v(0, 1.62),
];
const panProfile = [
  v(0, -0.12), v(0.18, -0.115), v(0.34, -0.09), v(0.44, -0.04), v(PAN_R, 0.02),
  v(PAN_R + 0.02, 0.03), v(PAN_R + 0.02, 0.045), v(PAN_R - 0.01, 0.04), v(0.42, -0.02),
  v(0.32, -0.07), v(0.17, -0.095), v(0, -0.1),
];

/* ---------- one hanging pan: ring, three cords, dish ---------- */
function Pan({ mats }: { mats: ReturnType<typeof useMaterials> }) {
  const cords = useMemo(() => {
    return [0, 1, 2].map((i) => {
      const a = (i / 3) * Math.PI * 2 + Math.PI / 6;
      const end = new THREE.Vector3(Math.cos(a) * (PAN_R - 0.03), -DROP, Math.sin(a) * (PAN_R - 0.03));
      const start = new THREE.Vector3(0, -0.05, 0);
      return new THREE.TubeGeometry(new THREE.LineCurve3(start, end), 1, 0.012, 8, false);
    });
  }, []);
  const dish = useMemo(() => new THREE.LatheGeometry(panProfile, 64), []);

  return (
    <group>
      <mesh material={mats.gold}>
        <torusGeometry args={[0.05, 0.014, 12, 32]} />
      </mesh>
      {cords.map((g, i) => (
        <mesh key={i} geometry={g} material={mats.goldMatte} />
      ))}
      <mesh geometry={dish} material={mats.gold} position={[0, -DROP, 0]} />
    </group>
  );
}

function Scales() {
  const mats = useMaterials();
  const root = useRef<THREE.Group>(null);
  const beam = useRef<THREE.Group>(null);
  const left = useRef<THREE.Group>(null);
  const right = useRef<THREE.Group>(null);

  const base = useMemo(() => new THREE.LatheGeometry(baseProfile, 96), []);
  const column = useMemo(() => new THREE.LatheGeometry(columnProfile, 64), []);
  const beamGeo = useMemo(() => {
    // a gently arched beam, thicker at the centre
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-ARM, -0.05, 0),
      new THREE.Vector3(-ARM * 0.5, 0.04, 0),
      new THREE.Vector3(0, 0.07, 0),
      new THREE.Vector3(ARM * 0.5, 0.04, 0),
      new THREE.Vector3(ARM, -0.05, 0),
    ]);
    return new THREE.TubeGeometry(curve, 96, 0.03, 16, false);
  }, []);

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime();
    const tilt = Math.sin(t * 0.55) * 0.05 + pointer.x * 0.04;
    if (beam.current) beam.current.rotation.z = tilt;
    const c = Math.cos(tilt) * ARM;
    const s = Math.sin(tilt) * ARM;
    if (left.current) left.current.position.set(-c, PIVOT_Y - s - 0.05, 0);
    if (right.current) right.current.position.set(c, PIVOT_Y + s - 0.05, 0);
    if (root.current) {
      root.current.rotation.y = Math.sin(t * 0.18) * 0.45 + pointer.x * 0.15;
      root.current.rotation.x = -pointer.y * 0.04;
    }
  });

  return (
    <group ref={root} position={[0, -1.25, 0]}>
      <mesh geometry={base} material={mats.navy} />
      <mesh material={mats.gold} position={[0, 0.34, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.56, 0.018, 12, 96]} />
      </mesh>
      <mesh geometry={column} material={mats.gold} position={[0, 0.34, 0]} />
      {/* pivot: small sphere and finial */}
      <mesh material={mats.gold} position={[0, PIVOT_Y, 0]}>
        <sphereGeometry args={[0.075, 32, 16]} />
      </mesh>
      <mesh material={mats.gold} position={[0, PIVOT_Y + 0.18, 0]}>
        <coneGeometry args={[0.035, 0.22, 24]} />
      </mesh>
      <group ref={beam} position={[0, PIVOT_Y, 0]}>
        <mesh geometry={beamGeo} material={mats.gold} />
        {[-ARM, ARM].map((x) => (
          <mesh key={x} material={mats.gold} position={[x, -0.05, 0]}>
            <sphereGeometry args={[0.045, 24, 12]} />
          </mesh>
        ))}
      </group>
      <group ref={left}>
        <Pan mats={mats} />
      </group>
      <group ref={right}>
        <Pan mats={mats} />
      </group>
    </group>
  );
}

export default function HeroScene({ active = true }: { active?: boolean }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      camera={{ position: [0, 0.9, 6.4], fov: 34 }}
      dpr={[1, 2]}
      gl={{ alpha: true, antialias: true, toneMapping: THREE.ACESFilmicToneMapping }}
      onCreated={({ camera }) => camera.lookAt(0, 0.05, 0)}
    >
      <ambientLight intensity={0.25} />
      <directionalLight position={[3, 6, 4]} intensity={1.2} />
      <Scales />
      <ContactShadows position={[0, -1.26, 0]} opacity={0.3} scale={3.6} blur={2.8} far={1.6} color="#0b4f4a" />
      {/* Studio reflections built locally (no network): soft panels around the object */}
      <Environment resolution={256}>
        <color attach="background" args={["#5a5046"]} />
        <Lightformer form="rect" intensity={4} position={[0, 5, -2]} scale={[10, 1.5, 1]} />
        <Lightformer form="rect" intensity={3} position={[-5, 1, 1]} rotation-y={Math.PI / 2} scale={[4, 1.2, 1]} />
        <Lightformer form="rect" intensity={2.5} position={[5, 2, 1]} rotation-y={-Math.PI / 2} scale={[4, 1.2, 1]} color="#ffe6bd" />
        <Lightformer form="ring" intensity={1.5} position={[2, 1, 5]} scale={1.5} />
      </Environment>
    </Canvas>
  );
}
