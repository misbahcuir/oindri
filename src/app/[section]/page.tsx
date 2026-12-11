import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import Heading from "@/components/site/Heading";
import { BlockBody } from "@/components/site/Blocks";
import { bySlug, groupBySlug, menu, person, sectionHref } from "@/lib/content";

// One page per menu group; its sections sit inside it.
export function generateStaticParams() {
  return menu.map((g) => ({ section: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[section]">) {
  const { section } = await params;
  const g = groupBySlug(section);
  return g ? { title: `${g.label} — ${person.name}`, description: g.line } : { title: person.name };
}

// All params are known at build time, so a blocking navigation is fine here.
export const instant = false;

const wrap = "mx-auto w-full max-w-[1240px] px-6 md:px-10";

export default async function GroupPage({ params }: PageProps<"/[section]">) {
  const { section } = await params;
  const group = groupBySlug(section);
  if (!group) {
    // old single-section addresses (/debate, /film …) land on their group page
    if (bySlug(section)) redirect(sectionHref(section));
    notFound();
  }

  const parts = group.slugs.map((s) => bySlug(s)!);
  const i = menu.findIndex((g) => g.slug === group.slug);
  const next = menu[(i + 1) % menu.length];

  return (
    <main id="main">
      {/* header */}
      <section className="pt-32 pb-14 md:pt-40 md:pb-16">
        <div className={wrap}>
          <Heading as="h1" text={group.label} className="text-[clamp(2.8rem,7vw,5.5rem)] font-bold leading-[1.12] tracking-tight" />
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">{group.line}</p>
          {parts.length > 1 && (
            <ul className="mt-8 flex flex-wrap gap-2">
              {parts.map((p) => (
                <li key={p.slug}>
                  <a href={`#${p.slug}`} className="btn inline-flex h-11 items-center rounded-full border border-line px-5 text-sm font-medium hover:border-teal hover:text-teal">
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* one section per original category */}
      {parts.map((p, n) => (
        <section key={p.slug} id={p.slug} className={`scroll-mt-16 py-20 md:py-24 ${n % 2 === 0 ? "bg-mist" : "bg-white"}`}>
          <div className={wrap}>
            <div className="grid items-center gap-10 md:grid-cols-[1.1fr_1fr] md:gap-16">
              <div className={n % 2 ? "md:order-2" : ""}>
                <Heading text={p.title} className="text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-tight tracking-tight" />
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{p.intro}</p>
              </div>
              <div className={`zoom-frame relative aspect-[4/3] overflow-hidden rounded-3xl ${n % 2 ? "md:order-1" : ""}`}>
                <Image src={p.image} alt={p.alt} fill priority={n === 0} sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
              </div>
            </div>

            <div className="mt-16 space-y-14">
              {p.blocks.map((b) => (
                <div key={b.heading} className="grid gap-6 md:grid-cols-[0.8fr_1.4fr] md:gap-16">
                  <h3 className="text-xl font-semibold tracking-tight md:text-2xl">{b.heading}</h3>
                  <BlockBody block={b} />
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* next group */}
      <section className="border-t border-line py-20">
        <div className={wrap}>
          <Link href={`/${next.slug}`} className="group flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <span className="text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-tight tracking-tight">
              <span className="draw">{next.label}</span>
            </span>
            <span className="inline-flex items-center gap-2 text-sm font-medium text-teal">
              Next
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
