import Link from "next/link";

const steps = [
  {
    n: "01",
    title: "Fragebogen",
    text: "Beantworte wissenschaftlich fundierte Fragen zu Gesundheit, Lifestyle und Zielen.",
  },
  {
    n: "02",
    title: "Bilder hochladen",
    text: "Lade Fotos sicher hoch. Deine Daten gehören dir – Privacy by Design.",
  },
  {
    n: "03",
    title: "AI Report",
    text: "Erhalte deine Top-3 priorisierten Empfehlungen – mit Evidenz und Unsicherheiten transparent erklärt.",
  },
];

const principles = [
  {
    title: "Science before Marketing",
    text: "Keine Empfehlung ohne wissenschaftliche Grundlage. Fehlt Evidenz, sagen wir es.",
  },
  {
    title: "Progress over Perfection",
    text: "Jede Analyse erzeugt Motivation, nicht Scham. Wir zeigen, was dich besser macht.",
  },
  {
    title: "Trust first",
    text: "Keine Dark Patterns, keine Fake Timer, keine versteckten Kosten. Deine Daten gehören dir.",
  },
];

export default function LandingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(20,184,166,0.15),transparent_60%)]" />
        <div className="mx-auto max-w-6xl px-4 pb-24 pt-20 text-center sm:px-6 sm:pt-28">
          <span className="inline-block rounded-full border border-evita-500/30 bg-evita-500/10 px-4 py-1.5 text-xs font-medium text-evita-300">
            AI Human Optimization Platform
          </span>
          <h1 className="mx-auto mt-6 max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Entfalte dein volles Potenzial.{" "}
            <span className="text-evita-400">Evidenzbasiert.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400">
            Evita Labs versteht deinen Körper – nicht nur deine Haut oder dein
            Gesicht. Erhalte personalisierte, wissenschaftlich fundierte
            Empfehlungen für Gesundheit, Aussehen und Langlebigkeit.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/register"
              className="w-full rounded-xl bg-evita-500 px-8 py-3.5 text-base font-semibold text-ink-950 transition hover:bg-evita-400 sm:w-auto"
            >
              Kostenlose Analyse starten
            </Link>
            <Link
              href="/#how-it-works"
              className="w-full rounded-xl border border-white/10 px-8 py-3.5 text-base text-slate-200 transition hover:border-white/25 sm:w-auto"
            >
              Wie es funktioniert
            </Link>
          </div>
          <p className="mt-6 text-xs text-slate-500">
            Kostenlos starten. Keine Kreditkarte. Re-Scans immer kostenlos.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="border-t border-white/5 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-bold text-white">
            In drei Schritten zu deinem Report
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div
                key={s.n}
                className="rounded-2xl border border-white/5 bg-ink-900 p-8"
              >
                <span className="text-sm font-bold text-evita-400">{s.n}</span>
                <h3 className="mt-3 text-xl font-semibold text-white">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {s.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Science / Principles */}
      <section id="science" className="border-t border-white/5 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-bold text-white">
            Unsere Prinzipien
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-slate-400">
            Wir verkaufen keine Unsicherheit. Wir verkaufen Fortschritt.
          </p>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {principles.map((p) => (
              <div
                key={p.title}
                className="rounded-2xl border border-evita-500/15 bg-evita-500/5 p-8"
              >
                <h3 className="text-lg font-semibold text-evita-300">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {p.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing teaser */}
      <section id="pricing" className="border-t border-white/5 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="text-center text-3xl font-bold text-white">Preise</h2>
          <div className="mx-auto mt-12 grid max-w-3xl gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-ink-900 p-8">
              <h3 className="text-lg font-semibold text-white">Free</h3>
              <p className="mt-1 text-3xl font-bold text-white">0 €</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-400">
                <li>✓ Vollständige Analyse</li>
                <li>✓ Top-3 Empfehlungen</li>
                <li>✓ Unbegrenzte Re-Scans</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-evita-500/40 bg-ink-900 p-8">
              <h3 className="text-lg font-semibold text-evita-300">Premium</h3>
              <p className="mt-1 text-3xl font-bold text-white">
                Bald verfügbar
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-400">
                <li>✓ Detaillierte Deep-Dive-Reports</li>
                <li>✓ Fortschritts-Tracking über Zeit</li>
                <li>✓ Persönlicher Optimierungsplan</li>
              </ul>
              <p className="mt-6 text-xs text-slate-500">
                Premium bedeutet mehr Nutzen – nicht weniger Freiheit.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-white/5 py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-bold text-white">
            Bereit für deinen ersten Report?
          </h2>
          <Link
            href="/register"
            className="mt-8 inline-block rounded-xl bg-evita-500 px-8 py-3.5 text-base font-semibold text-ink-950 transition hover:bg-evita-400"
          >
            Jetzt kostenlos starten
          </Link>
        </div>
      </section>
    </>
  );
}
