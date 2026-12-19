export type ModelPricing = {
  provider: string;
  model: string;
  inputPerMillion: number;
  outputPerMillion: number;
  cachedInputPerMillion?: number;
  source: string;
};

export type WorkloadInput = {
  id: number;
  provider: string;
  model: string;
  monthlyRequests: string;
  inputTokens: string;
  outputTokens: string;
  cachedShare: string;
  batchShare: string;
};

export type WorkloadCostResult = {
  workloadId: number;
  inputCost: number;
  outputCost: number;
  totalCost: number;
};

export const MODEL_PRICING: ModelPricing[] = [
  {
    provider: "openai",
    model: "GPT-4.1",
    inputPerMillion: 3.5,
    outputPerMillion: 14,
    cachedInputPerMillion: 0.875,
    source: "https://developers.openai.com/api/docs/pricing",
  },
  {
    provider: "anthropic",
    model: "Claude Sonnet",
    inputPerMillion: 2,
    outputPerMillion: 10,
    cachedInputPerMillion: 0.1,
    source: "https://platform.claude.com/docs/en/about-claude/pricing",
  },
  {
    provider: "google",
    model: "Gemini Pro",
    inputPerMillion: 1.25,
    outputPerMillion: 10,
    cachedInputPerMillion: 0.125,
    source: "https://cloud.google.com/model-garden/pricing",
  },
  {
    provider: "mistral",
    model: "Mistral Large",
    inputPerMillion: 0.7,
    outputPerMillion: 2.1,
    cachedInputPerMillion: 0.07,
    source: "https://docs.mistral.ai/inference/pricing",
  },
  {
    provider: "deepseek",
    model: "DeepSeek Chat",
    inputPerMillion: 0.3,
    outputPerMillion: 1.2,
    cachedInputPerMillion: 0.006,
    source: "https://api-docs.deepseek.com/quick_start/pricing/",
  },
  {
    provider: "groq",
    model: "Llama",
    inputPerMillion: 0.59,
    outputPerMillion: 0.99,
    source: "https://console.groq.com/docs/model/llama-3.3-70b-specdec",
  },
];

export function getModelPricing(
  provider: string,
  model: string,
): ModelPricing | undefined {
  return MODEL_PRICING.find(
    (item) => item.provider === provider && item.model === model,
  );
}

export function calculateWorkloadCost(
  workload: WorkloadInput,
  pricing: ModelPricing,
): WorkloadCostResult {
  const requests = Number(workload.monthlyRequests);
  const inputTokens = Number(workload.inputTokens) * requests;
  const outputTokens = Number(workload.outputTokens) * requests;
  const cachedShare = Number(workload.cachedShare) / 100;

  if (
    !Number.isFinite(requests) ||
    !Number.isFinite(inputTokens) ||
    !Number.isFinite(outputTokens) ||
    !Number.isFinite(cachedShare) ||
    requests <= 0 ||
    inputTokens < 0 ||
    outputTokens < 0 ||
    cachedShare < 0 ||
    cachedShare > 1
  ) {
    throw new Error("Invalid workload values.");
  }

  const cachedTokens = inputTokens * cachedShare;
  const regularTokens = inputTokens - cachedTokens;

  const cachedRate = pricing.cachedInputPerMillion ?? pricing.inputPerMillion;

  const inputCost =
    (regularTokens / 1_000_000) * pricing.inputPerMillion +
    (cachedTokens / 1_000_000) * cachedRate;

  const outputCost = (outputTokens / 1_000_000) * pricing.outputPerMillion;

  return {
    workloadId: workload.id,
    inputCost,
    outputCost,
    totalCost: inputCost + outputCost,
  };
}

export function calculateTotalCost(results: WorkloadCostResult[]): number {
  return results.reduce((total, result) => total + result.totalCost, 0);
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  }).format(amount);
}
