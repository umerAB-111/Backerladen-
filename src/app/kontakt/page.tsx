import Link from "next/link";
import Img from "@/components/Img";
import Reveal from "@/components/Reveal";
import DigitalClock from "@/components/DigitalClock";

export default function KontaktPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[360px] flex items-end pb-16 overflow-hidden bg-dark">
        <div className="absolute inset-0 opacity-25">
          <Img src="/images/bakery-artisan-hero.png" alt="Kontakt" fill className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/70 to-transparent" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 w-full">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-primary-light" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-light">
              Persönlich für Sie vor Ort
            </span>
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl text-white leading-tight">
            Kontakt & Vorbestellung
          </h1>
          <p className="mt-4 text-white/70 max-w-xl text-base sm:text-lg leading-relaxed">
            Haben Sie Fragen zu Allergenen, möchten Sie frische Brötchen fürs Wochenende vorbestellen oder ein Event ausstatten? Sprechen Sie uns gerne an!
          </p>
        </div>
      </section>

      {/* Live Status Bar */}
      <section className="bg-cream border-b border-sand/40 py-5">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-semibold text-muted text-center sm:text-left">
            Vorbestellungen telefonisch oder direkt per E-Mail bis 16:00 Uhr für den Folgetag.
          </p>
          <DigitalClock />
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

            {/* Info + Öffnungszeiten */}
            <div className="space-y-6">
              <Reveal>
                <div className="bg-white rounded-3xl p-8 border border-sand/60 shadow-sm">
                  <h2 className="font-serif text-2xl text-dark mb-7">Besuchen Sie uns</h2>
                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <span className="w-11 h-11 rounded-2xl bg-primary-pale flex items-center justify-center text-xl shrink-0 border border-primary/10">📍</span>
                      <div className="text-sm text-muted leading-relaxed">
                        <p className="font-semibold text-dark text-base mb-0.5">Bäckerladen Backstube</p>
                        <p>Musterstraße 42</p>
                        <p>12345 Musterstadt (Zentrum)</p>
                        <p className="text-xs text-primary font-medium mt-1">Kostenfreie Parkplätze direkt vor der Tür</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 pt-4 border-t border-cream">
                      <span className="w-11 h-11 rounded-2xl bg-primary-pale flex items-center justify-center text-xl shrink-0 border border-primary/10">📞</span>
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-muted font-bold block">Telefon & Bestell-Hotline</span>
                        <a href="tel:01234567890" className="text-base font-semibold text-dark hover:text-primary transition-colors">
                          01234 / 567890
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 pt-4 border-t border-cream">
                      <span className="w-11 h-11 rounded-2xl bg-primary-pale flex items-center justify-center text-xl shrink-0 border border-primary/10">✉️</span>
                      <div>
                        <span className="text-[10px] uppercase tracking-wider text-muted font-bold block">E-Mail für Anfragen</span>
                        <a href="mailto:hallo@backerladen.de" className="text-base font-semibold text-dark hover:text-primary transition-colors">
                          hallo@backerladen.de
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={100}>
                <div className="bg-white rounded-3xl p-8 border border-sand/60 shadow-sm">
                  <div className="flex items-center justify-between mb-7">
                    <h2 className="font-serif text-2xl text-dark">Öffnungszeiten</h2>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-secondary-light bg-secondary-light/10 px-3 py-1 rounded-full">
                      Täglich frisch
                    </span>
                  </div>
                  <div className="space-y-1">
                    {[
                      { day: "Montag – Freitag", time: "06:00 – 18:00", highlight: true },
                      { day: "Samstag (Wochenend-Brunch)", time: "06:00 – 13:00", highlight: false },
                      { day: "Sonntag (Frühstücksbrötchen)", time: "08:00 – 11:00", highlight: false },
                    ].map(({ day, time, highlight }) => (
                      <div key={day} className="flex items-center justify-between py-3.5 border-b border-cream last:border-0">
                        <span className="text-sm text-muted font-medium">{day}</span>
                        <span className={`font-serif text-base font-bold ${highlight ? "text-primary" : "text-dark"}`}>{time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Image with floating card & Quick Inquiry */}
            <div className="space-y-6">
              <Reveal delay={150}>
                <div className="relative h-[340px] rounded-3xl overflow-hidden shadow-xl border border-sand">
                  <Img
                    src="/images/bakery-store-front.png"
                    alt="Bäckerladen Ladenansicht"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/60 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl border border-cream">
                    <div className="flex items-center gap-3">
                      <span className="w-10 h-10 rounded-xl bg-primary-pale flex items-center justify-center text-xl shrink-0">🥖</span>
                      <div>
                        <p className="font-semibold text-dark text-sm">Ofenfrische Garantie</p>
                        <p className="text-xs text-muted mt-0.5">Mehrmals täglich heiß aus dem Steinofen auf die Theke.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Order Inquiry Card */}
              <Reveal delay={200}>
                <div className="bg-primary text-white rounded-3xl p-8 shadow-xl">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/80">Wochenend-Vorbestellung</span>
                  <h3 className="font-serif text-2xl mt-1 mb-3">Keine Wartezeit am Morgen</h3>
                  <p className="text-sm text-white/85 leading-relaxed mb-6">
                    Rufen Sie uns einfach am Vortag an – wir packen Ihre Lieblingsteile frisch zusammen, sodass Sie Ihre Tüte morgens ohne Anstehen abholen können.
                  </p>
                  <a
                    href="tel:01234567890"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary text-xs font-bold uppercase tracking-widest rounded-full hover:bg-cream transition-all shadow-md"
                  >
                    Jetzt anrufen & reservieren
                  </a>
                </div>
              </Reveal>
            </div>

          </div>

          {/* ── Interaktive Anfahrtskarte (Google Maps / OpenStreetMap) ── */}
          <Reveal delay={100}>
            <div className="mt-16 bg-white rounded-3xl p-6 sm:p-8 border border-sand/60 shadow-xl overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary-light">Navigation & Anfahrt</span>
                  <h3 className="font-serif text-2xl text-dark mt-1">So finden Sie zu uns</h3>
                </div>
                <a
                  href="https://maps.google.com/?q=Bäckerladen+Musterstraße+42+12345+Musterstadt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white text-xs font-bold uppercase tracking-wider rounded-full hover:bg-primary-light transition-all shadow-md self-start sm:self-auto"
                >
                  <span>In Google Maps öffnen</span>
                  <span>↗</span>
                </a>
              </div>

              {/* Responsive Map Embed */}
              <div className="relative w-full h-[380px] rounded-2xl overflow-hidden border border-sand/40">
                <iframe
                  title="Bäckerladen Standortkarte"
                  width="100%"
                  height="100%"
                  loading="lazy"
                  style={{ border: 0 }}
                  src="https://www.openstreetmap.org/export/embed.html?bbox=13.3800%2C52.5150%2C13.4100%2C52.5250&amp;layer=mapnik&amp;marker=52.5200%2C13.3950"
                  className="w-full h-full filter saturate-150 contrast-105"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
