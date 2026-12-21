import { describe, expect, it } from "vitest";
import { optimizeWorkload } from "./optimizer";
import type { WorkloadInput } from "./costEngine";

const workload: WorkloadInput = {
  id: 1,
  provider: "openai",
  model: "GPT-4.1",
  monthlyRequests: "10000",
  inputTokens: "1000",
  outputTokens: "500",
  cachedShare: "0",
  batchShare: "0",
};

describe("Optimizer", () => {
  it("keeps the current model for frontier quality", () => {
    const result = optimizeWorkload(workload, "frontier", "code");

    expect(result.recommendedModel).toBe("GPT-4.1");
    expect(result.monthlySavings).toBe(0);
    expect(result.taskType).toBe("code");
  });

  it("selects the lowest-cost catalogue candidate for good-enough quality", () => {
    const result = optimizeWorkload(workload, "good-enough", "chat");

    expect(result.optimizedMonthlyCost).toBeLessThanOrEqual(
      result.currentMonthlyCost,
    );
    expect(result.alternatives.length).toBeGreaterThan(0);
    expect(result.taskType).toBe("chat");
  });

  it("selects the lowest-cost catalogue candidate for cheapest quality", () => {
    const result = optimizeWorkload(workload, "cheapest", "classification");

    expect(result.optimizedMonthlyCost).toBeLessThanOrEqual(
      result.currentMonthlyCost,
    );
    expect(result.taskType).toBe("classification");
  });

  it("does not report negative savings", () => {
    const result = optimizeWorkload(workload, "frontier", "code");

    expect(result.monthlySavings).toBeGreaterThanOrEqual(0);
    expect(result.annualSavings).toBeGreaterThanOrEqual(0);
  });
});
