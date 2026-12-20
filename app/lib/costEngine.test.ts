import { describe, expect, it } from "vitest";
import {
  calculateWorkloadCost,
  calculateTotalCost,
  formatCurrency,
  type WorkloadInput,
  type ModelPricing,
} from "./costEngine";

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

const pricing: ModelPricing = {
  provider: "openai",
  model: "GPT-4.1",
  inputPerMillion: 2,
  outputPerMillion: 8,
  source: "Test pricing",
};

describe("Cost Engine", () => {
  it("calculates input cost correctly", () => {
    const result = calculateWorkloadCost(workload, pricing);
    expect(result.inputCost).toBe(20);
  });

  it("calculates output cost correctly", () => {
    const result = calculateWorkloadCost(workload, pricing);
    expect(result.outputCost).toBe(40);
  });

  it("calculates total cost correctly", () => {
    const result = calculateWorkloadCost(workload, pricing);
    expect(result.totalCost).toBe(60);
  });

  it("applies cached input pricing without double counting tokens", () => {
    const cachedPricing: ModelPricing = {
      ...pricing,
      cachedInputPerMillion: 0.5,
    };

    const cachedWorkload = {
      ...workload,
      cachedShare: "50",
    };

    const result = calculateWorkloadCost(cachedWorkload, cachedPricing);

    expect(result.inputCost).toBe(12.5);
    expect(result.totalCost).toBe(52.5);
  });

  it("adds multiple workload costs correctly", () => {
    const result = calculateWorkloadCost(workload, pricing);
    expect(calculateTotalCost([result, result])).toBe(120);
  });

  it("rejects zero monthly requests", () => {
    const invalidWorkload = {
      ...workload,
      monthlyRequests: "0",
    };

    expect(() => calculateWorkloadCost(invalidWorkload, pricing)).toThrow(
      "Invalid workload values.",
    );
  });

  it("rejects cached share above 100 percent", () => {
    const invalidWorkload = {
      ...workload,
      cachedShare: "120",
    };

    expect(() => calculateWorkloadCost(invalidWorkload, pricing)).toThrow(
      "Invalid workload values.",
    );
  });

  it("formats currency correctly", () => {
    expect(formatCurrency(60)).toBe("$60.00");
  });
});
