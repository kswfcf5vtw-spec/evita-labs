import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-20 sm:px-6">
      <h1 className="text-2xl font-bold text-white">Konto erstellen</h1>
      <p className="mt-2 text-sm text-slate-400">
        Starte deine kostenlose Analyse. Keine Kreditkarte nötig.
      </p>

      {/* Platzhalter – wird in Milestone 2 mit Supabase Auth verbunden */}
      <form className="mt-8 space-y-4">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm text-slate-300">
            E-Mail
          </label>
          <input
            id="email"
            type="email"
            placeholder="du@beispiel.de"
            className="w-full rounded-lg border border-white/10 bg-ink-900 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-evita-500 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="password" className="mb-1.5 block text-sm text-slate-300">
            Passwort
          </label>
          <input
            id="password"
            type="password"
            placeholder="Mind. 8 Zeichen"
            className="w-full rounded-lg border border-white/10 bg-ink-900 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-evita-500 focus:outline-none"
          />
        </div>
        <button
          type="button"
          className="w-full rounded-lg bg-evita-500 px-4 py-2.5 text-sm font-semibold text-ink-950 transition hover:bg-evita-400"
        >
          Registrieren (kommt in Milestone 2)
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-400">
        Bereits ein Konto?{" "}
        <Link href="/login" className="text-evita-400 hover:text-evita-300">
          Anmelden
        </Link>
      </p>
    </div>
  );
}
