export default function Landing() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
      <h1 className="text-4xl font-bold text-twyne-blue">Twyne</h1>
      <p className="max-w-sm text-slate-600">
        Where local connections flourish.
      </p>
      <a
        href="/login"
        className="mt-4 rounded-md bg-twyne-blue px-6 py-3 font-medium text-white"
      >
        Sign in
      </a>
    </main>
  );
}
