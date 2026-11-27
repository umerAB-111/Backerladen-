import Link from "next/link";
import Img from "@/components/Img";
import Reveal from "@/components/Reveal";

const products = [
  {
    category: "Brote & Natursauerteig",
    emoji: "🍞",
    desc: "24 bis 48 Stunden traditionelle Langzeitteigführung – bekömmlich, saftig und voller Röstaromen.",
    items: [
      { 
        name: "Holzofen-Bauernbrot", 
        desc: "Kräftige, dunkle Kruste mit rustikalem Aufriss, saftige Krume aus 3-Stufen-Natursauerteig.", 
        price: "€ 4,80", 
        weight: "1.000 g",
        badge: "Bestseller", 
        badgeColor: "bg-primary text-white",
        features: ["100% Natursauerteig", "Lange Teigruhe"]
      },
      { 
        name: "Bio-Dinkelkruste", 
        desc: "Reines Dinkelvollkornmehl aus regionalem Anbau mit feinem Sonnenblumenkern-Topping.", 
        price: "€ 4,60", 
        weight: "750 g",
        badge: "100% Bio", 
        badgeColor: "bg-secondary text-white",
        features: ["Ohne Weizen", "Nussig-mild"]
      },
      { 
        name: "Alpen-Roggenlaib", 
        desc: "Feinherber, dunkler Roggenteig verfeinert mit geröstetem Koriander, Kümmel und Fenchel.", 
        price: "€ 4,20", 
        weight: "1.000 g",
        badge: "Tradition", 
        badgeColor: "bg-primary-light text-white",
        features: ["Kräftig gewürzt", "Lange haltbar"]
      },
      { 
        name: "Sechskorn-Kraftbrot", 
        desc: "Reichhaltiges Vollkornbrot mit Leinsamen, Kürbiskernen, Haferflocken und Sesam.", 
        price: "€ 4,50", 
        weight: "750 g",
        badge: "Ballaststoffreich", 
        badgeColor: "bg-sand text-dark",
        features: ["Kerne geröstet", "Mineralstoffreich"]
      },
      { 
        name: "Mediterranes Oliven-Focaccia", 
        desc: "Mit nativem Olivenöl extra, Kalamata-Oliven und frischem Rosmarin von Hand belegt.", 
        price: "€ 3,90", 
        weight: "450 g",
        badge: "Spezialität", 
        badgeColor: "bg-secondary-light text-white",
        features: ["Kaltgepresstes Olivenöl", "Fluffig"]
      },
      { 
        name: "Französisches Pain de Campagne", 
        desc: "Heller Landbrot-Klassiker mit zartem Sauerteighauch und offener, luftiger Wabenkrume.", 
        price: "€ 3,80", 
        weight: "600 g",
        badge: "Klassiker", 
        badgeColor: "bg-cream text-dark",
        features: ["Feine Porung", "Goldbraune Kruste"]
      },
    ],
  },
  {
    category: "Handwerker-Brötchen",
    emoji: "🥐",
    desc: "Täglich ab 06:00 Uhr morgens mehrmals frisch auf Stein gebacken.",
    items: [
      { 
        name: "Bayerische Laugenstange & -brezel", 
        desc: "Typisch kastanienbraune Lauge mit handgestreutem Alpensalz, innen watteweich.", 
        price: "€ 0,95", 
        weight: "85 g",
        badge: "Kundenliebling", 
        badgeColor: "bg-primary text-white",
        features: ["Grobes Brezelsalz", "Täglich ab 6:00"]
      },
      { 
        name: "Knusprige Schnittbrötchen", 
        desc: "Traditionell geritzt für maximale Knusprigkeit bei jedem Bissen.", 
        price: "€ 0,55", 
        weight: "65 g",
        badge: "Klassiker", 
        badgeColor: "bg-sand text-dark",
        features: ["Rösche Kruste", "Goldgelb"]
      },
      { 
        name: "Kürbiskern-Dinkelweckerl", 
        desc: "Üppig mit steirischen Kürbiskernen ummantelt und mit Dinkelvollmehl gebacken.", 
        price: "€ 1,10", 
        weight: "90 g",
        badge: "Bio-Kerne", 
        badgeColor: "bg-secondary text-white",
        features: ["Nussiges Aroma", "Kernig"]
      },
      { 
        name: "Feines Milch-Rosinenbrötchen", 
        desc: "Saftige Sultaninen in herrlich weichem Butterhefeteig – ideal zum Frühstück.", 
        price: "€ 1,20", 
        weight: "80 g",
        badge: "Süß", 
        badgeColor: "bg-primary-light text-white",
        features: ["Mit echter Butter", "Süß"]
      },
      { 
        name: "Toskanisches Ciabatta-Brötchen", 
        desc: "Lange Vorteigführung und reichlich Olivenöl sorgen für den unverwechselbaren Crunch.", 
        price: "€ 1,30", 
        weight: "110 g",
        badge: "Vegan", 
        badgeColor: "bg-secondary-light text-white",
        features: ["Luftige Krume", "Italienischer Stil"]
      },
      { 
        name: "Mehrkorn-Sportlerweck", 
        desc: "Mit gerösteten Sonnenblumenkernen, Sojaschrot und Haferflocken für langanhaltende Energie.", 
        price: "€ 0,95", 
        weight: "85 g",
        badge: "Power", 
        badgeColor: "bg-sand text-dark",
        features: ["Eiweißreich", "Sättigend"]
      },
    ],
  },
  {
    category: "Feingebäck & Patisserie",
    emoji: "✨",
    desc: "Echte französische Butter, hauseigener Hefeteig und meisterhafte Schichtung.",
    items: [
      { 
        name: "Croissant Pur Beurre", 
        desc: "27 Schichten feinste Markenbutter für ein federleichtes, splitterndes Genusserlebnis.", 
        price: "€ 1,80", 
        weight: "70 g",
        badge: "Reine Butter", 
        badgeColor: "bg-primary text-white",
        features: ["27 Schichten", "Frische Butter"]
      },
      { 
        name: "Kardamom-Zimtschnecke", 
        desc: "Skandinavischer Stil mit saftiger Ceylon-Zimt-Füllung und frischem Kardamom verfeinert.", 
        price: "€ 2,60", 
        weight: "120 g",
        badge: "Hausrezept", 
        badgeColor: "bg-primary-light text-white",
        features: ["Ceylon-Zimt", "Saftig"]
      },
      { 
        name: "Omas Butter-Streuseltaler", 
        desc: "Knusprige dicke Streusel auf fluffigem Hefeteig mit frischem saisonalem Obstkompott.", 
        price: "€ 2,40", 
        weight: "140 g",
        badge: "Tradition", 
        badgeColor: "bg-sand text-dark",
        features: ["Knusperstreusel", "Fruchtig"]
      },
      { 
        name: "Berliner Pfannkuchen", 
        desc: "Goldbraun in reinem Pflanzenöl gebacken, gefüllt mit samtiger Hagebutten-Himbeerkonfitüre.", 
        price: "€ 1,90", 
        weight: "95 g",
        badge: "Klassiker", 
        badgeColor: "bg-cream text-dark",
        features: ["Puderzucker", "Fruchtfüllung"]
      },
    ],
  },
];

