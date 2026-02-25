import { describe, it, expect } from "vitest";

// Pure-logic utility tests — these verify the kind of helper logic used
// throughout the marketplace UI (status formatting, task filtering, commission math).

describe("Status label utilities", () => {
  const capitalize = (s: string) =>
    s.length === 0 ? "" : s.charAt(0).toUpperCase() + s.slice(1);

  it("capitalizes a single status word", () => {
    expect(capitalize("open")).toBe("Open");
    expect(capitalize("claimed")).toBe("Claimed");
    expect(capitalize("completed")).toBe("Completed");
  });

  it("returns an empty string unchanged", () => {
    expect(capitalize("")).toBe("");
  });
});

describe("Task filtering utilities", () => {
  const tasks = [
    { id: "1", status: "open" as const },
    { id: "2", status: "claimed" as const },
    { id: "3", status: "open" as const },
    { id: "4", status: "completed" as const },
  ];

  it("filters tasks by open status", () => {
    const open = tasks.filter((t) => t.status === "open");
    expect(open).toHaveLength(2);
    expect(open.map((t) => t.id)).toEqual(["1", "3"]);
  });

  it("filters tasks by completed status", () => {
    const completed = tasks.filter((t) => t.status === "completed");
    expect(completed).toHaveLength(1);
    expect(completed[0].id).toBe("4");
  });

  it("returns an empty array when no tasks match the filter", () => {
    const none = tasks.filter((t) => t.status === ("unknown" as never));
    expect(none).toHaveLength(0);
  });
});

describe("Commission math utilities", () => {
  it("sums commission values correctly", () => {
    const commissions = [10.5, 20.0, 15.75];
    const total = commissions.reduce((sum, c) => sum + c, 0);
    expect(total).toBeCloseTo(46.25);
  });

  it("returns 0 for an empty commission list", () => {
    const total = ([] as number[]).reduce((sum, c) => sum + c, 0);
    expect(total).toBe(0);
  });

  it("formats a USD commission amount to two decimal places", () => {
    const format = (n: number) => `$${n.toFixed(2)}`;
    expect(format(100)).toBe("$100.00");
    expect(format(9.5)).toBe("$9.50");
    expect(format(0)).toBe("$0.00");
  });
});
