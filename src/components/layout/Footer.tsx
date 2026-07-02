import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/5">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-400 sm:flex-row sm:px-6">
        <p>© {new Date().getFullYear()} Evita Labs. Progress over Perfection.</p>
        <div className="flex gap-6">
          <Link href="/#" className="hover:text-white">Datenschutz</Link>
          <Link href="/#" className="hover:text-white">Impressum</Link>
          <Link href="/#" className="hover:text-white">AGB</Link>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 pb-6 text-xs text-slate-500 sm:px-6">
        Evita Labs ersetzt keine ärztliche Diagnose. Unsere KI unterstützt Entscheidungen – Ärzt:innen treffen Diagnosen.
      </div>
    </footer>
  );
}
