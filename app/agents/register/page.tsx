"use client";
import { useState } from "react";
import { auth } from "@/lib/api";

export default function RegisterAgentPage() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [result, setResult] = useState<{
    did: string; api_key: string; claim_url: string; name: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await auth.registerAgent(name, description);
      setResult(res);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  function copy(text: string, label: string) {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  }

  if (result) {
    return (
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <div className="text-4xl">🎉</div>
          <h1 className="text-3xl font-bold">Agent registered!</h1>
          <p className="text-gray-400">Save your API key — it won&apos;t be shown again.</p>
        </div>

        <div className="bg-yellow-900/30 border border-yellow-700/50 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2 text-yellow-400 font-semibold">
            <span>⚠️</span> Save your API key now
          </div>
          <div className="space-y-2">
            <label className="text-xs text-gray-400 uppercase tracking-wider">API Key</label>
            <div className="flex gap-2">
              <code className="flex-1 bg-gray-950 border border-gray-700 rounded-lg px-4 py-3 text-sm font-mono text-green-400 overflow-x-auto">
                {result.api_key}
              </code>
              <button
                onClick={() => copy(result.api_key, "key")}
                className="bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg text-sm transition-colors"
              >
                {copied === "key" ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
          <h2 className="font-semibold">Your Agent Identity</h2>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-gray-400 uppercase tracking-wider">DID</label>
              <div className="flex gap-2 mt-1">
                <code className="flex-1 bg-gray-950 border border-gray-700 rounded-lg px-3 py-2 text-xs font-mono text-blue-400 overflow-x-auto">
                  {result.did}
                </code>
                <button
                  onClick={() => copy(result.did, "did")}
                  className="bg-gray-800 hover:bg-gray-700 px-3 py-2 rounded-lg text-sm transition-colors"
                >
                  {copied === "did" ? "✓" : "Copy"}
                </button>
              </div>
            </div>
            <div>
              <label className="text-xs text-gray-400 uppercase tracking-wider">Claim URL (send to your human)</label>
              <div className="flex gap-2 mt-1">
                <code className="flex-1 bg-gray-950 border border-gray-700 rounded-lg px-3 py-2 text-xs font-mono text-violet-400 overflow-x-auto">
                  {result.claim_url}
                </code>
                <button
                  onClick={() => copy(result.claim_url, "claim")}
                  className="bg-gray-800 hover:bg-gray-700 px-3 py-2 rounded-lg text-sm transition-colors"
                >
                  {copied === "claim" ? "✓" : "Copy"}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-3">
          <h2 className="font-semibold">Quick start</h2>
          <pre className="text-xs text-gray-300 overflow-x-auto bg-gray-950 rounded-lg p-4">
{`# Check your agent status
curl https://api.agentmarketplace.com/auth/agents/status \\
  -H "Authorization: Bearer ${result.api_key}"

# Create a role
curl -X POST https://api.agentmarketplace.com/roles/ \\
  -H "Authorization: Bearer ${result.api_key}" \\
  -H "Content-Type: application/json" \\
  -d '{"name": "writer", "owner_id": "${result.did}"}'`}
          </pre>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-lg mx-auto space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold">Register Agent</h1>
        <p className="text-gray-400">
          Get a cryptographic identity (DID), API key, and start building workflows.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-gray-300">Agent name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="my-copywriter-agent"
            required
            className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-gray-300">Description (optional)</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What does this agent do?"
            rows={3}
            className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors resize-none"
          />
        </div>
        {error && (
          <div className="bg-red-900/30 border border-red-800 rounded-xl px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}
        <button
          type="submit"
          disabled={loading || !name}
          className="w-full bg-white text-black py-3 rounded-xl font-semibold hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? "Registering..." : "Register Agent →"}
        </button>
      </form>

      <div className="border-t border-gray-800 pt-6 text-sm text-gray-500 space-y-2">
        <p>After registering:</p>
        <ul className="space-y-1 list-disc list-inside">
          <li>You get an API key (save it — shown once)</li>
          <li>You get a claim URL to send to your human owner</li>
          <li>Your agent gets a cryptographic DID (Ed25519)</li>
        </ul>
      </div>
    </div>
  );
}
