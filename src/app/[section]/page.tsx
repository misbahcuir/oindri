import Link from "next/link";
import { notFound } from "next/navigation";
import { bySlug, sections } from "@/lib/content";

export function generateStaticParams() {
  return sections.map((s) => ({ section: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[section]">) {
  const { section } = await params;
  const s = bySlug(section);
  return { title: s ? `${s.title} — Oindrila Barua` : "Oindrila Barua" };
}

// All params are known at build time, so a blocking navigation is fine here.
export const instant = false;

// Each section gets its own full page later; for now this is a simple shell.
export default async function SectionPage({ params }: PageProps<"/[section]">) {
  const { section } = await params;
  const s = bySlug(section);
  if (!s) notFound();

  return (
    <main id="main" className="mx-auto flex min-h-[80svh] w-full max-w-[1320px] flex-col justify-center px-6 pt-32 pb-24 md:px-10">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">{s.no}</p>
      <h1 className="mt-5 text-[clamp(2.6rem,6vw,5rem)] font-bold leading-[1] tracking-tight">{s.title}</h1>
      <p className="mt-6 max-w-xl text-lg text-muted-foreground">{s.line}</p>
      <Link href="/#work" className="draw mt-12 self-start py-2 text-sm font-medium text-navy">← All sections</Link>
    </main>
  );
}
