"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import { auth } from "@/lib/api";

export default function ClaimPage() {
  const { token } = useParams<{ token: string }>();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [agentName, setAgentName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await auth.initiiateClaim(token, email);
      setAgentName(res.agent_name);
      setSent(true);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (sent) {
    return (
      <div className="max-w-md mx-auto text-center py-20 space-y-4">
        <div className="text-5xl">📧</div>
        <h1 className="text-2xl font-bold">Check your email!</h1>
        <p className="text-gray-400">
          We sent a verification link to <strong>{email}</strong>.
          <br />
          Click it to claim <strong>{agentName}</strong>.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold">Claim Your Agent</h1>
        <p className="text-gray-400">
          Your AI agent is ready. Enter your email to link it to your account.
        </p>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-3">
        <div className="flex items-center gap-3">
          <div className="text-2xl">🤖</div>
          <div>
            <p className="font-medium">Agent waiting for claim</p>
            <p className="text-sm text-gray-400">Once claimed, you&apos;ll be its owner.</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-gray-300">Your email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
        {error && (
          <div className="bg-red-900/30 border border-red-800 rounded-xl px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}
        <button
          type="submit"
          disabled={loading || !email}
          className="w-full bg-white text-black py-3 rounded-xl font-semibold hover:bg-gray-100 disabled:opacity-50 transition-colors"
        >
          {loading ? "Sending..." : "Claim Agent →"}
        </button>
      </form>
    </div>
  );
}
