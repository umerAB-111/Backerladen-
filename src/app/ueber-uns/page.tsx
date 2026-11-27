import Img from "@/components/Img";
import ThreeBackgroundWrapper from "@/components/ThreeBackgroundWrapper";
import TypeAnimation from "@/components/TypeAnimation";
import Spinning360 from "@/components/Spinning360";
import Reveal from "@/components/Reveal";

const team = [
  { name: "Thomas Berger", role: "Bäckermeister & Gründer", desc: "Mit über 20 Jahren Erfahrung führt Thomas die Bäckerei mit Leidenschaft und traditionellem Handwerk.", emoji: "👨‍🍳" },
  { name: "Sarah Klein", role: "Konditormeisterin", desc: "Sarah zaubert die feinsten Gebäcke und Kuchen – mit Liebe zum Detail und kreativen Rezepten.", emoji: "👩‍🍳" },
  { name: "Markus Weber", role: "Bäckergeselle", desc: "Markus ist unser Frühaufsteher und sorgt dafür, dass das Brot pünktlich um 6 Uhr fertig ist.", emoji: "🧑‍🍳" },
];

const values = [
  { icon: "🌾", title: "Regionale Zutaten", desc: "Mehl und Getreide von lokalen Bauern & Mühlen." },
  { icon: "🕰️", title: "Lange Teigführung", desc: "Zeit für besten Geschmack und Bekömmlichkeit." },
  { icon: "🤝", title: "Handarbeit pur", desc: "Jeder Teig wird von Hand geknetet & geformt." },
  { icon: "♻️", title: "Nachhaltigkeit", desc: "Weniger Müll, Mehrweg, bewusster Umgang." },
  { icon: "🧂", title: "Ohne Zusätze", desc: "Keine künstlichen Enzyme oder Geschmacksverstärker." },
  { icon: "🔥", title: "Steinofenbacken", desc: "Knusprige Kruste durch traditionellen Steinofen." },
];

const milestones = [
  { year: "2024", event: "Gründung des Bäckerladens" },
  { year: "2024", event: "Eröffnung in Musterstadt" },
  { year: "2025", event: "Auszeichnung für beste Handwerksqualität" },
  { year: "2026", event: "Vergrößerung des Teams auf 3 Bäcker" },
];

