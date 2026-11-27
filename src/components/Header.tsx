"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import ThreeNavCanvasWrapper from "./ThreeNavCanvasWrapper";

const links = [
  { href: "/", label: "Start" },
  { href: "/sortiment", label: "Sortiment" },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-500 relative overflow-hidden ${scrolled ? "bg-white/96 backdrop-blur-xl shadow-md border-b border-cream" : "bg-white/90 backdrop-blur-md"}`}>
      {/* Three.js subtle golden craft atmosphere background */}
      <ThreeNavCanvasWrapper scrolled={scrolled} />

      <nav className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 h-[70px] flex items-center justify-between gap-6">

        {/* Logo */}
        <Link href="/" className="shrink-0 flex items-center">
          <Logo className="w-36 sm:w-44 h-auto" />
        </Link>

        {/* Desktop nav */}
        <div className="hidden sm:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-xs font-bold uppercase tracking-[0.18em] transition-colors duration-200 relative py-1 ${
                pathname === link.href
                  ? "text-primary"
                  : "text-foreground/70 hover:text-primary"
              }`}
            >
              {link.label}
              {pathname === link.href && (
                <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-primary rounded-full" />
              )}
            </Link>
          ))}
        </div>

        {/* Actions: Theme Toggle + CTA + Hamburger */}
        <div className="flex items-center gap-3">
          {/* Dark/Light Mode Toggle Switch */}
          <ThemeToggle />

          <Link
            href="/kontakt"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-[11px] font-bold uppercase tracking-[0.15em] rounded-full hover:bg-primary-light transition-all duration-300 shadow-sm shadow-primary/20 hover:scale-105"
          >
            Besuchen
          </Link>

          <button
            className="sm:hidden p-2 rounded-xl hover:bg-cream transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menü"
          >
            <div className="flex flex-col gap-[5px] w-5">
              <span className={`block h-0.5 bg-primary rounded-full transition-all duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
              <span className={`block h-0.5 bg-primary rounded-full transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
              <span className={`block h-0.5 bg-primary rounded-full transition-all duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div className={`sm:hidden border-t border-cream/60 overflow-hidden transition-all duration-350 ${menuOpen ? "max-h-80" : "max-h-0"}`}>
        <div className="bg-white px-6 py-6 flex flex-col gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-[0.18em] transition-all ${
                pathname === link.href
                  ? "bg-primary-pale text-primary"
                  : "text-foreground/75 hover:bg-cream hover:text-primary"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/kontakt"
            onClick={() => setMenuOpen(false)}
            className="mt-3 px-4 py-3 bg-primary text-white text-xs font-bold uppercase tracking-[0.18em] rounded-xl text-center hover:bg-primary-light transition-colors"
          >
            Jetzt besuchen
          </Link>
        </div>
      </div>
    </header>
  );
}
