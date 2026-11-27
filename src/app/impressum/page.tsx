import Reveal from "@/components/Reveal";

export default function ImpressumPage() {
  return (
    <div className="py-20 max-w-4xl mx-auto px-6 lg:px-8">
      <Reveal>
        <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary-light">Rechtliche Hinweise</span>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-dark">Impressum</h1>

        <div className="mt-10 space-y-8 text-muted leading-relaxed text-sm bg-white p-8 sm:p-12 rounded-3xl border border-cream shadow-sm">
          <section>
            <h2 className="font-serif text-xl text-dark mb-2">Angaben gemäß § 5 TMG</h2>
            <p className="font-semibold text-dark">Bäckerladen GmbH (i.G.)</p>
            <p>Musterstraße 42</p>
            <p>12345 Musterstadt</p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-dark mb-2">Kontakt</h2>
            <p>Telefon: 01234 / 567890</p>
            <p>E-Mail: hallo@backerladen.de</p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-dark mb-2">Aufsichtsbehörde & Kammer</h2>
            <p>Zuständige Handwerkskammer: Handwerkskammer Musterstadt</p>
            <p>Berufsbezeichnung: Bäckermeister (verliehen in der Bundesrepublik Deutschland)</p>
            <p>Berufsrechtliche Regelungen: Handwerksordnung (HwO)</p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-dark mb-2">EU-Streitschlichtung</h2>
            <p>
              Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: 
              https://ec.europa.eu/consumers/odr/. Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>
        </div>
      </Reveal>
    </div>
  );
}
