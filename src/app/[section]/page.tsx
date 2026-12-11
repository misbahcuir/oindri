import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Heading from "@/components/site/Heading";
import { BlockBody } from "@/components/site/Blocks";
import { bySlug, pages, person } from "@/lib/content";

export function generateStaticParams() {
  return pages.map((p) => ({ section: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[section]">) {
  const { section } = await params;
  const p = bySlug(section);
  return p ? { title: `${p.title} — ${person.name}`, description: p.intro } : { title: person.name };
}

// All params are known at build time, so a blocking navigation is fine here.
export const instant = false;

const wrap = "mx-auto w-full max-w-[1240px] px-6 md:px-10";

export default async function SectionPage({ params }: PageProps<"/[section]">) {
  const { section } = await params;
  const page = bySlug(section);
  if (!page) notFound();

  const i = pages.findIndex((p) => p.slug === page.slug);
  const next = pages[(i + 1) % pages.length];

  return (
    <main id="main">
      {/* header */}
      <section className="pt-32 pb-20 md:pt-40">
        <div className={`${wrap} grid items-center gap-12 md:grid-cols-[1.1fr_1fr] md:gap-16`}>
          <div>
            <Link href="/" className="group mb-8 inline-flex items-center gap-2 py-2 text-sm text-muted-foreground hover:text-ink">
              <span aria-hidden className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
              <span className="draw">Home</span>
            </Link>
            <Heading as="h1" text={page.title} className="text-[clamp(2.6rem,5.5vw,4.5rem)] font-bold leading-[1.02] tracking-tight" />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">{page.intro}</p>
          </div>
          <div className="zoom-frame relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src={page.image} alt={page.alt} fill priority sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* blocks */}
      {page.blocks.map((b, n) => (
        <section key={b.heading} className={`py-20 md:py-24 ${n % 2 === 0 ? "bg-mist" : "bg-white"}`}>
          <div className={`${wrap} grid gap-10 md:grid-cols-[0.8fr_1.4fr] md:gap-16`}>
            <Heading text={b.heading} className="text-[clamp(1.8rem,3.2vw,2.6rem)] font-semibold leading-tight tracking-tight" />
            <BlockBody block={b} />
          </div>
        </section>
      ))}

      {/* next */}
      <section className="border-t border-line py-20">
        <div className={wrap}>
          <Link href={`/${next.slug}`} className="group flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <span className="text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-tight tracking-tight">
              <span className="draw">{next.title}</span>
            </span>
            <span className="inline-flex items-center gap-2 text-sm font-medium text-teal">
              Next page
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
