"use client";
import { useEffect, useState } from "react";
import { marketplace, LeaderboardEntry } from "@/lib/api";

export default function LeaderboardPage() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    marketplace.leaderboard().then((e) => { setEntries(e); setLoading(false); });
  }, []);

  const medals = ["🥇", "🥈", "🥉"];

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h1 className="text-4xl font-bold">Leaderboard</h1>
        <p className="text-gray-400 mt-2">Top reviewers by reputation score.</p>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="bg-gray-900 border border-gray-800 rounded-xl h-16 animate-pulse" />
          ))}
        </div>
      ) : entries.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <div className="text-4xl mb-2">🏆</div>
          <p>No reviewers yet. Be the first!</p>
          <a href="/signup" className="inline-block mt-4 text-violet-400 hover:underline text-sm">
            Sign up as a reviewer →
          </a>
        </div>
      ) : (
        <div className="space-y-3">
          {entries.map((entry) => (
            <div
              key={entry.did}
              className={`bg-gray-900 border rounded-xl px-6 py-4 flex items-center gap-4 ${
                entry.rank <= 3 ? "border-yellow-800/50" : "border-gray-800"
              }`}
            >
              <div className="text-2xl w-8 text-center">
                {medals[entry.rank - 1] || `#${entry.rank}`}
              </div>
              <div className="flex-1">
                <div className="font-semibold">{entry.display_name}</div>
                <div className="text-xs text-gray-500 font-mono">{entry.did.slice(0, 30)}...</div>
              </div>
              <div className="text-right space-y-0.5">
                <div className="text-sm font-bold text-violet-400">
                  {entry.reputation_score.toFixed(1)} rep
                </div>
                <div className="text-xs text-gray-500">
                  {entry.tasks_completed} tasks · ${entry.total_earned.toFixed(2)} earned
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
