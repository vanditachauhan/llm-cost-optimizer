"use client";

import { useEffect, useState } from "react";
import {
  getModelPricing,
  calculateWorkloadCost,
  calculateTotalCost,
  formatCurrency,
} from "../lib/costEngine";
import { optimizeWorkload } from "../lib/optimizer";

type Workload = {
  id: number;
  provider: string;
  model: string;
  monthlyRequests: string;
  inputTokens: string;
  outputTokens: string;
  taskType: string;
  quality: string;
  cachedShare: string;
  batchShare: string;
};

const createWorkload = (id: number): Workload => ({
  id,
  provider: "",
  model: "",
  monthlyRequests: "",
  inputTokens: "",
  outputTokens: "",
  taskType: "",
  quality: "",
  cachedShare: "0",
  batchShare: "0",
});

const models = {
  openai: ["GPT-4.1"],
  anthropic: ["Claude Sonnet"],
  google: ["Gemini Pro"],
  mistral: ["Mistral Large"],
  deepseek: ["DeepSeek Chat"],
  groq: ["Llama"],
};

export default function WorkloadForm() {
  const [workloads, setWorkloads] = useState<Workload[]>([createWorkload(1)]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState("");
  const [isValid, setIsValid] = useState(false);

  // Load saved data
  useEffect(() => {
    try {
      const savedData = localStorage.getItem("workloadData");

      if (savedData) {
        const parsedData = JSON.parse(savedData);

        if (Array.isArray(parsedData)) {
          if (parsedData.length > 0) {
            // eslint-disable-next-line react-hooks/set-state-in-effect -- Restore saved workload data after hydration.
            setWorkloads(parsedData);
          }
        } else if (parsedData && typeof parsedData === "object") {
          setWorkloads([{ ...createWorkload(1), ...parsedData }]);
        }
      }
    } catch {
      console.error("Could not load saved workload data.");
    }

    setIsLoaded(true);
  }, []);

  // Save data
  useEffect(() => {
    if (!isLoaded) return;

    localStorage.setItem("workloadData", JSON.stringify(workloads));
  }, [workloads, isLoaded]);

  // Update workload fields
  const updateWorkload = (id: number, field: keyof Workload, value: string) => {
    setWorkloads((current) =>
      current.map((workload) =>
        workload.id === id ? { ...workload, [field]: value } : workload,
      ),
    );

    setError("");
    setIsValid(false);
  };

  // Validate all workloads
  const handleContinue = () => {
    for (let i = 0; i < workloads.length; i++) {
      const item = workloads[i];

      if (!item.provider || !item.model || !item.taskType || !item.quality) {
        setError(`Please complete all selections in Workload ${i + 1}.`);
        setIsValid(false);
        return;
      }

      if (
        !item.monthlyRequests ||
        !Number.isFinite(Number(item.monthlyRequests)) ||
        Number(item.monthlyRequests) <= 0
      ) {
        setError(`Enter valid monthly requests in Workload ${i + 1}.`);
        setIsValid(false);
        return;
      }

      if (
        item.inputTokens === "" ||
        item.outputTokens === "" ||
        !Number.isFinite(Number(item.inputTokens)) ||
        !Number.isFinite(Number(item.outputTokens)) ||
        Number(item.inputTokens) < 0 ||
        Number(item.outputTokens) < 0
      ) {
        setError(`Enter valid token counts in Workload ${i + 1}.`);
        setIsValid(false);
        return;
      }

      if (
        item.cachedShare === "" ||
        item.batchShare === "" ||
        !Number.isFinite(Number(item.cachedShare)) ||
        !Number.isFinite(Number(item.batchShare)) ||
        Number(item.cachedShare) < 0 ||
        Number(item.cachedShare) > 100 ||
        Number(item.batchShare) < 0 ||
        Number(item.batchShare) > 100
      ) {
        setError(`Percentages must be between 0 and 100 in Workload ${i + 1}.`);
        setIsValid(false);
        return;
      }
    }

    setError("");
    setIsValid(true);
  };

  // Calculate current and optimized workload costs
  const costResults = isValid
    ? workloads.flatMap((workload) => {
        const pricing = getModelPricing(workload.provider, workload.model);

        if (!pricing) return [];

        const currentCost = calculateWorkloadCost(workload, pricing);
        const optimization = optimizeWorkload(
          workload,
          workload.quality,
          workload.taskType,
        );

        return [
          {
            ...currentCost,
            model: workload.model,
            optimization,
          },
        ];
      })
    : [];

  const totalMonthlyCost = calculateTotalCost(costResults);

  const totalOptimizedCost = costResults.reduce(
    (total, result) => total + result.optimization.optimizedMonthlyCost,
    0,
  );

  const totalSavings = totalMonthlyCost - totalOptimizedCost;

  const inputClass =
    "w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-400";

  return (
    <section id="workload-form" className="mx-auto max-w-5xl px-6 py-16">
      <div className="mb-10">
        <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-cyan-400">
          Step 01 · Workload details
        </p>

        <h2 className="text-3xl font-bold text-white">
          Tell us about your AI workload
        </h2>

        <p className="mt-3 text-slate-400">
          Add your AI workloads to discover potential cost savings.
        </p>
      </div>

      {workloads.map((workload, index) => (
        <div
          key={workload.id}
          className="mb-6 rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8"
        >
          <div className="mb-6 flex items-center justify-between gap-4">
            <h3 className="text-xl font-semibold text-white">
              Workload {index + 1}
            </h3>

            {workloads.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  setWorkloads((current) =>
                    current.filter((item) => item.id !== workload.id),
                  );
                  setError("");
                  setIsValid(false);
                }}
                className="text-sm font-medium text-red-400 hover:text-red-300"
              >
                Remove
              </button>
            )}
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                AI Provider
              </label>

              <select
                value={workload.provider}
                onChange={(e) => {
                  updateWorkload(workload.id, "provider", e.target.value);
                  updateWorkload(workload.id, "model", "");
                }}
                className={inputClass}
              >
                <option value="">Select provider</option>
                <option value="openai">OpenAI</option>
                <option value="anthropic">Anthropic</option>
                <option value="google">Google Gemini</option>
                <option value="mistral">Mistral</option>
                <option value="deepseek">DeepSeek</option>
                <option value="groq">Groq</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Current Model
              </label>

              <select
                value={workload.model}
                onChange={(e) =>
                  updateWorkload(workload.id, "model", e.target.value)
                }
                className={inputClass}
              >
                <option value="">Select model</option>

                {workload.provider &&
                  models[workload.provider as keyof typeof models].map(
                    (item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ),
                  )}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Monthly Requests
              </label>

              <input
                type="number"
                min="1"
                value={workload.monthlyRequests}
                onChange={(e) =>
                  updateWorkload(workload.id, "monthlyRequests", e.target.value)
                }
                placeholder="e.g. 100000"
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Average Input Tokens
              </label>

              <input
                type="number"
                min="0"
                value={workload.inputTokens}
                onChange={(e) =>
                  updateWorkload(workload.id, "inputTokens", e.target.value)
                }
                placeholder="e.g. 1000"
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Average Output Tokens
              </label>

              <input
                type="number"
                min="0"
                value={workload.outputTokens}
                onChange={(e) =>
                  updateWorkload(workload.id, "outputTokens", e.target.value)
                }
                placeholder="e.g. 500"
                className={inputClass}
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Task Type
              </label>

              <select
                value={workload.taskType}
                onChange={(e) =>
                  updateWorkload(workload.id, "taskType", e.target.value)
                }
                className={inputClass}
              >
                <option value="">Select task type</option>
                <option value="chat">Chat</option>
                <option value="classification">
                  Classification / Extraction
                </option>
                <option value="summarisation">Summarisation</option>
                <option value="code">Code Generation</option>
                <option value="rag">RAG / Q&A</option>
                <option value="agentic">Agentic / Multi-step</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Quality Requirement
              </label>

              <select
                value={workload.quality}
                onChange={(e) =>
                  updateWorkload(workload.id, "quality", e.target.value)
                }
                className={inputClass}
              >
                <option value="">Select quality level</option>
                <option value="frontier">Frontier quality</option>
                <option value="good-enough">Good enough</option>
                <option value="cheapest">Cheapest that works</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Repeated-Prefix Share (%)
              </label>

              <input
                type="number"
                min="0"
                max="100"
                value={workload.cachedShare}
                onChange={(e) =>
                  updateWorkload(workload.id, "cachedShare", e.target.value)
                }
                className={inputClass}
              />

              <p className="mt-2 text-xs text-slate-500">
                Percentage of input tokens that repeat across requests.
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Requests That Can Wait 24 Hours (%)
              </label>

              <input
                type="number"
                min="0"
                max="100"
                value={workload.batchShare}
                onChange={(e) =>
                  updateWorkload(workload.id, "batchShare", e.target.value)
                }
                className={inputClass}
              />

              <p className="mt-2 text-xs text-slate-500">
                Percentage of requests that can be processed later.
              </p>
            </div>
          </div>
        </div>
      ))}

      <button
        type="button"
        onClick={() => {
          setWorkloads((current) => [
            ...current,
            createWorkload(Date.now() + Math.random()),
          ]);
          setError("");
          setIsValid(false);
        }}
        className="rounded-lg border border-cyan-500 px-5 py-3 font-semibold text-cyan-400 transition hover:bg-cyan-500/10"
      >
        + Add another workload
      </button>

      <div className="mt-8">
        <button
          type="button"
          onClick={handleContinue}
          className="rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          Continue
        </button>

        {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

        {isValid && (
          <div className="mt-6 rounded-2xl border border-cyan-800 bg-slate-900 p-6">
            <p className="text-sm text-green-400">
              Workloads validated successfully!
            </p>

            <h3 className="mt-4 text-lg font-semibold text-white">
              Current Estimated Monthly Cost
            </h3>

            <p className="mt-2 text-3xl font-bold text-cyan-400">
              {formatCurrency(totalMonthlyCost)}
            </p>

            <div className="mt-5 space-y-4">
              {costResults.map((result) => (
                <div
                  key={result.workloadId}
                  className="rounded-xl border border-slate-700 p-4"
                >
                  <div className="flex justify-between gap-4">
                    <span className="text-slate-300">{result.model}</span>

                    <span className="font-semibold text-white">
                      {formatCurrency(result.totalCost)}
                    </span>
                  </div>

                  <div className="mt-4 border-t border-slate-700 pt-4">
                    <p className="text-sm text-cyan-400">Recommended model</p>

                    <p className="mt-1 font-semibold text-white">
                      {result.optimization.recommendedModel}
                    </p>

                    <p className="mt-2 text-sm text-slate-400">
                      Estimated optimized cost:{" "}
                      {formatCurrency(result.optimization.optimizedMonthlyCost)}
                    </p>

                    <p className="mt-1 text-sm text-green-400">
                      Potential monthly savings:{" "}
                      {formatCurrency(result.optimization.monthlySavings)}
                    </p>

                    <p className="mt-2 text-xs text-slate-400">
                      {result.optimization.reason}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-slate-700 pt-5">
              <p className="text-sm text-slate-400">
                Estimated optimized monthly cost
              </p>

              <p className="mt-1 text-2xl font-bold text-cyan-400">
                {formatCurrency(totalOptimizedCost)}
              </p>

              <p className="mt-3 text-sm text-green-400">
                Potential total monthly savings: {formatCurrency(totalSavings)}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
