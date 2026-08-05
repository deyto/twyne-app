// TODO: Replace this mock data with a real query:
//
//   const supabase = createClient();
//   const { data: session } = await supabase
//     .from("sessions")
//     .select("*")
//     .eq("published", true)
//     .gte("date", new Date().toISOString())
//     .order("date", { ascending: true })
//     .limit(1)
//     .single();

const nextSession = {
  date: "Thursday, July 24",
  startTime: "7:00 PM",
  prompt: "What's a small thing that made you smile this week?",
  zoomUrl: "https://us06web.zoom.us/j/7335101910",
};

export default function Dashboard() {
  return (
    <main className="mx-auto max-w-xl p-8">
      <h1 className="text-2xl font-semibold">Your next Twyne</h1>

      <div className="mt-6 rounded-lg border border-slate-200 p-6">
        <p className="text-lg font-medium">{nextSession.date}</p>
        <p className="text-slate-600">{nextSession.startTime}</p>
        <p className="mt-4 italic text-slate-700">
          &ldquo;{nextSession.prompt}&rdquo;
        </p>
        <a
          href={nextSession.zoomUrl}
          className="mt-6 inline-block rounded-md bg-twyne-blue px-6 py-3 font-medium text-white"
        >
          Join Twyne
        </a>
      </div>

      <a
        href="/dashboard/reflection"
        className="mt-6 inline-block text-sm text-twyne-blue underline"
      >
        Submit a reflection from last week
      </a>
    </main>
  );
}
