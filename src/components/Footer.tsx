"use client";

import Link from "next/link";
import Logo from "./Logo";

// Präzise SVG-Icons nach Impeccable Standards (100% konsistente Strichstärken & saubere Pfade)
const socialLinks = [
  {
    name: "Instagram",
    href: "https://instagram.com",
    label: "Folge uns auf Instagram für tägliche Backstuben-Einblicke",
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    name: "TikTok",
    href: "https://tiktok.com",
    label: "Folge uns auf TikTok für Back-Videos & Rezepte",
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 2.89 3.5 2.76 1.4-.04 2.66-.88 3.19-2.14.28-.62.37-1.3.36-1.98.02-4.99.01-9.98.02-14.97z" />
      </svg>
    ),
  },
  {
    name: "X",
    href: "https://x.com",
    label: "Folge uns auf X für Tagesangebote & News",
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://facebook.com",
    label: "Besuche unsere Bäckerladen Facebook-Seite",
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-dark text-white relative overflow-hidden selection:bg-primary-light selection:text-white border-t border-white/10">
      {/* Subtile Bäckerei-Glow Aura im Hintergrund */}
      <div className="absolute top-0 left-1/4 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-primary-light/5 rounded-full blur-[100px] pointer-events-none" />

      {/* ── OBERER BEREICH: Newsletter & Bäckerei-Versprechen ── */}
      <div className="border-b border-white/8">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center md:text-left">
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary-light">
              Täglich ofenfrisch informiert
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold mt-1 text-white">
              Der Duft von frischem Brot direkt im Postfach
            </h3>
            <p className="text-white/60 text-xs sm:text-sm mt-2 leading-relaxed">
              Erfahren Sie als Erste von saisonalen Spezialitäten, Festtagsbroten und exklusiven Vorbestell-Aktionen.
            </p>
          </div>

          {/* Schnelle E-Mail Registrierung */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex w-full md:w-auto items-center gap-2 max-w-md bg-white/5 p-1.5 rounded-full border border-white/10 focus-within:border-primary-light transition-colors"
          >
            <input
              type="email"
              placeholder="Ihre E-Mail-Adresse..."
              className="bg-transparent px-4 py-2 text-xs sm:text-sm text-white placeholder:text-white/40 focus:outline-none w-full"
              aria-label="E-Mail für Newsletter"
              required
            />
            <button
              type="submit"
              className="shrink-0 px-5 py-2.5 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-primary-light transition-all shadow-md active:scale-95"
            >
              Anmelden
            </button>
          </form>
        </div>
      </div>

      {/* ── HAUPT-FOOTER: 4-Spalten Architektur ── */}
      <div className="max-w-6xl mx-auto px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-14">

          {/* Spalte 1: Brand & Socials (5 Spalten) */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <Link href="/" className="inline-block focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg">
                <Logo className="w-48 mb-5 [&_.text-dark]:fill-white [&_.text-primary]:fill-primary-light" />
              </Link>
              <p className="text-sm text-white/60 leading-relaxed max-w-sm">
                Traditionelle Handwerksbäckerei mit Herz. Wir backen täglich mit 100% Natursauerteig, 24-Stunden-Teigruhe und regionalem Getreide – ganz ohne künstliche Zusätze.
              </p>
            </div>

            {/* Social Media Links mit High-End Hover & A11y */}
            <div className="mt-8">
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/40 block mb-3.5">
                Folgen Sie unserer Backstube
              </span>
              <div className="flex items-center gap-2.5">
                {socialLinks.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-primary hover:border-primary transition-all duration-300 hover:-translate-y-1 shadow-sm"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Spalte 2: Navigation (2 Spalten) */}
          <div className="md:col-span-2">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary-light mb-6">
              Navigation
            </h4>
            <ul className="space-y-3.5 text-xs sm:text-sm">
              {[
                { href: "/", label: "Startseite" },
                { href: "/sortiment", label: "Unser Sortiment" },
                { href: "/ueber-uns", label: "Über die Bäckerei" },
                { href: "/kontakt", label: "Kontakt & Anfahrt" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/65 hover:text-primary-light transition-all duration-200 inline-flex items-center gap-1.5 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-light/40 group-hover:bg-primary-light transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Spalte 3: Spezialitäten & Handwerk (2 Spalten) */}
          <div className="md:col-span-2">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary-light mb-6">
              Handwerk
            </h4>
            <ul className="space-y-3 text-xs text-white/55">
              <li className="flex items-center gap-2">
                <span className="text-primary-light">✓</span>
                <span>Natursauerteig</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary-light">✓</span>
                <span>24h Teigführung</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary-light">✓</span>
                <span>Steinofenkruste</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary-light">✓</span>
                <span>100% Bio-Dinkel</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-primary-light">✓</span>
                <span>Vorbestellservice</span>
              </li>
            </ul>
          </div>

          {/* Spalte 4: Kontakt & Öffnungszeiten (3 Spalten) */}
          <div className="md:col-span-3">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary-light mb-6">
              Backstube & Zeiten
            </h4>
            <div className="space-y-4 text-xs sm:text-sm text-white/60">
              <div>
                <p className="font-semibold text-white">Bäckerladen Backstube</p>
                <p>Musterstraße 42 · 12345 Musterstadt</p>
              </div>

              <div className="pt-2 border-t border-white/10 space-y-1">
                <p className="flex justify-between text-xs">
                  <span>Mo – Fr:</span>
                  <span className="text-white font-medium">06:00 – 18:00 Uhr</span>
                </p>
                <p className="flex justify-between text-xs">
                  <span>Samstag:</span>
                  <span className="text-white font-medium">06:00 – 13:00 Uhr</span>
                </p>
                <p className="flex justify-between text-xs">
                  <span>Sonntag:</span>
                  <span className="text-primary-light font-medium">08:00 – 11:00 Uhr</span>
                </p>
              </div>

              <div className="pt-2">
                <a
                  href="tel:01234567890"
                  className="inline-flex items-center gap-2 text-primary-light hover:text-white font-semibold text-xs tracking-wide transition-colors"
                >
                  <span>📞 01234 / 567890</span>
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── UNTERSTE ZEILE (Copyright & Legal) ── */}
      <div className="border-t border-white/8 bg-black/25">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
          <span>© {new Date().getFullYear()} Bäckerladen. Alle Rechte vorbehalten.</span>

          <div className="flex items-center gap-6">
            <Link href="/impressum" className="hover:text-primary-light transition-colors">
              Impressum
            </Link>
            <Link href="/datenschutz" className="hover:text-primary-light transition-colors">
              Datenschutz
            </Link>
          </div>

          <span className="flex items-center gap-1.5 text-white/40">
            Traditionelles Backhandwerk aus Leidenschaft
          </span>
        </div>
      </div>
    </footer>
  );
}
