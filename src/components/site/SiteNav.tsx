"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { menu, person } from "@/lib/content";

const links = menu.map((g) => ({ href: `/${g.slug}`, label: g.label }));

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

        {/* desktop: the six group pages */}
        <ul className="hidden items-center gap-1 text-sm text-ink-soft lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className={`block rounded-full px-3 py-2 hover:bg-mist hover:text-ink ${pathname === l.href ? "font-medium text-teal" : ""}`}
              >
                {l.label}
              </Link>
            </li>
          ))}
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
              {links.map((l) => (
                <motion.li key={l.href} variants={item}>
                  <Link
                    href={l.href}
                    onClick={close}
                    className={`block py-1 text-4xl font-semibold tracking-tight ${pathname === l.href ? "text-teal" : "hover:text-teal"}`}
                  >
                    {l.label}
                  </Link>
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
