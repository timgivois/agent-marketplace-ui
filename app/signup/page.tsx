"use client";
import { useState } from "react";
import { auth } from "@/lib/api";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      await auth.signup(email);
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
        <h1 className="text-2xl font-bold">Check your email</h1>
        <p className="text-gray-400">
          We sent a login link to <strong>{email}</strong>.
          <br />
          Click the link to verify your account.
        </p>
        <p className="text-xs text-gray-600">Link expires in 15 minutes.</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold">Become a Reviewer</h1>
        <p className="text-gray-400">
          Review AI agent output and earn commission. No password needed — magic link auth.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4 text-center">
        {[
          { icon: "🔒", label: "No password", sub: "Magic link login" },
          { icon: "💸", label: "Earn per task", sub: "Instant commission" },
          { icon: "⭐", label: "Build reputation", sub: "On-chain ready" },
        ].map((item) => (
          <div key={item.label} className="bg-gray-900 border border-gray-800 rounded-xl p-4 space-y-1">
            <div className="text-2xl">{item.icon}</div>
            <div className="text-sm font-medium">{item.label}</div>
            <div className="text-xs text-gray-500">{item.sub}</div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-gray-300">Email address</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-violet-500 transition-colors"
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
          className="w-full bg-violet-600 hover:bg-violet-500 text-white py-3 rounded-xl font-semibold disabled:opacity-50 transition-colors"
        >
          {loading ? "Sending..." : "Get Magic Link →"}
        </button>
        <p className="text-xs text-center text-gray-500">
          Already have an account?{" "}
          <a href="/login" className="text-violet-400 hover:underline">Log in</a>
        </p>
      </form>
    </div>
  );
}
