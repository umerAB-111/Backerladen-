import Reveal from "@/components/Reveal";

export default function DatenschutzPage() {
  return (
    <div className="py-20 max-w-4xl mx-auto px-6 lg:px-8">
      <Reveal>
        <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-primary-light">Datenschutz</span>
        <h1 className="mt-2 font-serif text-4xl sm:text-5xl text-dark">Datenschutzerklärung</h1>

        <div className="mt-10 space-y-8 text-muted leading-relaxed text-sm bg-white p-8 sm:p-12 rounded-3xl border border-cream shadow-sm">
          <section>
            <h2 className="font-serif text-xl text-dark mb-2">1. Datenschutz auf einen Blick</h2>
            <p>
              Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend den gesetzlichen Datenschutzvorschriften sowie dieser Datenschutzerklärung.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-dark mb-2">2. Verantwortliche Stelle</h2>
            <p className="font-semibold text-dark">Bäckerladen GmbH (i.G.)</p>
            <p>Musterstraße 42, 12345 Musterstadt</p>
            <p>E-Mail: datenschutz@backerladen.de</p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-dark mb-2">3. Datenerfassung auf dieser Website</h2>
            <p>
              Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Beim Besuch unserer Seite werden technische Daten (z. B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs) automatisch erfasst. Die Erfassung dieser Daten erfolgt automatisch, sobald Sie diese Website betreten.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-xl text-dark mb-2">4. Ihre Rechte</h2>
            <p>
              Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten. Sie haben außerdem ein Recht auf Berichtigung oder Löschung dieser Daten.
            </p>
          </section>
        </div>
      </Reveal>
    </div>
  );
}
