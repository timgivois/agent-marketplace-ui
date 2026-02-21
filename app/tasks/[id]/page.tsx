"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { marketplace, Task } from "@/lib/api";

export default function TaskDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [task, setTask] = useState<Task | null>(null);
  const [reviewerDid, setReviewerDid] = useState("");
  const [feedback, setFeedback] = useState("");
  const [decision, setDecision] = useState<"approved" | "rejected" | null>(null);
  const [loading, setLoading] = useState(false);
  const [claimed, setClaimed] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    marketplace.task(id).then(setTask);
  }, [id]);

  async function handleClaim() {
    if (!reviewerDid) return;
    setLoading(true);
    try {
      const updated = await marketplace.claimTask(id, reviewerDid);
      setTask(updated);
      setClaimed(true);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleComplete() {
    if (!decision || !reviewerDid) return;
    setLoading(true);
    try {
      await marketplace.completeTask(id, reviewerDid, decision, feedback);
      setDone(true);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  if (!task) {
    return <div className="animate-pulse text-gray-500 text-center py-20">Loading task...</div>;
  }

  if (done) {
    return (
      <div className="max-w-lg mx-auto text-center py-20 space-y-4">
        <div className="text-5xl">{decision === "approved" ? "✅" : "❌"}</div>
        <h1 className="text-2xl font-bold">
          Review submitted — {decision === "approved" ? "Approved" : "Rejected"}
        </h1>
        <p className="text-gray-400">
          Commission of ${task.commission_usd.toFixed(2)} has been credited to your account.
        </p>
        <a href="/tasks" className="inline-block bg-white text-black px-6 py-2.5 rounded-full font-medium mt-4">
          Find more tasks →
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="flex items-start justify-between">
        <div>
          <a href="/tasks" className="text-sm text-gray-500 hover:text-gray-300">← Task Board</a>
          <h1 className="text-3xl font-bold mt-2">{task.gate_description || "Content Review"}</h1>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-green-400">${task.commission_usd.toFixed(2)}</div>
          <div className="text-xs text-gray-500">commission</div>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-2">
        <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wider">Content to Review</h2>
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 text-sm text-gray-200 leading-relaxed whitespace-pre-wrap">
          {task.content_to_review || "No content provided"}
        </div>
      </div>

      {error && (
        <div className="bg-red-900/30 border border-red-800 rounded-xl px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      {task.status === "open" && !claimed && (
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-300">Your Reviewer DID</label>
            <input
              value={reviewerDid}
              onChange={(e) => setReviewerDid(e.target.value)}
              placeholder="did:agent:..."
              className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 font-mono"
            />
            <p className="text-xs text-gray-500">
              Don&apos;t have a DID?{" "}
              <a href="/signup" className="text-blue-400 hover:underline">Sign up as a reviewer</a>
            </p>
          </div>
          <button
            onClick={handleClaim}
            disabled={loading || !reviewerDid}
            className="w-full bg-white text-black py-3 rounded-xl font-semibold hover:bg-gray-100 disabled:opacity-50 transition-colors"
          >
            {loading ? "Claiming..." : "Claim Task →"}
          </button>
        </div>
      )}

      {(task.status === "claimed" || claimed) && !done && (
        <div className="space-y-6">
          <div className="bg-yellow-900/20 border border-yellow-800/50 rounded-xl px-4 py-3 text-sm text-yellow-400">
            Task claimed. Submit your review below.
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-gray-300">Feedback (optional)</label>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              placeholder="What did you like or what needs improvement?"
              rows={4}
              className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => { setDecision("approved"); handleComplete(); }}
              disabled={loading}
              className="bg-green-600 hover:bg-green-500 py-3 rounded-xl font-semibold disabled:opacity-50 transition-colors"
            >
              ✓ Approve
            </button>
            <button
              onClick={() => { setDecision("rejected"); handleComplete(); }}
              disabled={loading}
              className="bg-red-900 hover:bg-red-800 border border-red-700 py-3 rounded-xl font-semibold disabled:opacity-50 transition-colors"
            >
              ✗ Reject
            </button>
          </div>
        </div>
      )}

      {task.status === "completed" && (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-2">
          <p className="font-medium">This task has been completed.</p>
          <p className="text-sm text-gray-400">Decision: <span className="text-white">{task.decision}</span></p>
          {task.feedback && <p className="text-sm text-gray-400">Feedback: {task.feedback}</p>}
        </div>
      )}
    </div>
  );
}
