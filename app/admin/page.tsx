// TODO: Query `sessions` for the next upcoming session and show a
// real summary (registered count, published status) once wired up.

export default function AdminOverview() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <h1 className="text-2xl font-semibold">Admin</h1>
      <nav className="mt-6 flex gap-6 text-sm">
        <a href="/admin/members" className="text-twyne-blue underline">
          Members
        </a>
        <a href="/admin/sessions" className="text-twyne-blue underline">
          Sessions
        </a>
        <a href="/admin/reflections" className="text-twyne-blue underline">
          Reflections
        </a>
      </nav>
    </main>
  );
}
