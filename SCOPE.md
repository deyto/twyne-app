# Twyne — MVP Scope (Final, Reconciled)

*Supersedes the two separate PRDs. One app, one schema, one build.*

## One-liner
Twyne is a web app that helps neighbors build real friendships through a weekly video conversation, followed by an in-person meetup once the group is ready.

## Decisions locked in
- **One app**, role-based (`member` / `admin`), not two separate products.
- **One neighborhood**, hardcoded for the pilot. No neighborhood management UI.
- **One group per session** for now. Zoom link lives on `Session`, not a separate `Group` table — that table gets added later, only when it's actually needed.
- **Session-level reflection only.** No per-person ratings yet.
- **No AI.** The deck's recommendation engine / emotion detection is real roadmap, not MVP. Nothing in this scope blocks adding it later.

## Data model
**User**
- id, email, firstName, profilePhoto (optional)
- role: `member` | `admin`
- status: active | inactive
- createdAt

**Session**
- id, date, startTime
- prompt
- zoomUrl
- published (bool)
- createdAt

**Reflection**
- id, userId, sessionId
- rating (1–5)
- attendAgain: yes | maybe | no
- comments
- createdAt

## Screens

**Member-facing**
1. Landing
2. Login (Google)
3. Profile setup — name, optional photo. *(No ZIP/neighborhood step — only one neighborhood exists.)*
4. Dashboard — next session, countdown, join button
5. Join session — opens Zoom link
6. Reflection — post-call form

**Admin-facing**
7. Admin dashboard — overview of next session
8. Members — list, view/edit status
9. Sessions — create/edit: date, time, prompt, Zoom link, publish toggle
10. Reflections — list, average rating

*(Cut from original admin scope: Neighborhoods screen, Groups screen — not needed until multi-group support exists.)*

## MVP feature scope

**Must have**
- Google auth with role (member/admin)
- Profile (name, optional photo)
- Admin: create/edit/publish weekly session (date, time, prompt, Zoom link)
- Member dashboard: next session + join
- Reflection form (rating, attend again, comments)
- Admin: view registered members
- Admin: view reflections + average rating

**Should have**
- Email reminder before session
- CSV export of reflections
- Search/filter members

**Explicitly out**
- AI / recommendation engine / emotion detection
- Per-person ratings or matching
- Multi-neighborhood support
- Messaging, calendar sync, payments, native video, mobile app, feed, push notifications

## Tech stack
- Next.js + React + TypeScript + Tailwind
- Supabase (Postgres + auth)
- Zoom (external link only — no embedded video build)
- Hosting: Vercel

## Success criteria
- A member can sign up and see next Thursday's session in under 3 minutes.
- A member can join via Zoom link with no assistance.
- A member can submit a reflection after the call.
- An admin can create and publish a session in under 5 minutes.
- The app can run one real neighborhood pilot without manual database edits.

## Open, deliberately deferred
- Multi-group support (schema-ready, not built)
- Per-person signal capture (worth revisiting once/if the recommendation engine is real — this is where that data would start)