export default function SortimentPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[380px] flex items-end pb-16 overflow-hidden bg-dark">
        <div className="absolute inset-0 opacity-35">
          <Img src="/images/bakery-artisan-hero.png" alt="Sortiment" fill className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/70 to-transparent" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 w-full">
          <div className="flex items-center gap-3 mb-3">
            <span className="w-8 h-px bg-primary-light" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary-light">
              100% Handwerk · Keine Fertigmischungen
            </span>
          </div>
          <h1 className="font-serif text-5xl sm:text-6xl text-white leading-tight">
            Unser Sortiment
          </h1>
          <p className="mt-4 text-white/70 max-w-xl text-base sm:text-lg leading-relaxed">
            Entdecken Sie unsere täglich frisch gebackenen Spezialitäten – von herzhaftem Natursauerteigbrot bis zu zartem Feingebäck.
          </p>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-cream border-b border-sand/40 py-6">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-6 text-xs font-semibold text-muted">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-secondary text-white flex items-center justify-center text-[10px]">✓</span>
              <span>Regional bezogenes Getreide</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-secondary text-white flex items-center justify-center text-[10px]">✓</span>
              <span>Reine Naturhefe & Sauerteigführung</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-secondary text-white flex items-center justify-center text-[10px]">✓</span>
              <span>Vorbestellung für Wunschabholungen möglich</span>
            </div>
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="py-20 max-w-6xl mx-auto px-6 lg:px-8">
        {products.map((group, gi) => (
          <Reveal key={group.category} delay={gi * 80}>
            <div className="mb-24 last:mb-0">
              {/* Category header */}
              <div className="flex flex-col sm:flex-row sm:items-end gap-4 mb-10 pb-6 border-b border-cream">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl">{group.emoji}</span>
                    <h2 className="font-serif text-3xl sm:text-4xl text-dark">{group.category}</h2>
                  </div>
                  <p className="text-sm text-muted mt-2 max-w-2xl">{group.desc}</p>
                </div>
                <span className="sm:ml-auto text-xs font-bold uppercase tracking-widest text-primary bg-primary-pale px-4 py-1.5 rounded-full border border-primary/10">
                  {group.items.length} Spezialitäten
                </span>
              </div>

              {/* Product grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.items.map((item, i) => (
                  <Reveal key={item.name} delay={i * 50}>
                    <div className="group bg-white border border-sand/40 rounded-3xl p-6 hover:border-primary/40 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col h-full">
                      {/* Top row: Name & Badge */}
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <h3 className="font-serif text-xl text-dark group-hover:text-primary transition-colors leading-snug">
                          {item.name}
                        </h3>
                        {item.badge && (
                          <span className={`shrink-0 text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full ${item.badgeColor}`}>
                            {item.badge}
                          </span>
                        )}
                      </div>

                      {/* Weight hint */}
                      {item.weight && (
                        <span className="text-xs text-muted/80 font-medium mb-3">
                          Gewicht / Portion: {item.weight}
                        </span>
                      )}

                      {/* Description */}
                      <p className="text-sm text-muted leading-relaxed flex-1">
                        {item.desc}
                      </p>

                      {/* Features tags */}
                      <div className="mt-4 flex flex-wrap gap-1.5 pt-4 border-t border-cream">
                        {item.features.map((feat) => (
                          <span key={feat} className="text-[11px] text-muted bg-background px-2.5 py-0.5 rounded-md border border-sand/30 font-medium">
                            {feat}
                          </span>
                        ))}
                      </div>

                      {/* Bottom Price & Order hint */}
                      <div className="mt-5 pt-3 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] uppercase tracking-wider text-muted font-bold block">Preis</span>
                          <span className="font-serif text-xl font-bold text-primary">{item.price}</span>
                        </div>
                        <Link
                          href="/kontakt"
                          className="text-xs font-bold uppercase tracking-wider text-primary hover:text-primary-light flex items-center gap-1.5 transition-colors group-hover:translate-x-1 duration-200"
                        >
                          Vorbestellen <span>→</span>
                        </Link>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
        ))}

        {/* Bottom Banner */}
        <Reveal delay={100}>
          <div className="mt-16 rounded-3xl bg-gradient-to-br from-primary to-primary-light text-white p-8 sm:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">Sonderwünsche & Feste</span>
              <h3 className="mt-2 font-serif text-3xl sm:text-4xl leading-tight">Planen Sie ein Event oder Frühstück?</h3>
              <p className="mt-3 text-white/85 text-sm sm:text-base leading-relaxed">
                Wir beliefern Sie gerne mit individuell zusammengestellten Brot- und Brötchenkörben, Laugengebäckplatten oder Kuchenvariationen.
              </p>
            </div>
            <Link
              href="/kontakt"
              className="shrink-0 px-8 py-4 bg-white text-primary text-xs font-bold uppercase tracking-widest rounded-full hover:bg-cream hover:shadow-lg transition-all duration-300"
            >
              Jetzt anfragen
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
