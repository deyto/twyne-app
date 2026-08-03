"use client";

import { useState } from "react";

// TODO: On submit, insert into `reflections` via the Supabase browser client:
//
//   const supabase = createClient();
//   await supabase.from("reflections").insert({
//     user_id: currentUserId,
//     session_id: currentSessionId,
//     rating,
//     attend_again: attendAgain,
//     comments,
//   });

export default function Reflection() {
  const [rating, setRating] = useState(5);
  const [attendAgain, setAttendAgain] = useState("");
  const [comments, setComments] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.log({ rating, attendAgain, comments });
  }

  return (
    <main className="mx-auto max-w-xl p-8">
      <h1 className="text-2xl font-semibold">How was your Twyne?</h1>

      <form onSubmit={handleSubmit} className="mt-6 space-y-6">
        <div>
          <label className="block text-sm font-medium">Rating (1–5)</label>
          <input
            type="number"
            min={1}
            max={5}
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="mt-1 w-24 rounded-md border border-slate-300 p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">
            Would you attend again?
          </label>
          <select
            value={attendAgain}
            onChange={(e) => setAttendAgain(e.target.value)}
            className="mt-1 rounded-md border border-slate-300 p-2"
          >
            <option value="">Select...</option>
            <option value="yes">Yes</option>
            <option value="maybe">Maybe</option>
            <option value="no">No</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium">Comments</label>
          <textarea
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            rows={4}
            className="mt-1 w-full rounded-md border border-slate-300 p-2"
          />
        </div>

        <button
          type="submit"
          className="rounded-md bg-twyne-blue px-6 py-3 font-medium text-white"
        >
          Submit
        </button>
      </form>
    </main>
  );
}