export default function UeberUnsPage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────── */}
      <section className="relative h-[80vh] flex items-end pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/70 to-dark/30 z-10" />
        <ThreeBackgroundWrapper />
        <Img src="/images/bakery-craft-hand.png" alt="Über uns Handwerk" fill className="object-cover" />
        <div className="relative z-20 max-w-6xl mx-auto px-6 lg:px-8 w-full">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary-light">Unsere Geschichte</span>
          <h1 className="mt-3 font-serif text-6xl sm:text-7xl lg:text-8xl text-white leading-[0.95]">
            Über uns
          </h1>
          <p className="mt-5 text-lg text-primary-light/80 font-light h-8">
            <TypeAnimation
              texts={["Unsere Geschichte", "Unser Team", "Unsere Werte", "Unsere Leidenschaft"]}
              speed={60}
              deleteSpeed={30}
              pauseTime={2000}
            />
          </p>
        </div>
      </section>

      {/* ── STORY ────────────────────────────────── */}
      <section className="py-28">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <Reveal>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary-light">Seit 2024</span>
                <h2 className="mt-4 font-serif text-4xl sm:text-5xl text-dark leading-tight">
                  Vom Brotliebhaber<br />
                  <span className="text-primary italic">zum Bäckermeister</span>
                </h2>
                <div className="mt-8 space-y-5 text-muted leading-relaxed text-[15px]">
                  <p>
                    Der <strong className="text-dark">Bäckerladen</strong> wurde aus einer einfachen Idee geboren:
                    Brot zu backen, das schmeckt wie früher – ehrlich, handgemacht und mit hochwertigen Zutaten.
                  </p>
                  <p>
                    Unser Gründer <strong className="text-dark">Thomas Berger</strong> hat nach Jahren in der
                    Gastronomie seiner wahren Leidenschaft gefolgt: dem Bäckerhandwerk. Nach der Meisterausbildung
                    und Reisen durch Europas Backkulturen entstand der Bäckerladen.
                  </p>
                  <p>
                    Heute backen wir täglich frisch nach traditionellen Rezepten – kombiniert mit modernem
                    Wissen über Teigführung und Ernährung. Jedes Brot ist ein Unikat.
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={200}>
              <div className="flex flex-col items-center gap-6">
                <div className="w-full aspect-square max-w-sm bg-cream rounded-3xl flex items-center justify-center overflow-hidden border border-sand">
                  <Spinning360 />
                </div>
                <span className="inline-block bg-primary-pale text-primary text-xs font-bold uppercase tracking-widest px-5 py-2.5 rounded-full border border-primary/10">
                  Handwerk in 360°
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── TIMELINE ─────────────────────────────── */}
      <section className="py-24 bg-dark relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary blur-3xl" />
        </div>
        <div className="relative max-w-6xl mx-auto px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary-light">Meilensteine</span>
              <h2 className="mt-4 font-serif text-4xl sm:text-5xl text-white">Unsere Reise</h2>
            </div>
          </Reveal>

          <div className="relative">
            {/* center line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 hidden md:block" />
            <div className="space-y-10">
              {milestones.map((m, i) => (
                <Reveal key={m.event} delay={i * 120}>
                  <div className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                    {/* Content card */}
                    <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                      <div className="inline-block bg-white/5 border border-white/10 rounded-2xl px-7 py-5 hover:bg-white/8 hover:border-primary/30 transition-all duration-300">
                        <span className="font-serif text-3xl font-bold text-primary-light">{m.year}</span>
                        <p className="text-white/70 mt-1 text-sm">{m.event}</p>
                      </div>
                    </div>
                    {/* Dot */}
                    <div className="relative z-10 w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold shrink-0 shadow-lg shadow-primary/30 ring-4 ring-dark">
                      {i + 1}
                    </div>
                    {/* Spacer */}
                    <div className="flex-1 hidden md:block" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TEAM ─────────────────────────────────── */}
      <section className="py-28">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary-light">Unser Team</span>
              <h2 className="mt-4 font-serif text-4xl sm:text-5xl text-dark">Die Menschen dahinter</h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <Reveal key={member.name} delay={i * 120}>
                <div className="group bg-white border border-cream rounded-3xl p-8 text-center hover:border-primary/20 hover:shadow-xl hover:-translate-y-2 transition-all duration-500">
                  <div className="w-24 h-24 mx-auto rounded-2xl bg-primary-pale flex items-center justify-center text-5xl mb-5 group-hover:scale-110 transition-transform duration-500">
                    {member.emoji}
                  </div>
                  <h3 className="font-serif text-xl text-dark">{member.name}</h3>
                  <p className="text-primary text-xs font-bold uppercase tracking-widest mt-1.5">{member.role}</p>
                  <div className="mt-4 w-10 h-0.5 bg-primary-light/40 mx-auto rounded-full" />
                  <p className="mt-4 text-sm text-muted leading-relaxed">{member.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALUES ───────────────────────────────── */}
      <section className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary-light">Unsere Werte</span>
              <h2 className="mt-4 font-serif text-4xl sm:text-5xl text-dark">Wofür wir stehen</h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 80}>
                <div className="group bg-white border border-sand rounded-2xl p-6 hover:border-primary/20 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <span className="text-3xl group-hover:scale-125 inline-block transition-transform duration-300">{v.icon}</span>
                  <h3 className="font-serif text-lg text-dark mt-3">{v.title}</h3>
                  <p className="mt-1.5 text-sm text-muted leading-relaxed">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
