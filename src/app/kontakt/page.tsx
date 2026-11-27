import Img from "@/components/Img";
import Reveal from "@/components/Reveal";

export default function KontaktPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-80 flex items-end pb-14 overflow-hidden bg-dark">
        <div className="absolute inset-0 opacity-20">
          <Img src="/images/bakery-artisan-hero.png" alt="Kontakt" fill className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-transparent" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 w-full">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary-light">Wir freuen uns auf Sie</span>
          <h1 className="mt-3 font-serif text-5xl sm:text-6xl text-white leading-tight">Kontakt</h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-cream">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

            {/* Info + Öffnungszeiten */}
            <div className="space-y-6">
              <Reveal>
                <div className="bg-white rounded-3xl p-8 border border-sand shadow-sm">
                  <h2 className="font-serif text-2xl text-dark mb-7">Besuchen Sie uns</h2>
                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <span className="w-10 h-10 rounded-2xl bg-primary-pale flex items-center justify-center text-lg shrink-0">📍</span>
                      <div className="text-sm text-muted leading-relaxed">
                        <p className="font-semibold text-dark mb-0.5">Bäckerladen</p>
                        <p>Musterstraße 42</p>
                        <p>12345 Musterstadt</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 pt-4 border-t border-cream">
                      <span className="w-10 h-10 rounded-2xl bg-primary-pale flex items-center justify-center text-lg shrink-0">📞</span>
                      <a href="tel:01234567890" className="text-sm text-muted hover:text-primary transition-colors">
                        01234 / 567890
                      </a>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="w-10 h-10 rounded-2xl bg-primary-pale flex items-center justify-center text-lg shrink-0">✉️</span>
                      <a href="mailto:hallo@backerladen.de" className="text-sm text-muted hover:text-primary transition-colors">
                        hallo@backerladen.de
                      </a>
                    </div>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={100}>
                <div className="bg-white rounded-3xl p-8 border border-sand shadow-sm">
                  <h2 className="font-serif text-2xl text-dark mb-7">Öffnungszeiten</h2>
                  <div className="space-y-1">
                    {[
                      { day: "Montag", time: "06:00 – 18:00" },
                      { day: "Dienstag", time: "06:00 – 18:00" },
                      { day: "Mittwoch", time: "06:00 – 18:00" },
                      { day: "Donnerstag", time: "06:00 – 18:00" },
                      { day: "Freitag", time: "06:00 – 18:00" },
                      { day: "Samstag", time: "06:00 – 13:00" },
                      { day: "Sonntag", time: "08:00 – 11:00" },
                    ].map(({ day, time }) => (
                      <div key={day} className="flex items-center justify-between py-3 border-b border-cream last:border-0">
                        <span className="text-sm text-muted">{day}</span>
                        <span className="font-serif font-bold text-primary">{time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Image with floating card */}
            <Reveal delay={200}>
              <div className="relative h-full min-h-[500px]">
                <div className="relative h-full rounded-3xl overflow-hidden shadow-2xl border border-sand">
                  <Img
                    src="/images/bakery-store-front.png"
                    alt="Bäckerladen Ladenansicht"
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/50 to-transparent" />
                </div>
                {/* Floating info card */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl border border-cream">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-primary-pale flex items-center justify-center text-xl">🥖</span>
                    <div>
                      <p className="font-semibold text-dark text-sm">Täglich frisch ab 06:00 Uhr</p>
                      <p className="text-xs text-muted mt-0.5">Kommen Sie vorbei und genießen Sie!</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
