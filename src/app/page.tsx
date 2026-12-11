"use client";

import dynamic from "next/dynamic";
import Aurora from "@/components/reactbits/Aurora";
import BlurText from "@/components/reactbits/BlurText";
import ShinyText from "@/components/reactbits/ShinyText";
import Magnet from "@/components/reactbits/Magnet";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), { ssr: false });

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-60">
        <Aurora colorStops={["#4c1d95", "#8b5cf6", "#f0abfc"]} amplitude={1} blend={0.5} speed={0.6} />
      </div>

      <div className="absolute inset-0">
        <HeroScene />
      </div>

      <section className="relative z-10 flex min-h-screen flex-col items-center justify-end px-6 pb-24 text-center pointer-events-none">
        <ShinyText
          text="Personal website — coming soon"
          color="#a1a1aa"
          shineColor="#ffffff"
          speed={3}
          className="mb-4 text-sm uppercase tracking-[0.3em]"
        />
        <BlurText
          text="OINDRI"
          animateBy="letters"
          direction="top"
          delay={120}
          className="text-7xl font-semibold tracking-tight md:text-9xl"
        />
        <div className="pointer-events-auto mt-10">
          <Magnet padding={80} magnetStrength={3}>
            <a
              href="#"
              className="rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground shadow-[0_0_40px_-5px_var(--brand)] transition hover:brightness-110"
            >
              Say hello
            </a>
          </Magnet>
        </div>
      </section>
    </main>
  );
}
