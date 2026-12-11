"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { bySlug, menu, person } from "@/lib/content";

const groups = menu.map((g) => ({
  label: g.label,
  links: g.slugs.map((s) => ({ href: `/${s}`, label: bySlug(s)!.title })),
}));

const ease = [0.22, 1, 0.36, 1] as const;
const item = {
  hide: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock page scroll and allow Escape while the phone menu is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled && !open ? "border-b border-line bg-white/90 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="relative z-10 mx-auto flex h-16 max-w-[1320px] items-center justify-between px-6 md:px-10">
        <Link href="/" className="text-lg font-semibold tracking-tight" onClick={close}>
          {person.name}
        </Link>

        {/* desktop: six groups, each opens a small panel of its pages */}
        <ul className="hidden items-center gap-1 text-sm text-ink-soft lg:flex">
          {groups.map((g) =>
            g.links.length === 1 ? (
              <li key={g.label}>
                <Link href={g.links[0].href} className="block rounded-full px-3 py-2 hover:bg-mist hover:text-ink">
                  {g.label}
                </Link>
              </li>
            ) : (
              <li key={g.label} className="group relative">
                <button
                  type="button"
                  aria-haspopup="true"
                  className="flex items-center gap-1 rounded-full px-3 py-2 hover:bg-mist hover:text-ink group-focus-within:bg-mist group-focus-within:text-ink"
                >
                  {g.label}
                  <svg aria-hidden width="10" height="10" viewBox="0 0 10 10" className="transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180">
                    <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </button>
                <div className="invisible absolute left-1/2 top-full -translate-x-1/2 translate-y-1 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  <ul className="w-64 rounded-2xl border border-line bg-white p-2 shadow-[0_20px_40px_-20px_rgb(14_31_34/0.25)]">
                    {g.links.map((l) => (
                      <li key={l.href}>
                        <Link href={l.href} className="block rounded-xl px-3 py-2.5 text-ink hover:bg-mist hover:text-teal">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            )
          )}
          <li className="ml-3">
            <Link href="/#contact" className="btn block rounded-full bg-teal px-4 py-2 font-medium text-white hover:bg-teal-deep">
              Contact
            </Link>
          </li>
        </ul>

        {/* phone and tablet menu button */}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center lg:hidden"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="relative block h-3 w-6">
            <span className={`absolute left-0 h-[1.5px] w-6 bg-ink transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-[1.5px] w-6 bg-ink transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </nav>

      {/* full-screen animated menu: opens as a circle from the button, items rise in one by one */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            key="menu"
            className="fixed inset-0 overflow-y-auto bg-white lg:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 2.75rem) 2rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.75rem) 2rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.75rem) 2rem)" }}
            transition={{ duration: 0.6, ease }}
          >
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,#d9f0ec_0%,transparent_60%)]" />
            <motion.ul
              className="relative flex min-h-full flex-col items-center justify-center gap-6 px-6 py-24 text-center"
              initial="hide"
              animate="show"
              exit="hide"
              variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } }, hide: {} }}
            >
              {groups.map((g) => (
                <motion.li key={g.label} variants={item}>
                  {g.links.length === 1 ? (
                    <Link
                      href={g.links[0].href}
                      onClick={close}
                      className={`text-3xl font-semibold tracking-tight ${pathname === g.links[0].href ? "text-teal" : ""}`}
                    >
                      {g.label}
                    </Link>
                  ) : (
                    <>
                      <p className="text-3xl font-semibold tracking-tight">{g.label}</p>
                      <div className="mt-1 flex flex-wrap justify-center gap-x-4">
                        {g.links.map((l) => (
                          <Link
                            key={l.href}
                            href={l.href}
                            onClick={close}
                            className={`py-1.5 text-sm ${pathname === l.href ? "font-semibold text-teal" : "text-ink-soft hover:text-teal"}`}
                          >
                            {l.label}
                          </Link>
                        ))}
                      </div>
                    </>
                  )}
                </motion.li>
              ))}
              <motion.li variants={item} className="mt-2">
                <Link href="/#contact" onClick={close} className="btn inline-flex h-12 items-center rounded-full bg-teal px-8 text-sm font-semibold text-white">
                  Contact
                </Link>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
