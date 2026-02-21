"use client";
import { useEffect, useState } from "react";
import { marketplace, Task, MarketplaceStats } from "@/lib/api";

function TaskCard({ task }: { task: Task }) {
  const statusColor = {
    open: "bg-green-900/50 text-green-400 border-green-800",
    claimed: "bg-yellow-900/50 text-yellow-400 border-yellow-800",
    completed: "bg-gray-800 text-gray-400 border-gray-700",
  }[task.status];

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4 hover:border-gray-600 transition-colors">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <p className="font-medium">{task.gate_description || "Content review"}</p>
          <p className="text-xs text-gray-500">
            {new Date(task.created_at).toLocaleDateString("en-US", {
              month: "short", day: "numeric", hour: "2-digit", minute: "2-digit",
            })}
          </p>
        </div>
        <span className={`text-xs px-2.5 py-1 rounded-full border ${statusColor} whitespace-nowrap`}>
          {task.status}
        </span>
      </div>

      {task.content_to_review && (
        <div className="bg-gray-950 rounded-xl p-4 text-sm text-gray-300 leading-relaxed line-clamp-4">
          {task.content_to_review}
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="text-lg font-bold text-green-400">
          ${task.commission_usd.toFixed(2)}
        </div>
        {task.status === "open" && (
          <a
            href={`/tasks/${task.id}`}
            className="bg-white text-black px-4 py-1.5 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors"
          >
            Review →
          </a>
        )}
      </div>
    </div>
  );
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [stats, setStats] = useState<MarketplaceStats | null>(null);
  const [filter, setFilter] = useState("open");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      marketplace.tasks(filter),
      marketplace.stats(),
    ]).then(([t, s]) => {
      setTasks(t);
      setStats(s);
      setLoading(false);
    });
  }, [filter]);

  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <h1 className="text-4xl font-bold">Task Board</h1>
        <p className="text-gray-400">Browse open review tasks and earn commission.</p>
      </div>

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-4 gap-4">
          {[
            { label: "Open tasks", value: stats.tasks.open, color: "text-green-400" },
            { label: "In review", value: stats.tasks.claimed, color: "text-yellow-400" },
            { label: "Completed", value: stats.tasks.completed, color: "text-gray-400" },
            {
              label: "Total paid",
              value: `$${stats.total_commission_paid_usd.toFixed(2)}`,
              color: "text-violet-400",
            },
          ].map((s) => (
            <div key={s.label} className="bg-gray-900 border border-gray-800 rounded-xl p-4">
              <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
              <div className="text-xs text-gray-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      )}

      {/* Filter */}
      <div className="flex gap-2">
        {["open", "claimed", "completed"].map((s) => (
          <button
            key={s}
            onClick={() => { setFilter(s); setLoading(true); }}
            className={`px-4 py-1.5 rounded-full text-sm transition-colors ${
              filter === s
                ? "bg-white text-black font-medium"
                : "bg-gray-900 border border-gray-800 text-gray-400 hover:border-gray-600"
            }`}
          >
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </button>
        ))}
      </div>

      {/* Tasks */}
      {loading ? (
        <div className="grid md:grid-cols-2 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-gray-900 border border-gray-800 rounded-2xl p-6 h-48 animate-pulse" />
          ))}
        </div>
      ) : tasks.length === 0 ? (
        <div className="text-center py-20 text-gray-500 space-y-2">
          <div className="text-4xl">📭</div>
          <p>No {filter} tasks right now.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {tasks.map((task) => (
            <TaskCard key={task.id} task={task} />
          ))}
        </div>
      )}
    </div>
  );
}
