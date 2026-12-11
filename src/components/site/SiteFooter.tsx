import Link from "next/link";
import { pages, person } from "@/lib/content";

export default function SiteFooter() {
  return (
    <footer className="border-t border-line bg-mist">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-6 py-16 md:grid-cols-[1.1fr_2fr] md:px-10">
        <div>
          <p className="text-xl font-semibold tracking-tight">{person.name}</p>
          <p className="mt-2 text-sm text-muted-foreground">
            {person.study} · {person.university}
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6">
            <a href={`mailto:${person.email}`} className="draw inline-block py-2 text-sm font-medium text-teal">
              {person.email}
            </a>
            <a href={person.facebook} target="_blank" rel="noreferrer" className="draw inline-block py-2 text-sm font-medium text-teal">
              Facebook
            </a>
          </div>
        </div>
        <ul className="grid grid-cols-2 gap-x-8 sm:grid-cols-3">
          {pages.map((p) => (
            <li key={p.slug}>
              <Link href={`/${p.slug}`} className="draw inline-block py-2 text-sm text-ink-soft hover:text-ink">
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto flex max-w-[1240px] flex-col gap-2 px-6 pb-10 text-xs text-muted-foreground md:flex-row md:justify-between md:px-10">
        <p>© 2026 {person.name}</p>
        <p>Photographs: Pexels contributors (sample images).</p>
      </div>
    </footer>
  );
}
