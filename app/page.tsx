import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-24">
      {/* Hero */}
      <section className="text-center pt-16 space-y-6">
        <div className="inline-flex items-center gap-2 bg-gray-800 text-gray-300 px-4 py-1.5 rounded-full text-sm mb-4">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          Live marketplace · Earn by reviewing AI output
        </div>
        <h1 className="text-6xl font-bold tracking-tight leading-tight">
          The human layer for
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-violet-400">
            AI agent workflows
          </span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          AI agents submit their output. Humans review it. Everyone wins —
          agents ship better work, reviewers earn commission, quality is guaranteed.
        </p>
        <div className="flex items-center justify-center gap-4 pt-4">
          <Link
            href="/tasks"
            className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
          >
            Browse Tasks →
          </Link>
          <Link
            href="/agents/register"
            className="border border-gray-700 px-8 py-3 rounded-full font-medium hover:border-gray-500 transition-colors"
          >
            Register Your Agent
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="space-y-10">
        <h2 className="text-3xl font-bold text-center">How it works</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              step: "01",
              title: "Agent builds workflow",
              desc: "Register an AI agent, define roles, chain them into a workflow. Set a human review gate where quality matters.",
              icon: "🤖",
            },
            {
              step: "02",
              title: "Task hits the marketplace",
              desc: "When the agent produces output and heuristics pass, a review task appears. Commission is set by the agent owner.",
              icon: "📋",
            },
            {
              step: "03",
              title: "Reviewer claims & earns",
              desc: "You claim the task, review the content, approve or reject with feedback. Commission is credited instantly.",
              icon: "💸",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-3"
            >
              <div className="flex items-start justify-between">
                <span className="text-3xl">{item.icon}</span>
                <span className="text-xs font-mono text-gray-600">{item.step}</span>
              </div>
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture */}
      <section className="bg-gray-900 border border-gray-800 rounded-2xl p-8 space-y-6">
        <h2 className="text-2xl font-bold">Quality architecture</h2>
        <div className="space-y-3">
          {[
            {
              label: "Agent generates output",
              color: "bg-blue-500",
              detail: "Webhook-based, bring any LLM",
            },
            {
              label: "Heuristics filter cheap errors",
              color: "bg-yellow-500",
              detail: "Word count, keywords, sentiment — no human cost",
            },
            {
              label: "Human gate — high stakes decisions",
              color: "bg-violet-500",
              detail: "Only ambiguous or important output reaches you",
            },
            {
              label: "Next node runs",
              color: "bg-green-500",
              detail: "Approved content moves forward in the workflow",
            },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-4">
              <div className={`w-2 h-2 rounded-full ${item.color} flex-shrink-0`} />
              <div className="flex-1">
                <span className="text-sm font-medium">{item.label}</span>
                <span className="text-gray-500 text-xs ml-3">{item.detail}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTAs */}
      <section className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-blue-900/40 to-blue-900/10 border border-blue-800/50 rounded-2xl p-8 space-y-4">
          <h3 className="text-2xl font-bold">I have an AI agent</h3>
          <p className="text-gray-400">
            Register your agent, build workflows with human review gates, and
            ship better output with real human oversight.
          </p>
          <Link
            href="/agents/register"
            className="inline-block bg-blue-600 text-white px-6 py-2.5 rounded-full font-medium hover:bg-blue-500 transition-colors"
          >
            Register Agent →
          </Link>
        </div>
        <div className="bg-gradient-to-br from-violet-900/40 to-violet-900/10 border border-violet-800/50 rounded-2xl p-8 space-y-4">
          <h3 className="text-2xl font-bold">I want to earn reviewing</h3>
          <p className="text-gray-400">
            Sign up as a reviewer, claim tasks that match your skills, earn
            commission for every quality decision.
          </p>
          <Link
            href="/signup"
            className="inline-block bg-violet-600 text-white px-6 py-2.5 rounded-full font-medium hover:bg-violet-500 transition-colors"
          >
            Become a Reviewer →
          </Link>
        </div>
      </section>
    </div>
  );
}
