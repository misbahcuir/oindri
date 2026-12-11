import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import HeroBackdrop from "@/components/three/HeroBackdrop";
import Heading from "@/components/site/Heading";
import BlurText from "@/components/reactbits/BlurText";
import RotatingText from "@/components/reactbits/RotatingText";
import CountUp from "@/components/reactbits/CountUp";
import Magnet from "@/components/reactbits/Magnet";
import {
  awards,
  debate,
  education,
  lawWork,
  person,
  roles,
  sections,
  stage,
  stats,
} from "@/lib/content";

const wrap = "mx-auto w-full max-w-[1240px] px-6 md:px-10";
const eyebrow = "text-xs font-semibold uppercase tracking-[0.22em] text-gold";
const h2 = "mt-4 max-w-3xl text-[clamp(2rem,4.2vw,3.5rem)] font-semibold leading-[1.08] tracking-tight";

function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 py-2 text-sm font-medium text-navy">
      <span className="draw">{children}</span>
      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
    </Link>
  );
}

export default function Home() {
  return (
    <main id="main">
      {/* ---------- HERO ---------- */}
      <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-12">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_45%,#efe6d2_0%,transparent_55%)]" />
        <div className={`${wrap} relative grid items-center gap-6 md:grid-cols-[1.15fr_1fr]`}>
          <div>
            <p className={eyebrow}>
              {person.study} · {person.university}
            </p>
            <h1 aria-label={person.name} className="mt-5 text-[clamp(3rem,8vw,6.75rem)] font-bold leading-[0.95] tracking-[-0.03em]">
              <BlurText text={person.first} animateBy="letters" direction="bottom" delay={50} trigger="load" />
              <BlurText text={person.last} animateBy="letters" direction="bottom" delay={50} trigger="load" className="text-navy/35" />
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-xl font-medium md:text-2xl">
              <span className="text-muted-foreground">Future lawyer, and a</span>
              <Suspense fallback={<span className="rounded-lg bg-navy px-3 py-1 text-white">{person.roles[1]}</span>}>
                <RotatingText
                  texts={person.roles.slice(1)}
                  effect="slide"
                  rotationInterval={2600}
                  staggerDuration={0.02}
                  splitBy="characters"
                  className="overflow-hidden rounded-lg bg-navy px-3 py-1 text-white"
                />
              </Suspense>
            </div>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Fourth-year law student from {person.city}. National-level debater since school, stage anchor,
              reciter and performer, now training for the bar.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Magnet padding={50} magnetStrength={5}>
                <Link href="/about" className="btn inline-flex h-12 items-center rounded-full bg-navy px-7 text-sm font-semibold text-white hover:bg-navy-2">
                  Read her story
                </Link>
              </Magnet>
              <Link href="#contact" className="btn inline-flex h-12 items-center rounded-full border border-navy/20 px-7 text-sm font-semibold hover:border-navy/60">
                Invite her to speak or host
              </Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[300px] md:max-w-[520px]">
            <HeroBackdrop />
          </div>
        </div>
      </section>

      {/* ---------- STATS (React Bits CountUp) ---------- */}
      <section aria-label="In numbers" className="bg-navy py-14 text-white">
        <ul className={`${wrap} grid grid-cols-2 gap-y-10 md:grid-cols-4`}>
          {stats.map((s) => (
            <li key={s.label} className="border-l border-white/15 pl-5">
              <p className="text-5xl font-bold tracking-tight text-gold-soft md:text-6xl">
                <CountUp to={s.value} duration={1.6} trigger="view" />
                {s.suffix}
              </p>
              <p className="mt-2 max-w-[14rem] text-sm text-white/70">{s.label}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- ABOUT ---------- */}
      <section className="flex min-h-[100svh] items-center py-24">
        <div className={`${wrap} grid gap-12 md:grid-cols-[0.9fr_1.3fr] md:gap-20`}>
          <div className="zoom-frame relative aspect-[4/5] overflow-hidden rounded-3xl">
            <Image src="/images/sample/portrait.jpg" alt="Portrait of Oindrila Barua" fill sizes="(min-width: 768px) 38vw, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-center">
            <p className={eyebrow}>01 · About me</p>
            <Heading text="A debater who chose the law." className={h2} />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Oindrila grew up in Chattogram, speaking on stages from primary school onwards. Debate, extempore
              speech, recitation and acting carried her through school and college. Today she reads law at the
              University of Chittagong and is writing her undergraduate thesis.
            </p>
            <ol className="mt-10 divide-y divide-line border-y border-line">
              {education.map((e) => (
                <li key={e.stage} className="grid grid-cols-[6.5rem_1fr] gap-4 py-4">
                  <span className="text-sm text-muted-foreground">{e.stage}</span>
                  <span>
                    <span className="block font-semibold">{e.place}</span>
                    <span className="block text-sm text-muted-foreground">{e.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-6">
              <MoreLink href="/about">Full biography</MoreLink>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- LAW & ACADEMIA ---------- */}
      <section className="flex min-h-[100svh] items-center bg-paper-2 py-24">
        <div className={wrap}>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className={eyebrow}>03 · Law &amp; academia</p>
              <Heading text="Moot court, research and the road to the bar." className={h2} />
            </div>
            <MoreLink href="/law">Law &amp; academia</MoreLink>
          </div>

          <ul className="mt-10 flex flex-wrap gap-2">
            {roles.map((r) => (
              <li key={r.title + r.org} className="rounded-full border border-line bg-paper px-4 py-2 text-sm">
                <span className="font-semibold">{r.title}</span>
                <span className="text-muted-foreground"> · {r.org}</span>
              </li>
            ))}
          </ul>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {lawWork.map((c, i) => (
              <Link key={c.title} href={c.href} className="lift group block rounded-3xl bg-paper p-3">
                <div className="zoom-frame relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image src={`/images/sample/${["gavel", "scales", "library"][i]}.jpg`} alt={c.tag} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
                </div>
                <div className="p-3 pt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">{c.tag}</p>
                  <p className="mt-2 text-lg font-semibold leading-snug"><span className="draw">{c.title}</span></p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- DEBATE & ORATORY ---------- */}
      <section className="flex min-h-[100svh] items-center py-24">
        <div className={`${wrap} grid gap-12 md:grid-cols-[1fr_1.15fr] md:gap-20`}>
          <div className="flex flex-col">
            <p className={eyebrow}>04 · Debate &amp; oratory</p>
            <Heading text="Arguing in public since school." className={h2} />
            <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
              From Prothom Alo&apos;s school debate festival to the national round of the UNICEF Generation
              Parliament, debate is where she learned to build a case.
            </p>
            <div className="zoom-frame relative mt-10 hidden aspect-[4/3] overflow-hidden rounded-3xl md:block">
              <Image src="/images/sample/speaking.jpg" alt="Speaking with a microphone" fill sizes="40vw" className="object-cover" />
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <ol className="divide-y divide-line border-y border-line">
              {debate.map((d) => (
                <li key={d.title + d.org} className="grid grid-cols-[3.5rem_1fr] gap-4 py-5">
                  <span className="pt-0.5 font-mono text-sm text-gold">{d.year}</span>
                  <span>
                    <span className="block font-semibold">{d.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{d.org}</span>
                  </span>
                </li>
              ))}
            </ol>
            <div className="mt-6">
              <MoreLink href="/debate">Debate &amp; oratory</MoreLink>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- STAGE: HOSTING & PERFORMING ---------- */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden py-24 text-white">
        <Image src="/images/sample/mic.jpg" alt="A microphone on stage" fill sizes="100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy via-navy/75 to-navy/20" />
        <div className={`${wrap} relative`}>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-soft">05 · 06 · Anchoring, hosting &amp; performing</p>
          <h2 className="mt-4 max-w-3xl text-[clamp(2.2rem,5vw,4.25rem)] font-semibold leading-[1.05] tracking-tight">
            Comfortable with a microphone, a script or a poem.
          </h2>
          <ul className="mt-10 grid max-w-4xl gap-px overflow-hidden rounded-2xl bg-white/15 sm:grid-cols-2">
            {stage.map((s) => (
              <li key={s.title} className="bg-navy/70 p-5 backdrop-blur">
                <p className="font-semibold">{s.title}</p>
                <p className="mt-1 text-sm text-white/70">{s.note}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#contact" className="btn inline-flex h-12 items-center rounded-full bg-white px-7 text-sm font-semibold text-navy hover:bg-gold-soft">
              Book her for an event
            </Link>
            <Link href="/hosting" className="group inline-flex h-12 items-center gap-2 px-2 text-sm font-medium">
              <span className="draw">Anchoring &amp; hosting</span>
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- AWARDS ---------- */}
      <section className="flex min-h-[100svh] items-center bg-paper-2 py-24">
        <div className={`${wrap} grid gap-12 md:grid-cols-[1fr_1.2fr] md:gap-20`}>
          <div className="flex flex-col justify-center">
            <p className={eyebrow}>11 · Awards &amp; recognition</p>
            <Heading text="Twenty-eight certificates, one childhood dream." className={h2} />
            <blockquote className="mt-8 border-l-2 border-gold pl-5 text-lg leading-relaxed text-navy/80">
              In class five she dreamed of winning a trophy for her school and hearing it announced at
              assembly. She did.
            </blockquote>
            <div className="mt-8">
              <MoreLink href="/awards">All awards</MoreLink>
            </div>
          </div>
          <ol className="grid gap-3 self-center sm:grid-cols-2">
            {awards.map((a) => (
              <li key={a.title + a.org} className="lift rounded-2xl border border-line bg-paper p-5">
                <p className="font-mono text-xs text-gold">{a.year}</p>
                <p className="mt-2 font-semibold leading-snug">{a.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{a.org}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- ALL SECTIONS ---------- */}
      <section id="work" className="flex min-h-[100svh] items-center py-24">
        <div className={wrap}>
          <p className={eyebrow}>Everything she does</p>
          <Heading text="Twelve parts of one practice." className={h2} />
          <ol className="mt-12 grid border-t border-line md:grid-cols-2 md:gap-x-16">
            {sections.map((s) => (
              <li key={s.slug} className="border-b border-line">
                <Link href={`/${s.slug}`} className="group flex items-baseline gap-5 py-5">
                  <span className="font-mono text-xs text-gold">{s.no}</span>
                  <span className="flex-1">
                    <span className="draw text-lg font-semibold">{s.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{s.line}</span>
                  </span>
                  <span aria-hidden className="text-navy/30 transition-all duration-300 group-hover:translate-x-1 group-hover:text-gold">→</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- CONTACT ---------- */}
      <section id="contact" className="flex min-h-[70svh] items-center bg-navy py-24 text-white">
        <div className={`${wrap} text-center`}>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-soft">Hosting, talks, debate, collaborations</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-[clamp(2.4rem,6vw,5rem)] font-bold leading-[1.02] tracking-tight">
            Have an event or a question? Write to her.
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Magnet padding={50} magnetStrength={5}>
              <a href={`mailto:${person.email}`} className="btn inline-flex h-12 items-center rounded-full bg-white px-8 text-sm font-semibold text-navy hover:bg-gold-soft">
                {person.email}
              </a>
            </Magnet>
            <a href={person.facebook} target="_blank" rel="noreferrer" className="btn inline-flex h-12 items-center rounded-full border border-white/30 px-8 text-sm font-semibold hover:border-white/70">
              Message on Facebook
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
