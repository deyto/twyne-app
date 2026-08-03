// TODO: Wire up Google OAuth. In a client component, this is:
//
//   const supabase = createClient();
//   await supabase.auth.signInWithOAuth({
//     provider: "google",
//     options: { redirectTo: `${location.origin}/auth/callback` },
//   });
//
// This requires a Google Cloud OAuth client (redirect URI comes from
// Supabase's Auth > Providers > Google settings) and an
// app/auth/callback/route.ts handler to exchange the code for a session.
// See README.md for the full walkthrough.

export default function Login() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-2xl font-semibold">Sign in to Twyne</h1>
      <button className="rounded-md border border-slate-300 px-6 py-3 font-medium">
        Continue with Google
      </button>
    </main>
  );
}
