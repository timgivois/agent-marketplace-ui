import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock responses matching the MarketplaceStats shape from api.ts
const mockStatsResponse = {
  reviewers: 3,
  tasks: { open: 5, claimed: 2, completed: 3, total: 10 },
  total_commission_paid_usd: 100,
};

const mockClaimResponse = {
  message: "ok",
  agent_name: "TestAgent",
  agent_did: "did:example:123",
};

describe("API client", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.resetModules();
  });

  describe("API_BASE default", () => {
    it("defaults to http://localhost:8000 when NEXT_PUBLIC_API_URL is not set", async () => {
      // Ensure the env var is absent so the default kicks in
      delete process.env.NEXT_PUBLIC_API_URL;
      vi.resetModules();

      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockStatsResponse,
      });

      const { marketplace } = await import("../api");
      await marketplace.stats();

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("http://localhost:8000"),
        expect.any(Object)
      );
    });
  });

  describe("marketplace.stats()", () => {
    it("calls the correct endpoint /marketplace/stats", async () => {
      vi.resetModules();
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockStatsResponse,
      });

      const { marketplace } = await import("../api");
      const result = await marketplace.stats();

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("/marketplace/stats"),
        expect.any(Object)
      );
      expect(result).toEqual(mockStatsResponse);
    });

    it("uses GET method (no body) for stats", async () => {
      vi.resetModules();
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockStatsResponse,
      });

      const { marketplace } = await import("../api");
      await marketplace.stats();

      const [, options] = (global.fetch as ReturnType<typeof vi.fn>).mock.calls[0];
      // stats() passes no method override — defaults to GET
      expect(options?.method).toBeUndefined();
    });

    it("throws when the server returns a non-ok response", async () => {
      vi.resetModules();
      global.fetch = vi.fn().mockResolvedValue({
        ok: false,
        statusText: "Internal Server Error",
        json: async () => ({ detail: "Something went wrong" }),
      });

      const { marketplace } = await import("../api");
      await expect(marketplace.stats()).rejects.toThrow("Something went wrong");
    });
  });

  describe("auth.initiiateClaim()", () => {
    it("calls the correct endpoint /auth/claim/:token with POST", async () => {
      vi.resetModules();
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockClaimResponse,
      });

      const { auth } = await import("../api");
      const result = await auth.initiiateClaim("token123", "user@example.com");

      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining("/auth/claim/token123"),
        expect.objectContaining({ method: "POST" })
      );
      expect(result).toEqual(mockClaimResponse);
    });

    it("sends email in the request body", async () => {
      vi.resetModules();
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockClaimResponse,
      });

      const { auth } = await import("../api");
      await auth.initiiateClaim("abc", "agent@test.com");

      const [, options] = (global.fetch as ReturnType<typeof vi.fn>).mock.calls[0];
      expect(options?.body).toContain("agent@test.com");
    });
  });

  describe("request error handling", () => {
    it("uses statusText as fallback when error detail is missing", async () => {
      vi.resetModules();
      global.fetch = vi.fn().mockResolvedValue({
        ok: false,
        statusText: "Not Found",
        json: async () => ({}),
      });

      const { marketplace } = await import("../api");
      await expect(marketplace.stats()).rejects.toThrow("Request failed");
    });

    it("includes credentials in every request", async () => {
      vi.resetModules();
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockStatsResponse,
      });

      const { marketplace } = await import("../api");
      await marketplace.stats();

      const [, options] = (global.fetch as ReturnType<typeof vi.fn>).mock.calls[0];
      expect(options?.credentials).toBe("include");
    });

    it("sets Content-Type: application/json on every request", async () => {
      vi.resetModules();
      global.fetch = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockStatsResponse,
      });

      const { marketplace } = await import("../api");
      await marketplace.stats();

      const [, options] = (global.fetch as ReturnType<typeof vi.fn>).mock.calls[0];
      expect(options?.headers).toMatchObject({
        "Content-Type": "application/json",
      });
    });
  });
});
