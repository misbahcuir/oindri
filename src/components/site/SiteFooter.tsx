import Link from "next/link";
import { person, sections } from "@/lib/content";

export default function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-6 py-16 md:grid-cols-[1.2fr_2fr] md:px-10">
        <div>
          <p className="font-serif text-3xl">{person.name}</p>
          <p className="mt-2 text-sm text-muted-foreground">{person.study}</p>
          <a href={person.facebook} className="draw mt-6 inline-block py-2 text-sm text-brass-soft" target="_blank" rel="noreferrer">
            Facebook
          </a>
        </div>
        <ul className="grid grid-cols-2 gap-x-8 gap-y-1 text-sm text-paper/70 sm:grid-cols-3">
          {sections.map((s) => (
            <li key={s.slug}>
              <Link href={`/${s.slug}`} className="draw inline-block py-2 hover:text-paper">
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto flex max-w-[1320px] flex-col gap-2 px-6 pb-10 text-xs text-muted-foreground md:flex-row md:justify-between md:px-10">
        <p>© 2026 {person.name}</p>
        <p>Photographs: Pexels contributors (sample images).</p>
      </div>
    </footer>
  );
}
