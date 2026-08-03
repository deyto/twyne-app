# Twyne

Where local connections flourish.

## Status: starting scaffold, not a working app yet

This is a project skeleton, not a finished MVP. Pages exist with the
right structure and mock/placeholder data, but nothing is connected to
real auth or a real database yet. Every file that needs work has a
`TODO` comment explaining exactly what to build and roughly how.

Read **SCOPE.md** first — it's the reconciled product spec (merged from
two earlier draft PRDs and the pitch deck) and explains *why* things are
scoped the way they are, including a few deliberate simplifications:

- One app, not two. Member and admin are the same Next.js codebase,
  split by a `role` field on the user, not separate projects.
- One neighborhood, hardcoded. No neighborhood-management UI exists
  because there's only one for the pilot.
- One group per session. The Zoom link lives directly on `sessions` —
  there's no separate `groups` table. If/when multiple groups per
  session are needed, that's a clean, well-defined migration, not a
  rewrite.
- No AI. The pitch deck's recommendation engine / emotion detection is
  real roadmap, but explicitly out of scope here. Nothing in this
  schema blocks adding it later.

## Tech stack

- Next.js 14 (App Router) + TypeScript + Tailwind CSS
- Supabase (Postgres + Auth)
- Zoom — external link only, no embedded video build
- Vercel for hosting

## Setup

1. **Install dependencies**
   ```
   npm install
   ```

2. **Create a Supabase project** at supabase.com if one doesn't exist
   yet. Free tier is enough for this pilot.

3. **Run the schema.** In the Supabase dashboard: SQL Editor → New
   query → paste the contents of `supabase/schema.sql` → Run. This
   creates the `profiles`, `sessions`, and `reflections` tables, sets
   up row-level security, and adds a trigger that auto-creates a
   profile row whenever someone signs up.

4. **Set environment variables.** Copy `.env.example` to `.env.local`
   and fill in your Supabase Project URL and anon public key (Project
   Settings → API in the Supabase dashboard).

5. **Set up Google OAuth:**
   - In Supabase: Authentication → Providers → Google → enable it.
     Supabase will show you a callback URL.
   - In Google Cloud Console: create an OAuth client, add that callback
     URL as an authorized redirect URI, and copy the Client ID/Secret
     back into Supabase's Google provider settings.
   - Add an `app/auth/callback/route.ts` handler that exchanges the
     OAuth code for a session (standard Supabase Auth Helpers pattern —
     see Supabase's Next.js App Router auth docs).
   - Wire up the button in `app/login/page.tsx` (see the TODO there).

6. **Run it locally:**
   ```
   npm run dev
   ```

## What's built vs. what's next

**Built:** project structure, Tailwind styling baseline, Supabase
client helpers (browser + server), full database schema with RLS
policies, page skeletons for every screen in SCOPE.md.

**Not built yet — in priority order (matches SCOPE.md's Must Have list):**

1. Google OAuth wiring (login button + callback route)
2. Role-based middleware (`middleware.ts` — currently a passthrough
   stub; this is what actually keeps members out of `/admin`)
3. Real data in the member dashboard (currently mock data)
4. Reflection form submission (currently only logs to console)
5. Admin: session creation/editing form
6. Admin: members list + status toggle
7. Admin: reflections list + average rating

Everything above should be buildable in Claude Code by pointing it at
this repo and SCOPE.md together — the TODOs in each file are written to
be handed to an AI pair-programmer or a human developer either way.
