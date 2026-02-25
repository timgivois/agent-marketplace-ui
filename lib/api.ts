const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

const TIMEOUT_MS = 15_000;

async function fetchWithTimeout(url: string, options: RequestInit = {}): Promise<Response> {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    return response;
  } catch (err) {
    if ((err as Error).name === "AbortError") {
      throw new Error("Request timed out after 15 seconds");
    }
    throw err;
  } finally {
    clearTimeout(id);
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const res = await fetchWithTimeout(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...options.headers },
    credentials: "include",
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail || "Request failed");
  }
  return res.json();
}

// ── Auth ──────────────────────────────────────────

export const auth = {
  registerAgent: (name: string, description?: string) =>
    request<{
      did: string;
      name: string;
      api_key: string;
      claim_url: string;
      important: string;
    }>("/auth/agents/register", {
      method: "POST",
      body: JSON.stringify({ name, description }),
    }),

  signup: (email: string) =>
    request<{ message: string }>("/auth/signup", {
      method: "POST",
      body: JSON.stringify({ email }),
    }),

  login: (email: string) =>
    request<{ message: string }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email }),
    }),

  verify: (token: string, purpose: string) =>
    request<{ session_token: string; user: User; message: string }>(
      `/auth/verify?token=${token}&purpose=${purpose}`
    ),

  me: () => request<User>("/auth/me"),

  initiateClaim: (claimToken: string, email: string) =>
    request<{ message: string; agent_name: string; agent_did: string }>(
      `/auth/claim/${claimToken}`,
      { method: "POST", body: JSON.stringify({ email }) }
    ),
};

// ── Marketplace ──────────────────────────────────

export const marketplace = {
  tasks: (status?: string) =>
    request<Task[]>(`/marketplace/tasks${status ? `?status=${status}` : ""}`),

  task: (id: string) => request<Task>(`/marketplace/tasks/${id}`),

  stats: () => request<MarketplaceStats>("/marketplace/stats"),

  leaderboard: () => request<LeaderboardEntry[]>("/marketplace/leaderboard"),

  registerReviewer: (
    did: string,
    displayName: string,
    bio?: string,
    specializations?: string[],
    apiKey?: string
  ) =>
    request<Reviewer>("/marketplace/reviewers", {
      method: "POST",
      headers: apiKey ? { Authorization: `Bearer ${apiKey}` } : {},
      body: JSON.stringify({ did, display_name: displayName, bio, specializations }),
    }),

  claimTask: (taskId: string, reviewerDid: string) =>
    request<Task>(`/marketplace/tasks/${taskId}/claim`, {
      method: "POST",
      body: JSON.stringify({ reviewer_did: reviewerDid }),
    }),

  completeTask: (
    taskId: string,
    reviewerDid: string,
    decision: "approved" | "rejected",
    feedback?: string
  ) =>
    request<Task>(`/marketplace/tasks/${taskId}/complete`, {
      method: "POST",
      body: JSON.stringify({ reviewer_did: reviewerDid, decision, feedback }),
    }),

  reviewer: (did: string) => request<Reviewer>(`/marketplace/reviewers/${did}`),
};

// ── Types ──────────────────────────────────────────

export interface User {
  id: string;
  email: string;
  name?: string;
  role: string;
  email_verified: boolean;
}

export interface Task {
  id: string;
  gate_id: string;
  reviewer_did?: string;
  status: "open" | "claimed" | "completed";
  commission_usd: number;
  content_to_review?: string;
  gate_description?: string;
  decision?: string;
  feedback?: string;
  claimed_at?: string;
  completed_at?: string;
  created_at: string;
}

export interface Reviewer {
  did: string;
  display_name: string;
  bio?: string;
  specializations: string[];
  reputation_score: number;
  tasks_completed: number;
  tasks_approved_ratio: number;
  total_earned: number;
  is_active: boolean;
}

export interface MarketplaceStats {
  reviewers: number;
  tasks: {
    open: number;
    claimed: number;
    completed: number;
    total: number;
  };
  total_commission_paid_usd: number;
}

export interface LeaderboardEntry {
  rank: number;
  did: string;
  display_name: string;
  reputation_score: number;
  tasks_completed: number;
  total_earned: number;
}
