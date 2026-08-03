import { NextResponse, type NextRequest } from "next/server";

// TODO: This is a stub. Once Google OAuth is wired up, this should:
//   1. Read the current session via the Supabase server client.
//   2. If there's no session and the route isn't /, /login, or
//      /auth/callback, redirect to /login.
//   3. If there is a session, look up profiles.role for that user.
//   4. If role !== "admin", block access to /admin/* (redirect to /dashboard).
//
// This is what makes "one app, two experiences" actually enforce itself —
// without it, any signed-in user could type /admin into the URL bar.

export function middleware(request: NextRequest) {
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*"],
};
