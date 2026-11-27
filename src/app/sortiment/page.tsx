import Img from "@/components/Img";
import Reveal from "@/components/Reveal";

const products = [
  {
    category: "Brot",
    emoji: "🍞",
    desc: "Handgeformt, langsam geführt – Brot wie früher.",
    items: [
      { name: "Bauernbrot", desc: "Klassisch, rustikal, mit Sauerteig – 1,5 kg", price: "€ 4,50", badge: "Natursauerteig" },
      { name: "Roggenbrot", desc: "Feinherb, dunkel, lange Teigführung – 1 kg", price: "€ 3,80", badge: "Slow Baking" },
      { name: "Dinkelbrot", desc: "Leicht nussig, aus Bio-Dinkel – 1 kg", price: "€ 4,20", badge: "100% Bio-Dinkel" },
      { name: "Körnerbrot", desc: "Volles Korn, reich an Ballaststoffen – 1 kg", price: "€ 4,00", badge: "Körnerreich" },
      { name: "Vollkornbrot", desc: "Aus ganzen Körnern, herzhaft – 1 kg", price: "€ 3,90", badge: "Vollkorn" },
      { name: "Weißbrot", desc: "Locker, luftig, feinporig – 750 g", price: "€ 3,20", badge: "Klassiker" },
    ],
  },
  {
    category: "Brötchen",
    emoji: "🥐",
    desc: "Knusprig außen, weich innen – täglich ab 6 Uhr.",
    items: [
      { name: "Laugenbrötchen", desc: "Mit grobem Salz, knusprig", price: "€ 0,80", badge: "Beliebt" },
      { name: "Kaiserbrötchen", desc: "Klassisch gerillt, goldgelb", price: "€ 0,70" },
      { name: "Rosinenbrötchen", desc: "Süß, saftig, mit Rosinen", price: "€ 0,90", badge: "Süß" },
      { name: "Mehrkornbrötchen", desc: "Leinsaat, Sonnenblumenkerne & Hafer", price: "€ 0,85", badge: "Mehrkorn" },
      { name: "Dinkelbrötchen", desc: "Feines Dinkelmehl, bekömmlich", price: "€ 0,80", badge: "Dinkel" },
      { name: "Ciabatta", desc: "Italienisch, luftig, Olivenöl", price: "€ 1,50", badge: "Olivenöl" },
    ],
  },
  {
    category: "Feingebäck",
    emoji: "✨",
    desc: "Kleine Köstlichkeiten für besondere Momente.",
    items: [
      { name: "Buttercroissant", desc: "Mürbe, buttrig, blättrig", price: "€ 1,20", badge: "Reine Butter" },
      { name: "Streuselteilchen", desc: "Hefeteig mit Butterstreusel", price: "€ 1,10" },
      { name: "Berliner", desc: "Mit Marmelade & Puderzucker", price: "€ 1,30" },
      { name: "Zimtschnecke", desc: "Zimtfüllung & Frischkäseglasur", price: "€ 1,50", badge: "Empfehlung" },
    ],
  },
];

export default function SortimentPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-80 flex items-end pb-14 overflow-hidden bg-dark">
        <div className="absolute inset-0 opacity-40">
          <Img src="/images/bakery-artisan-hero.png" alt="Sortiment" fill className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-transparent" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 w-full">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary-light">Handgemacht. Frisch. Köstlich.</span>
          <h1 className="mt-3 font-serif text-5xl sm:text-6xl text-white leading-tight">Unser Sortiment</h1>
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
                  <span className="text-3xl">{group.emoji}</span>
                  <h2 className="font-serif text-3xl sm:text-4xl text-dark mt-1">{group.category}</h2>
                  <p className="text-sm text-muted mt-1">{group.desc}</p>
                </div>
                <span className="sm:ml-auto text-xs font-bold uppercase tracking-widest text-foreground/30 bg-cream px-3 py-1 rounded-full">
                  {group.items.length} Produkte
                </span>
              </div>

              {/* Product grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.items.map((item, i) => (
                  <Reveal key={item.name} delay={i * 50}>
                    <div className="group bg-white border border-cream rounded-2xl p-6 hover:border-primary/20 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-serif text-lg text-dark group-hover:text-primary transition-colors">{item.name}</h3>
                          {"badge" in item && item.badge && (
                            <span className="inline-block mt-1 text-[10px] uppercase tracking-wider font-bold text-secondary-light bg-secondary-light/10 px-2 py-0.5 rounded-md">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <span className="shrink-0 font-bold text-primary text-sm bg-primary-pale px-3 py-1 rounded-full">{item.price}</span>
                      </div>
                      <p className="mt-2 text-sm text-muted leading-relaxed">{item.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </section>
    </>
  );
}
