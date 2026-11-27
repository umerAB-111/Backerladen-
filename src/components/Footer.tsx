import Link from "next/link";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      {/* Top section */}
      <div className="max-w-6xl mx-auto px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">

          {/* Brand — wider column */}
          <div className="md:col-span-5">
            <Logo className="w-44 mb-6 [&_.text-dark]:fill-white [&_.text-primary]:fill-primary-light" />
            <p className="text-sm text-white/45 leading-relaxed max-w-xs">
              Handgemachtes Brot & Brötchen aus traditioneller Bäckerei – täglich frisch gebacken seit 2024.
            </p>
            {/* Open indicator */}
            <div className="mt-6 inline-flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-full px-4 py-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse shrink-0" />
              <span className="text-xs text-white/60">Mo–Fr: 06:00 – 18:00</span>
            </div>
          </div>

          {/* Nav */}
          <div className="md:col-span-3">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/30 mb-5">Navigation</h3>
            <div className="flex flex-col gap-3">
              {[
                { href: "/", label: "Start" },
                { href: "/sortiment", label: "Sortiment" },
                { href: "/ueber-uns", label: "Über uns" },
                { href: "/kontakt", label: "Kontakt" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-white/45 hover:text-primary-light transition-all duration-200 hover:translate-x-1 inline-block"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="md:col-span-4">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/30 mb-5">Kontakt</h3>
            <address className="not-italic space-y-3 text-sm text-white/45">
              <p className="leading-relaxed">
                Bäckerladen<br />
                Musterstraße 42<br />
                12345 Musterstadt
              </p>
              <p>
                <a href="tel:01234567890" className="hover:text-primary-light transition-colors">01234 / 567890</a>
              </p>
              <p>
                <a href="mailto:hallo@backerladen.de" className="hover:text-primary-light transition-colors">hallo@backerladen.de</a>
              </p>
            </address>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/6">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/35">
          <span>© {new Date().getFullYear()} Bäckerladen. Alle Rechte vorbehalten.</span>
          <div className="flex items-center gap-6">
            <Link href="/impressum" className="hover:text-primary-light transition-colors">
              Impressum
            </Link>
            <Link href="/datenschutz" className="hover:text-primary-light transition-colors">
              Datenschutz
            </Link>
          </div>
          <span className="flex items-center gap-1.5">
            Gebacken mit <span className="text-primary-light/70">♥</span> in Musterstadt
          </span>
        </div>
      </div>
    </footer>
  );
}
