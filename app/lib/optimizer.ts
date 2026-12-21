import {
  MODEL_PRICING,
  calculateWorkloadCost,
  type WorkloadInput,
  type ModelPricing,
} from "./costEngine";

export type OptimizationResult = {
  currentModel: string;
  currentMonthlyCost: number;
  recommendedModel: string;
  recommendedProvider: string;
  optimizedMonthlyCost: number;
  monthlySavings: number;
  annualSavings: number;
  savingsPercentage: number;
  taskType: string;
  reason: string;
  alternatives: {
    provider: string;
    model: string;
    monthlyCost: number;
  }[];
};

export function optimizeWorkload(
  workload: WorkloadInput,
  quality: string,
  taskType: string,
): OptimizationResult {
  const currentPricing = MODEL_PRICING.find(
    (item) =>
      item.provider === workload.provider && item.model === workload.model,
  );

  if (!currentPricing) {
    throw new Error("Current model pricing was not found.");
  }

  const currentResult = calculateWorkloadCost(workload, currentPricing);

  // Keep the current model when frontier quality is required.
  const candidates = quality === "frontier" ? [currentPricing] : MODEL_PRICING;

  const alternatives = candidates
    .map((pricing: ModelPricing) => {
      const result = calculateWorkloadCost(workload, pricing);

      return {
        provider: pricing.provider,
        model: pricing.model,
        monthlyCost: result.totalCost,
      };
    })
    .sort((a, b) => a.monthlyCost - b.monthlyCost);

  const recommended = alternatives[0];

  const monthlySavings = Math.max(
    0,
    currentResult.totalCost - recommended.monthlyCost,
  );

  const savingsPercentage =
    currentResult.totalCost > 0
      ? (monthlySavings / currentResult.totalCost) * 100
      : 0;

  let reason = "";

  if (quality === "frontier") {
    reason = `For ${taskType}, your current model is retained because no task-specific benchmark evidence is configured to justify a downgrade.`;
  } else if (monthlySavings > 0) {
    reason = `This is the lowest-cost candidate in the configured catalogue for your ${taskType} workload. Quality has not been benchmark-verified; test it before switching.`;
  } else {
    reason = `Your current model is already the lowest-cost candidate in the configured catalogue for your ${taskType} workload. Quality has not been independently benchmark-verified.`;
  }

  return {
    currentModel: currentPricing.model,
    currentMonthlyCost: currentResult.totalCost,
    recommendedModel: recommended.model,
    recommendedProvider: recommended.provider,
    optimizedMonthlyCost: recommended.monthlyCost,
    monthlySavings,
    annualSavings: monthlySavings * 12,
    savingsPercentage,
    taskType,
    reason,
    alternatives,
  };
}
