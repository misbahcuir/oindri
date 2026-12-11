"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { person } from "@/lib/content";

const links = [
  { href: "/about", label: "About" },
  { href: "/law", label: "Law" },
  { href: "/hosting", label: "Hosting" },
  { href: "/film", label: "Film" },
  { href: "/#work", label: "All work" },
];

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-ink/85 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-[1320px] items-center justify-between px-6 md:px-10">
        <Link href="/" className="font-serif text-2xl leading-none tracking-tight" onClick={() => setOpen(false)}>
          {person.name}
        </Link>

        <ul className="hidden items-center gap-8 text-sm text-paper/75 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="draw py-1 hover:text-paper">
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/#contact"
              className="btn rounded-full border border-brass/60 px-4 py-2 text-brass-soft hover:bg-brass hover:text-ink"
            >
              Get in touch
            </Link>
          </li>
        </ul>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-6">
            <span className={`absolute left-0 h-px w-6 bg-paper transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-px w-6 bg-paper transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </nav>

      {open && (
        <div id="mobile-menu" className="h-[calc(100dvh-4rem)] bg-ink px-6 pt-8 md:hidden">
          <ul className="space-y-2">
            {[...links, { href: "/#contact", label: "Get in touch" }].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 font-serif text-4xl"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
