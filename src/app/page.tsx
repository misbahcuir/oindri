import Image from "next/image";
import Link from "next/link";
import HeroBackdrop from "@/components/three/HeroBackdrop";
import BlurText from "@/components/reactbits/BlurText";
import Magnet from "@/components/reactbits/Magnet";
import { person, roles, sections } from "@/lib/content";

const wrap = "mx-auto w-full max-w-[1320px] px-6 md:px-10";
const eyebrow = "font-mono text-xs uppercase tracking-[0.25em] text-brass";

function MoreLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 py-2 text-sm text-brass-soft">
      <span className="draw">{children}</span>
      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
        →
      </span>
    </Link>
  );
}

export default function Home() {
  return (
    <main id="main">
      {/* ---------- HERO ---------- */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden pt-24 pb-14 md:items-center md:pb-0">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_35%,rgba(201,162,90,0.16),transparent_60%)]" />
        <HeroBackdrop />

        <div className={`${wrap} relative grid items-center gap-10 md:grid-cols-[1.25fr_1fr] md:gap-16`}>
          <div className="order-2 md:order-1">
            <p className={eyebrow}>{person.study}</p>
            <h1 aria-label="Oindrila Barua" className="mt-4 font-serif text-[clamp(3.4rem,9vw,8.5rem)] md:mt-6 leading-[0.9] tracking-tight">
              <BlurText text="Oindrila" animateBy="letters" direction="bottom" delay={60} trigger="load" />
              <span className="block italic text-brass-soft">
                <BlurText text="Barua" animateBy="letters" direction="bottom" delay={60} trigger="load" />
              </span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-paper/80 md:mt-8">
              Training to argue in court. Already at home on a stage. A law student who hosts, performs,
              writes and makes films.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4 md:mt-10">
              <Magnet padding={60} magnetStrength={4}>
                <Link href="/about" className="btn inline-flex h-12 items-center rounded-full bg-brass px-7 text-sm font-medium text-ink hover:bg-brass-soft">
                  Read her story
                </Link>
              </Magnet>
              <Link href="#contact" className="btn inline-flex h-12 items-center rounded-full border border-paper/25 px-7 text-sm hover:border-paper/60">
                Invite her to host
              </Link>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="zoom-frame relative aspect-[4/5] w-[44%] max-w-[460px] overflow-hidden rounded-[28px] md:mx-auto md:w-full">
              <Image
                src="/images/sample/portrait.jpg"
                alt="Portrait of Oindrila Barua"
                fill
                priority
                sizes="(min-width: 768px) 460px, 45vw"
                className="object-cover grayscale-[15%]"
              />
              <div aria-hidden className="absolute inset-0 rounded-[28px] ring-1 ring-inset ring-paper/10" />
            </div>
          </div>
        </div>
      </section>

      {/* ---------- ABOUT ---------- */}
      <section className="flex min-h-[100svh] items-center py-24">
        <div className={`${wrap} grid gap-12 md:grid-cols-[1fr_1.4fr] md:gap-20`}>
          <div className="zoom-frame relative aspect-[3/4] overflow-hidden rounded-[24px]">
            <Image src="/images/sample/writing.jpg" alt="Notebook and pen on a desk" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-center">
            <p className={eyebrow}>01 · About me</p>
            <h2 className="mt-6 font-serif text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.02]">
              A future lawyer from Chittagong, raised on stages.
            </h2>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-paper/85">
              She is in the fourth year of the LLB at the University of Chittagong and writing her thesis. Before law
              there was the drama club, the microphone and a childhood camera. She still keeps all three close.
            </p>
            <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
              {roles.map((r) => (
                <li key={r.title + r.org} className="bg-ink p-5">
                  <p className="text-sm font-medium">{r.title}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{r.org}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <MoreLink href="/about">Full biography</MoreLink>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- LAW & ACADEMIA ---------- */}
      <section className="flex min-h-[100svh] items-center bg-ink-2 py-24">
        <div className={wrap}>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className={eyebrow}>03 · Law &amp; academia</p>
              <h2 className="mt-6 max-w-3xl font-serif text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.02]">
                Moot court, research and the long road to the bar.
              </h2>
            </div>
            <MoreLink href="/law">Law &amp; academia</MoreLink>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {[
              { img: "gavel", href: "/law", tag: "Moot court", title: "Research Secretary, CU Moot Court Society" },
              { img: "library", href: "/research", tag: "Research", title: "Undergraduate thesis in progress" },
              { img: "scales", href: "/debate", tag: "Advocacy", title: "Debate, oratory and public argument" },
            ].map((c) => (
              <Link key={c.title} href={c.href} className="lift group block">
                <div className="zoom-frame relative aspect-[4/3] overflow-hidden rounded-[20px]">
                  <Image src={`/images/sample/${c.img}.jpg`} alt={c.tag} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">{c.tag}</p>
                <p className="mt-2 text-xl leading-snug"><span className="draw">{c.title}</span></p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- HOSTING (photo-led) ---------- */}
      <section className="relative flex min-h-[100svh] items-end overflow-hidden py-24">
        <Image src="/images/sample/mic.jpg" alt="A microphone on stage" fill sizes="100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/10" />
        <div className={`${wrap} relative`}>
          <p className={eyebrow}>05 · Anchoring &amp; hosting</p>
          <h2 className="mt-6 max-w-4xl font-serif text-[clamp(2.8rem,7vw,6.5rem)] leading-[0.95]">
            She holds the room <em className="text-brass-soft">so the evening can happen.</em>
          </h2>
          <p className="mt-8 max-w-lg text-lg leading-relaxed text-paper/80">
            University ceremonies, cultural nights, seminars and youth events, hosted in Bangla and English.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="#contact" className="btn inline-flex h-12 items-center rounded-full bg-paper px-7 text-sm font-medium text-ink hover:bg-brass-soft">
              Book her for an event
            </Link>
            <MoreLink href="/hosting">Past events</MoreLink>
          </div>
        </div>
      </section>

      {/* ---------- STAGE & SCREEN ---------- */}
      <section className="flex min-h-[100svh] items-center py-24">
        <div className={wrap}>
          <p className={eyebrow}>06 · 07 · Stage &amp; screen</p>
          <h2 className="mt-6 max-w-3xl font-serif text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.02]">
            She made her first film as a child, and never stopped performing.
          </h2>
          <div className="mt-14 grid gap-5 md:grid-cols-[1.4fr_1fr]">
            <Link href="/film" className="lift group block">
              <div className="zoom-frame relative aspect-[16/9] overflow-hidden rounded-[20px]">
                <Image src="/images/sample/film-set.jpg" alt="On a film set" fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover" />
              </div>
              <p className="mt-5 text-xl"><span className="draw">Film &amp; audiovisual arts</span></p>
              <p className="mt-1 text-sm text-muted-foreground">Filmmaking, direction and visual storytelling</p>
            </Link>
            <Link href="/performing" className="lift group block">
              <div className="zoom-frame relative aspect-[16/10] overflow-hidden rounded-[20px] md:aspect-auto md:h-[calc(100%-4.5rem)]">
                <Image src="/images/sample/theatre.jpg" alt="A theatre stage" fill sizes="(min-width: 768px) 42vw, 100vw" className="object-cover" />
              </div>
              <p className="mt-5 text-xl"><span className="draw">Performing arts</span></p>
              <p className="mt-1 text-sm text-muted-foreground">Recitation, acting and the drama club years</p>
            </Link>
          </div>
        </div>
      </section>

      {/* ---------- AWARDS (type moment) ---------- */}
      <section className="flex min-h-[100svh] items-center bg-oxblood/25 py-24">
        <div className={`${wrap} grid items-center gap-12 md:grid-cols-[1fr_1.2fr] md:gap-20`}>
          <div className="zoom-frame relative aspect-square overflow-hidden rounded-[24px]">
            <Image src="/images/sample/trophy.jpg" alt="A trophy" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
          </div>
          <div>
            <p className={eyebrow}>11 · Awards &amp; recognition</p>
            <blockquote className="mt-6 font-serif text-[clamp(2rem,4vw,3.6rem)] leading-[1.08]">
              “In class five I dreamed of bringing a trophy home for my school, and hearing it announced at
              assembly. <span className="text-brass-soft">I got to live that.</span>”
            </blockquote>
            <div className="mt-10">
              <MoreLink href="/awards">Awards &amp; recognition</MoreLink>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- ALL WORK INDEX ---------- */}
      <section id="work" className="flex min-h-[100svh] items-center py-24">
        <div className={wrap}>
          <p className={eyebrow}>Everything she does</p>
          <h2 className="mt-6 font-serif text-[clamp(2.4rem,5vw,4.5rem)] leading-[1.02]">Twelve parts of one practice.</h2>
          <ol className="mt-12 grid border-t border-border md:grid-cols-2 md:gap-x-16">
            {sections.map((s) => (
              <li key={s.slug} className="border-b border-border">
                <Link href={`/${s.slug}`} className="group flex items-baseline gap-5 py-5">
                  <span className="font-mono text-xs text-brass">{s.no}</span>
                  <span className="flex-1">
                    <span className="draw text-lg md:text-xl">{s.title}</span>
                    <span className="mt-1 block text-sm text-muted-foreground">{s.line}</span>
                  </span>
                  <span aria-hidden className="text-paper/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-brass">→</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- CONTACT ---------- */}
      <section id="contact" className="flex min-h-[80svh] items-center py-24">
        <div className={`${wrap} text-center`}>
          <p className={eyebrow}>Hosting, talks, collaborations</p>
          <h2 className="mx-auto mt-6 max-w-4xl font-serif text-[clamp(3rem,8vw,7.5rem)] leading-[0.95]">
            Have a stage? <em className="text-brass-soft">Let’s talk.</em>
          </h2>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <Magnet padding={60} magnetStrength={4}>
              <a href={`mailto:${person.email}`} className="btn inline-flex h-12 items-center rounded-full bg-brass px-8 text-sm font-medium text-ink hover:bg-brass-soft">
                Write an email
              </a>
            </Magnet>
            <a href={person.facebook} target="_blank" rel="noreferrer" className="btn inline-flex h-12 items-center rounded-full border border-paper/25 px-8 text-sm hover:border-paper/60">
              Message on Facebook
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
