import {
  calculateWorkloadCost,
  calculateTotalCost,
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

const result = calculateWorkloadCost(workload, pricing);

console.log("Input cost:", result.inputCost);
console.log("Output cost:", result.outputCost);
console.log("Total cost:", result.totalCost);
console.log("Combined cost:", calculateTotalCost([result, result]));
