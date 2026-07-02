"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/#how-it-works", label: "So funktioniert's" },
  { href: "/#science", label: "Wissenschaft" },
  { href: "/#pricing", label: "Preise" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-ink-950/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-evita-500 font-bold text-ink-950">
            E
          </span>
          <span className="text-lg font-semibold tracking-tight text-white">
            Evita Labs
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm text-slate-300 transition hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="rounded-lg px-4 py-2 text-sm text-slate-200 transition hover:text-white"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-lg bg-evita-500 px-4 py-2 text-sm font-semibold text-ink-950 transition hover:bg-evita-400"
          >
            Kostenlos starten
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="text-slate-200 md:hidden"
          aria-label="Menü öffnen"
        >
          <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="border-t border-white/5 px-4 pb-4 md:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm text-slate-300"
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-2 flex gap-3">
            <Link href="/login" className="flex-1 rounded-lg border border-white/10 px-4 py-2 text-center text-sm">
              Login
            </Link>
            <Link href="/register" className="flex-1 rounded-lg bg-evita-500 px-4 py-2 text-center text-sm font-semibold text-ink-950">
              Kostenlos starten
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
