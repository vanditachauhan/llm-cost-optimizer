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
): OptimizationResult {
  const currentPricing = MODEL_PRICING.find(
    (item) =>
      item.provider === workload.provider && item.model === workload.model,
  );

  if (!currentPricing) {
    throw new Error("Current model pricing was not found.");
  }

  const currentResult = calculateWorkloadCost(workload, currentPricing);

  // Frontier quality: do not suggest an unverified downgrade.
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
    reason =
      "Your frontier quality requirement is preserved. No unverified model downgrade is recommended.";
  } else if (monthlySavings > 0) {
    reason =
      "This is the lowest-cost candidate in the configured pricing catalogue. Validate its quality with your own workload before switching.";
  } else {
    reason =
      "Your current model is already the lowest-cost candidate in the configured catalogue.";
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
    reason,
    alternatives,
  };
}
