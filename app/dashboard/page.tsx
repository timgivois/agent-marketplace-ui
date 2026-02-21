"use client";
import { useEffect, useState } from "react";
import { marketplace, Task, Reviewer } from "@/lib/api";

export default function DashboardPage() {
  const [reviewerDid, setReviewerDid] = useState("");
  const [reviewer, setReviewer] = useState<Reviewer | null>(null);
  const [myTasks, setMyTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function loadDashboard() {
    if (!reviewerDid) return;
    setLoading(true);
    setError("");
    try {
      const [rev, allTasks] = await Promise.all([
        marketplace.reviewer(reviewerDid),
        marketplace.tasks(),
      ]);
      setReviewer(rev);
      setMyTasks(allTasks.filter((t) => t.reviewer_did === reviewerDid));
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  if (!reviewer) {
    return (
      <div className="max-w-md mx-auto space-y-8">
        <div>
          <h1 className="text-4xl font-bold">Reviewer Dashboard</h1>
          <p className="text-gray-400 mt-2">Enter your DID to view your stats.</p>
        </div>
        <div className="space-y-4">
          <input
            value={reviewerDid}
            onChange={(e) => setReviewerDid(e.target.value)}
            placeholder="did:agent:..."
            className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm font-mono focus:outline-none focus:border-violet-500"
          />
          {error && (
            <div className="bg-red-900/30 border border-red-800 rounded-xl px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}
          <button
            onClick={loadDashboard}
            disabled={loading || !reviewerDid}
            className="w-full bg-violet-600 hover:bg-violet-500 py-3 rounded-xl font-semibold disabled:opacity-50 transition-colors"
          >
            {loading ? "Loading..." : "View Dashboard →"}
          </button>
        </div>
        <p className="text-sm text-center text-gray-500">
          Not a reviewer yet?{" "}
          <a href="/signup" className="text-violet-400 hover:underline">Sign up →</a>
        </p>
      </div>
    );
  }

  const openTasks = myTasks.filter((t) => t.status === "claimed");
  const completedTasks = myTasks.filter((t) => t.status === "completed");

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-4xl font-bold">{reviewer.display_name}</h1>
          <p className="text-gray-500 font-mono text-sm mt-1">{reviewer.did.slice(0, 40)}...</p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-violet-400">{reviewer.reputation_score.toFixed(1)}</div>
          <div className="text-xs text-gray-500">reputation</div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Tasks completed", value: reviewer.tasks_completed, color: "text-white" },
          {
            label: "Approval ratio",
            value: `${(reviewer.tasks_approved_ratio * 100).toFixed(0)}%`,
            color: "text-green-400",
          },
          { label: "Total earned", value: `$${reviewer.total_earned.toFixed(2)}`, color: "text-yellow-400" },
          { label: "Open tasks", value: openTasks.length, color: "text-blue-400" },
        ].map((s) => (
          <div key={s.label} className="bg-gray-900 border border-gray-800 rounded-xl p-4">
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-gray-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Specializations */}
      {reviewer.specializations.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          {reviewer.specializations.map((s) => (
            <span key={s} className="bg-gray-800 border border-gray-700 px-3 py-1 rounded-full text-xs text-gray-300">
              {s}
            </span>
          ))}
        </div>
      )}

      {/* Active tasks */}
      {openTasks.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Active Tasks ({openTasks.length})</h2>
          <div className="space-y-3">
            {openTasks.map((task) => (
              <div key={task.id} className="bg-gray-900 border border-yellow-800/50 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <p className="font-medium">{task.gate_description || "Content Review"}</p>
                  <p className="text-xs text-gray-500">Claimed · ${task.commission_usd.toFixed(2)}</p>
                </div>
                <a
                  href={`/tasks/${task.id}`}
                  className="bg-white text-black px-4 py-1.5 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors"
                >
                  Review →
                </a>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recent completed */}
      {completedTasks.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Completed ({completedTasks.length})</h2>
          <div className="space-y-2">
            {completedTasks.slice(0, 10).map((task) => (
              <div key={task.id} className="bg-gray-900 border border-gray-800 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{task.gate_description || "Content Review"}</p>
                  <p className="text-xs text-gray-500">
                    {task.decision === "approved" ? "✓ Approved" : "✗ Rejected"} ·{" "}
                    {task.completed_at && new Date(task.completed_at).toLocaleDateString()}
                  </p>
                </div>
                <span className="text-sm font-bold text-green-400">+${task.commission_usd.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {myTasks.length === 0 && (
        <div className="text-center py-12 text-gray-500 space-y-2">
          <div className="text-4xl">📭</div>
          <p>No tasks yet.</p>
          <a href="/tasks" className="inline-block text-violet-400 hover:underline text-sm">
            Browse open tasks →
          </a>
        </div>
      )}
    </div>
  );
}
