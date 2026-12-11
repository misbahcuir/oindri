import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import HeroBackdrop from "@/components/three/HeroBackdrop";
import Heading from "@/components/site/Heading";
import BlurText from "@/components/reactbits/BlurText";
import RotatingText from "@/components/reactbits/RotatingText";
import CountUp from "@/components/reactbits/CountUp";
import Magnet from "@/components/reactbits/Magnet";
import { featured, menu, person, stats, topAwards } from "@/lib/content";

const wrap = "mx-auto w-full max-w-[1240px] px-6 md:px-10";
const h2 = "max-w-3xl text-[clamp(2rem,4.2vw,3.4rem)] font-semibold leading-[1.08] tracking-tight";

function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 py-2 text-sm font-semibold text-teal">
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
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_78%_45%,#d9f0ec_0%,transparent_55%)]" />
        <div className={`${wrap} relative grid items-center gap-6 md:grid-cols-[1.15fr_1fr]`}>
          <div>
            <h1 aria-label={person.name} className="flex flex-nowrap gap-x-[0.24em] whitespace-nowrap text-[10.4vw] font-bold leading-[0.95] tracking-[-0.03em] md:block md:text-[clamp(3rem,8vw,6.5rem)]">
              <BlurText text={person.first} animateBy="letters" direction="bottom" delay={50} trigger="load" />
              <BlurText text={person.last} animateBy="letters" direction="bottom" delay={50} trigger="load" className="text-teal" />
            </h1>
            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-xl font-medium md:text-2xl">
              <span className="text-muted-foreground">Law student, and a</span>
              <Suspense fallback={<span className="rounded-lg bg-teal px-3 py-1 text-white">{person.roles[0]}</span>}>
                <RotatingText
                  texts={person.roles}
                  effect="slide"
                  rotationInterval={2600}
                  staggerDuration={0.02}
                  splitBy="characters"
                  className="overflow-hidden rounded-lg bg-teal px-3 py-1 text-white"
                />
              </Suspense>
            </div>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              {person.study} at the {person.university}. Debater, stage anchor and performer from {person.city}.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Magnet padding={50} magnetStrength={5}>
                <Link href="/about" className="btn inline-flex h-12 items-center rounded-full bg-teal px-7 text-sm font-semibold text-white hover:bg-teal-deep">
                  Read her story
                </Link>
              </Magnet>
              <Link href="#contact" className="btn inline-flex h-12 items-center rounded-full border border-ink/15 px-7 text-sm font-semibold hover:border-teal hover:text-teal">
                Invite her to speak or host
              </Link>
            </div>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[300px] md:max-w-[520px]">
            <HeroBackdrop />
          </div>
        </div>
      </section>

      {/* ---------- ABOUT + NUMBERS ---------- */}
      <section className="flex min-h-[100svh] items-center bg-mist py-24">
        <div className={`${wrap} grid items-center gap-12 md:grid-cols-[0.85fr_1.3fr] md:gap-20`}>
          <div className="zoom-frame relative aspect-[4/5] overflow-hidden rounded-3xl">
            <Image src="/images/sample/portrait.jpg" alt="Portrait of Oindrila Barua" fill sizes="(min-width: 768px) 36vw, 100vw" className="object-cover" />
          </div>
          <div>
            <Heading text="A debater who chose the law." className={h2} />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              She has been speaking on stages since primary school. Debate, recitation and acting carried her
              through Dr. Khastagir Government Girls&apos; High School and Chittagong College. Today she reads law
              and is writing her undergraduate thesis.
            </p>
            <ul className="mt-10 grid grid-cols-3 gap-6 border-t border-line pt-8">
              {stats.map((s) => (
                <li key={s.label}>
                  <p className="text-4xl font-bold tracking-tight text-teal md:text-5xl">
                    <CountUp to={s.value} duration={1.6} trigger="view" />
                  </p>
                  <p className="mt-2 text-sm leading-snug text-muted-foreground">{s.label}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <MoreLink href="/about">About her</MoreLink>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- FEATURED: LAW, DEBATE, HOSTING ---------- */}
      <section className="flex min-h-[100svh] items-center py-24">
        <div className={wrap}>
          <Heading text="The courtroom, the podium and the stage." className={h2} />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {featured.map((f) => (
              <Link key={f.slug} href={`/${f.slug}`} className="lift group block">
                <div className="zoom-frame relative aspect-[4/3] md:aspect-[5/6] overflow-hidden rounded-3xl">
                  <Image src={f.image} alt={f.title} fill sizes="(min-width: 768px) 30vw, 100vw" className="object-cover" />
                </div>
                <p className="mt-5 text-xl font-semibold">
                  <span className="draw">{f.title}</span>
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- AWARDS ---------- */}
      <section className="flex min-h-[100svh] items-center bg-mist py-24">
        <div className={`${wrap} grid items-center gap-12 md:grid-cols-[1.2fr_1fr] md:gap-20`}>
          <div className="zoom-frame relative aspect-[4/3] overflow-hidden rounded-3xl md:order-2">
            <Image src="/images/sample/awards-stage.jpg" alt="An awards stage under spotlights" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="md:order-1">
            <Heading text="Twenty-eight certificates, one childhood dream." className={h2} />
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              In class five she dreamed of winning a trophy for her school and hearing it announced at assembly.
              She did, and kept going.
            </p>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {topAwards.map((a) => (
                <li key={a.title} className="grid grid-cols-[4rem_1fr] gap-4 py-4">
                  <span className="text-sm font-semibold text-teal">{a.year}</span>
                  <span>
                    <span className="block font-semibold">{a.title}</span>
                    <span className="block text-sm text-muted-foreground">{a.meta}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <MoreLink href="/awards">All awards</MoreLink>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- EXPLORE ALL PAGES ---------- */}
      <section className="flex min-h-[80svh] items-center py-24">
        <div className={wrap}>
          <Heading text="Explore her work." className={h2} />
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {menu.map((p) => (
              <li key={p.slug}>
                <Link href={`/${p.slug}`} className="lift group flex h-full items-center justify-between gap-4 rounded-2xl border border-line p-5 hover:border-teal">
                  <span>
                    <span className="block text-lg font-semibold">{p.label}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{p.line}</span>
                  </span>
                  <span aria-hidden className="text-teal transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- CONTACT ---------- */}
      <section id="contact" className="flex min-h-[70svh] items-center bg-teal py-24 text-white">
        <div className={`${wrap} text-center`}>
          <h2 className="mx-auto max-w-3xl text-[clamp(2.4rem,6vw,4.75rem)] font-bold leading-[1.04] tracking-tight">
            Hosting, a talk or a debate? Write to her.
          </h2>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Magnet padding={50} magnetStrength={5}>
              <a href={`mailto:${person.email}`} className="btn inline-flex h-12 items-center rounded-full bg-white px-8 text-sm font-semibold text-teal-deep hover:bg-teal-soft">
                {person.email}
              </a>
            </Magnet>
            <a href={person.facebook} target="_blank" rel="noreferrer" className="btn inline-flex h-12 items-center rounded-full border border-white/40 px-8 text-sm font-semibold hover:border-white">
              Message on Facebook
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
