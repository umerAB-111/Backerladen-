import Link from "next/link";
import ThreeBackgroundWrapper from "@/components/ThreeBackgroundWrapper";
import TwoImageThreeWrapper from "@/components/TwoImageThreeWrapper";
import Marquee3DWrapper from "@/components/Marquee3DWrapper";
import Reveal from "@/components/Reveal";
import SpotlightCard from "@/components/SpotlightCard";
import AccessibleAccordion from "@/components/AccessibleAccordion";
import ArtisanOvenShowcaseWrapper from "@/components/ArtisanOvenShowcaseWrapper";
import DigitalClock from "@/components/DigitalClock";

const testimonials = [
  { text: "Das beste Bauernbrot weit und breit! Seit ich beim Bäckerladen kaufe, will ich kein Brot mehr aus dem Supermarkt.", name: "Anna M.", role: "Stammkundin", initials: "AM" },
  { text: "Die Laugenbrötchen sind der Hammer – knusprig, salzig, perfekt. Und das Team ist immer freundlich!", name: "Jonas K.", role: "Frühaufsteher", initials: "JK" },
  { text: "Endlich eine Bäckerei, die noch ehrliches Handwerk betreibt. Man schmeckt die Liebe in jedem Bissen.", name: "Claudia R.", role: "Genussmensch", initials: "CR" },
];

