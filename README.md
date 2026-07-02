# Evita Labs – AI Human Optimization Platform (MVP)

## Requirements

- Node.js 18+ 
- npm oder yarn

## Setup

```bash
npm install
cp .env.local.example .env.local   # Werte eintragen
npm run dev                        # http://localhost:3000
```

## Supabase

1. Projekt auf https://supabase.com erstellen
2. Project Settings → API → URL + anon key in `.env.local` eintragen

## Deploy (Vercel)

Repo pushen → Vercel importieren → Environment Variables aus `.env.local.example` setzen. Keine weitere Konfiguration nötig.

## Milestones

- [x] M1: Setup, Landingpage, Navigation, Auth-/Dashboard-Platzhalter
- [ ] M2: Supabase Auth (Register, Login, Logout, geschütztes Dashboard)
- [ ] M3: Fragebogen + Bild-Upload (Supabase Storage)
- [ ] M4: AI Report (OpenAI/Claude API)
- [ ] M5: Dashboard mit Report-Anzeige
- [ ] M6: Premium Paywall (Apple Pay / PayPal Platzhalter)
