import Link from "next/link";

const cards = [
  {
    title: "Fragebogen",
    status: "Offen",
    text: "Beantworte den Fragebogen, um deine Analyse zu starten.",
    href: "/dashboard",
    cta: "Starten (Milestone 3)",
  },
  {
    title: "Bilder",
    status: "0 hochgeladen",
    text: "Lade Fotos hoch – sicher gespeichert, nur für dich sichtbar.",
    href: "/dashboard",
    cta: "Hochladen (Milestone 3)",
  },
  {
    title: "AI Report",
    status: "Noch nicht erstellt",
    text: "Deine Top-3 priorisierten Empfehlungen erscheinen hier.",
    href: "/dashboard",
    cta: "Report ansehen (Milestone 4)",
  },
];

export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">Dein Dashboard</h1>
          <p className="mt-1 text-sm text-slate-400">
            Platzhalter – Auth-Schutz kommt in Milestone 2.
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 px-4 py-1.5 text-xs text-slate-300">
          <span className="h-2 w-2 rounded-full bg-evita-400" />
          Free Plan
        </span>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {cards.map((c) => (
          <div
            key={c.title}
            className="flex flex-col rounded-2xl border border-white/5 bg-ink-900 p-6"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-semibold text-white">{c.title}</h2>
              <span className="rounded-full bg-white/5 px-3 py-1 text-xs text-slate-400">
                {c.status}
              </span>
            </div>
            <p className="mt-3 flex-1 text-sm text-slate-400">{c.text}</p>
            <button
              disabled
              className="mt-6 w-full cursor-not-allowed rounded-lg border border-white/10 px-4 py-2 text-sm text-slate-500"
            >
              {c.cta}
            </button>
          </div>
        ))}
      </div>

      {/* Premium Teaser – fair, ohne Dark Patterns */}
      <div className="mt-10 rounded-2xl border border-evita-500/20 bg-evita-500/5 p-8">
        <h2 className="text-lg font-semibold text-evita-300">
          Premium (in Vorbereitung)
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Deep-Dive-Reports, Fortschritts-Tracking und ein persönlicher
          Optimierungsplan. Premium bedeutet mehr Nutzen – nicht weniger
          Freiheit. Re-Scans bleiben immer kostenlos.
        </p>
        <Link
          href="/#pricing"
          className="mt-4 inline-block text-sm text-evita-400 hover:text-evita-300"
        >
          Mehr erfahren →
        </Link>
      </div>
    </div>
  );
}