export default function Home() {
  return (
    <>
      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          HERO — full-screen split editorial mit Three.js
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative min-h-screen flex flex-col lg:flex-row overflow-hidden">

        {/* Left text panel */}
        <div className="relative z-10 flex flex-col justify-center bg-background lg:w-[48%] px-8 sm:px-14 lg:px-20 py-24 lg:py-0">
          {/* Top label & Digital Clock */}
          <div className="flex flex-col gap-4 mb-8">
            <div className="flex items-center gap-3">
              <span className="w-8 h-px bg-primary-light" />
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-primary-light">
                <span className="w-2 h-2 rounded-full bg-secondary-light animate-pulse" />
                Ofenfrische Tradition · 100% Natursauerteig
              </span>
            </div>

            {/* Digitale Backstuben-Uhr */}
            <div className="self-start">
              <DigitalClock />
            </div>
          </div>

          <h1 className="font-serif text-[clamp(2.8rem,6vw,5.2rem)] leading-[1.08] text-dark">
            Echtes Brot.
            <br />
            <span className="italic font-serif text-primary">Reines Handwerk.</span>
            <br />
            Jeden Morgen frisch.
          </h1>

          <p className="mt-8 text-base sm:text-lg text-muted leading-relaxed max-w-md">
            Keine Backmischungen, keine Eile: Wir geben unserem Teig bis zu 24 Stunden Ruhezeit für unvergleichliches Aroma, zarte Krume und eine goldbraune Kruste.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/sortiment"
              className="group flex items-center gap-3 px-8 py-4 bg-primary text-white text-xs font-bold uppercase tracking-[0.15em] rounded-full hover:bg-primary-light transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5"
            >
              Sortiment entdecken
              <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-[11px] group-hover:translate-x-1 transition-transform">→</span>
            </Link>
            <Link
              href="/kontakt"
              className="flex items-center gap-2 px-8 py-4 border border-sand bg-white/60 text-dark text-xs font-bold uppercase tracking-[0.15em] rounded-full hover:border-primary hover:text-primary hover:bg-white transition-all duration-300 shadow-sm"
            >
              Vorbestellen & Abholen
            </Link>
          </div>

          {/* Stats row */}
          <div className="mt-16 pt-10 border-t border-cream grid grid-cols-3 gap-6">
            {[
              { n: "24h", l: "Teigruhe", sub: "Für volles Aroma" },
              { n: "100%", l: "Natursauerteig", sub: "Ohne Chemie" },
              { n: "06:00", l: "Ofenfrisch", sub: "Täglich bereit" },
            ].map((s) => (
              <div key={s.l}>
                <p className="font-serif text-2xl sm:text-3xl text-primary font-bold">{s.n}</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-dark mt-1">{s.l}</p>
                <p className="text-[11px] text-muted hidden sm:block mt-0.5">{s.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right image panel with Three.js 2-Image Transition */}
        <div className="relative lg:w-[52%] min-h-[55vh] lg:min-h-screen flex items-center justify-center p-4 lg:p-10 bg-cream/30">
          <ThreeBackgroundWrapper />
          
          <div className="w-full h-full relative z-20">
            <TwoImageThreeWrapper
              image1="/images/bakery-artisan-hero.png"
              image2="/images/bakery-craft-hand.png"
              className="w-full h-full min-h-[500px] lg:min-h-[700px] rounded-3xl overflow-hidden shadow-2xl border border-sand/60"
            />
          </div>

          {/* Floating badge */}
          <div className="absolute bottom-8 right-8 z-30 bg-white/95 backdrop-blur-md rounded-2xl px-6 py-4 shadow-xl border border-cream">
            <p className="text-[10px] text-muted uppercase tracking-widest font-bold">Ofenfrisch ab</p>
            <p className="font-serif text-2xl text-primary font-bold mt-0.5">06:00 Uhr</p>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 lg:left-[24%] lg:translate-x-0 flex flex-col items-center gap-2">
          <div className="w-px h-12 bg-gradient-to-b from-primary/40 to-transparent animate-pulse" />
          <span className="text-[9px] uppercase tracking-[0.3em] text-muted">Scroll</span>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          3D MARQUEE RIBBON (Three.js Curved Cylinder Mesh)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div className="relative z-20 shadow-md">
        <Marquee3DWrapper className="w-full h-20 sm:h-24 relative overflow-hidden bg-dark" />
      </div>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          FEATURES — Bento Cards
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="py-28 bg-cream">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary-light">Unsere Werte</span>
                <h2 className="mt-3 font-serif text-4xl sm:text-5xl text-dark leading-tight">
                  Warum der<br />Bäckerladen?
                </h2>
              </div>
              <Link href="/ueber-uns" className="text-xs font-bold uppercase tracking-widest text-primary hover:text-primary-light transition-colors flex items-center gap-2 shrink-0">
                Mehr über uns erfahren <span>→</span>
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                n: "01", title: "Handwerkskunst",
                desc: "Jedes Brot wird von unseren Bäckermeistern mit viel Erfahrung und Sorgfalt von Hand gefertigt.",
                icon: "🥖", bg: "bg-primary text-white",
              },
              {
                n: "02", title: "Regionale Zutaten",
                desc: "Mehl von lokalen Mühlen, Getreide von Bauern aus der Region – ohne künstliche Zusätze.",
                icon: "🌾", bg: "bg-white text-dark",
              },
              {
                n: "03", title: "Frische garantiert",
                desc: "Täglich ab 6 Uhr frisch gebacken. Was nicht verkauft wird, wird gespendet – nie weggeworfen.",
                icon: "🔥", bg: "bg-dark text-white",
              },
            ].map((item, i) => (
              <Reveal key={item.n} delay={i * 120}>
                <SpotlightCard
                  className={`${item.bg} rounded-3xl p-8 flex flex-col h-full min-h-[300px] hover:-translate-y-1.5 transition-all duration-300 hover:shadow-xl group border border-sand/40`}
                  spotlightColor={item.bg.includes("white") ? "rgba(196, 131, 66, 0.18)" : "rgba(255, 255, 255, 0.12)"}
                >
                  <div className="flex items-start justify-between mb-auto">
                    <span className={`text-[11px] font-bold uppercase tracking-widest ${item.bg.includes("primary") || item.bg.includes("dark") ? "text-white/40" : "text-foreground/30"}`}>{item.n}</span>
                    <span className="text-3xl group-hover:scale-110 transition-transform duration-300">{item.icon}</span>
                  </div>
                  <div className="mt-10">
                    <h3 className={`font-serif text-2xl mb-3 ${item.bg.includes("primary") || item.bg.includes("dark") ? "text-white" : "text-dark"}`}>{item.title}</h3>
                    <p className={`text-sm leading-relaxed ${item.bg.includes("primary") || item.bg.includes("dark") ? "text-white/65" : "text-muted"}`}>{item.desc}</p>
                  </div>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          3D ARTISAN OVEN SHOWCASE — Anspruchsvolle Three.js Animation
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="py-24 bg-dark relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-primary/15 blur-[120px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Narrative */}
            <div className="lg:col-span-5">
              <Reveal>
                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary-light">
                  Handwerk in der 3. Dimension
                </span>
                <h2 className="mt-3 font-serif text-4xl sm:text-5xl text-white leading-tight">
                  Das Geheimnis<br />
                  <span className="text-primary-light italic">unserer Kruste.</span>
                </h2>
                <p className="mt-6 text-white/70 leading-relaxed text-sm sm:text-base">
                  Erleben Sie unser Natursauerteigbrot interaktiv: Drehen Sie den Laib im 360°-Steinofenfeuer,
                  betrachten Sie die feinen Einschnitte unserer Bäckermeister und entdecken Sie, wie 24 Stunden Teigführung
                  für unvergleichliche Röstaromen sorgen.
                </p>

                <div className="mt-8 space-y-4 pt-6 border-t border-white/10">
                  <div className="flex items-center gap-3 text-white/80 text-xs sm:text-sm">
                    <span className="w-6 h-6 rounded-full bg-primary/30 text-primary-light flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                    <span>360° drehbar mit natürlicher Trägheits-Physik</span>
                  </div>
                  <div className="flex items-center gap-3 text-white/80 text-xs sm:text-sm">
                    <span className="w-6 h-6 rounded-full bg-primary/30 text-primary-light flex items-center justify-center font-bold text-xs shrink-0">✓</span>
                    <span>Echtzeit-Flammenflackern & schwebender Mehlstaub</span>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right 3D Interactive Canvas */}
            <div className="lg:col-span-7">
              <Reveal delay={200}>
                <ArtisanOvenShowcaseWrapper />
              </Reveal>
            </div>

          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SORTIMENT SHOWCASE mit 2-Image Three.js Canvas
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="py-28">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Interactive 3D Canvas Morph */}
            <Reveal>
              <div className="relative">
                <div className="relative aspect-[4/3] sm:aspect-square rounded-3xl overflow-hidden shadow-2xl border border-sand">
                  <TwoImageThreeWrapper
                    image1="/images/bakery-craft-hand.png"
                    image2="/images/bakery-artisan-hero.png"
                    className="w-full h-full min-h-[380px]"
                  />
                </div>
                {/* Overlapping badge */}
                <div className="absolute -right-4 -bottom-6 bg-white rounded-2xl px-6 py-4 shadow-xl border border-cream">
                  <p className="text-[10px] uppercase tracking-widest text-muted font-bold">Vielfalt</p>
                  <p className="font-serif text-2xl text-dark font-bold mt-0.5">16+ Sorten</p>
                </div>
              </div>
            </Reveal>

            {/* Text details */}
            <Reveal delay={150}>
              <div className="lg:pl-6">
                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary-light">Unser Sortiment</span>
                <h2 className="mt-4 font-serif text-4xl sm:text-5xl text-dark leading-tight">
                  Brot &amp; Brötchen<br />
                  <span className="text-primary italic">für jeden Geschmack</span>
                </h2>
                <p className="mt-6 text-muted leading-relaxed">
                  Von klassischem Bauernbrot über knusprige Laugenbrötchen bis hin zu feinstem Gebäck – entdecken Sie traditionelle Rezepturen mit bestem Geschmack.
                </p>

                {/* Tags */}
                <div className="mt-8 flex flex-wrap gap-2.5">
                  {["Bauernbrot", "Roggenbrot", "Dinkelbrot", "Laugenbrötchen", "Buttercroissant", "Zimtschnecke"].map((p) => (
                    <span key={p} className="text-xs font-semibold text-primary bg-primary-pale px-4 py-2 rounded-full border border-primary/10">
                      {p}
                    </span>
                  ))}
                </div>

                <div className="mt-10">
                  <Link
                    href="/sortiment"
                    className="inline-flex items-center gap-3 text-sm font-bold text-primary uppercase tracking-widest border-b-2 border-primary/30 hover:border-primary pb-1 transition-all duration-300 hover:gap-5"
                  >
                    Komplettes Sortiment ansehen <span>→</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          TESTIMONIALS
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="py-28 bg-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-primary-light/5 blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary-light">Kundenstimmen</span>
              <h2 className="mt-4 font-serif text-4xl sm:text-5xl text-white">Was unsere Kunden sagen</h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 120}>
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 flex flex-col h-full hover:bg-white/8 hover:border-primary/30 transition-all duration-300">
                  <div className="flex gap-0.5 text-primary-light text-base mb-6">
                    {"★★★★★".split("").map((s, j) => <span key={j}>{s}</span>)}
                  </div>
                  <p className="text-white/70 leading-relaxed flex-1 text-sm italic">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="mt-8 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white text-xs font-bold shrink-0">
                      {t.initials}
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">{t.name}</p>
                      <p className="text-white/40 text-xs">{t.role}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          FAQ — Accessible Accordion (Radix / shadcn style)
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="py-24 bg-background border-t border-cream">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary-light">
                Häufige Fragen
              </span>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl text-dark">
                Alles rund um unser Handwerk
              </h2>
              <p className="mt-4 text-muted max-w-md mx-auto text-sm sm:text-base">
                Erfahren Sie mehr über unsere traditionelle Teigführung, Vorbestellungen und Zutaten.
              </p>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <AccessibleAccordion />
          </Reveal>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          ÖFFNUNGSZEITEN
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="py-28 bg-primary-pale">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <Reveal>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary-light">Öffnungszeiten</span>
                <h2 className="mt-4 font-serif text-4xl sm:text-5xl text-dark leading-tight">
                  Wir sind<br />für Sie da.
                </h2>
                <p className="mt-6 text-muted leading-relaxed max-w-sm">
                  Starten Sie Ihren Tag mit dem Duft von frischem Brot – wir öffnen jeden Wochentag schon um 6 Uhr.
                </p>
                <Link
                  href="/kontakt"
                  className="mt-8 inline-flex items-center gap-3 px-8 py-4 bg-primary text-white text-xs font-bold uppercase tracking-widest rounded-full hover:bg-primary-light transition-all duration-300 shadow-lg shadow-primary/20"
                >
                  Anfahrt & Kontakt →
                </Link>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-sand">
                {[
                  { day: "Montag – Freitag", time: "06:00 – 18:00", active: true },
                  { day: "Samstag", time: "06:00 – 13:00", active: false },
                  { day: "Sonntag", time: "08:00 – 11:00", active: false },
                ].map(({ day, time, active }) => (
                  <div
                    key={day}
                    className="flex items-center justify-between py-5 border-b border-cream last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-2 h-2 rounded-full ${active ? "bg-secondary-light" : "bg-sand"}`} />
                      <span className="text-sm text-muted font-medium">{day}</span>
                    </div>
                    <span className={`font-serif text-lg font-bold ${active ? "text-primary" : "text-dark"}`}>
                      {time}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
