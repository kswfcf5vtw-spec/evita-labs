import { NextResponse, type NextRequest } from "next/server";

// Milestone 2: Hier wird die Supabase-Session refresht und
// /dashboard für nicht eingeloggte User gesperrt.
export function middleware(_request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
