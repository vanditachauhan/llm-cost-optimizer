"use client";

import { useState } from "react";

export default function WorkloadForm() {
  const [provider, setProvider] = useState("");
  const [model, setModel] = useState("");

  const models = {
    openai: ["GPT-4.1"],
    anthropic: ["Claude Sonnet"],
    google: ["Gemini Pro"],
    mistral: ["Mistral Large"],
    deepseek: ["DeepSeek Chat"],
    groq: ["Llama"],
  };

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
          Enter your current AI usage to discover potential cost savings.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 sm:p-8">
        <h3 className="mb-6 text-xl font-semibold text-white">
          Current model details
        </h3>

        <div className="grid gap-6 sm:grid-cols-2">
          {/* Provider */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              AI Provider
            </label>
            <select
              value={provider}
              onChange={(e) => setProvider(e.target.value)}
            >
              <option value="" className="bg-slate-900 text-white">
                Select provider
              </option>
              <option value="openai" className="bg-slate-900 text-white">
                OpenAI
              </option>
              <option value="anthropic" className="bg-slate-900 text-white">
                Anthropic
              </option>
              <option value="google" className="bg-slate-900 text-white">
                Google Gemini
              </option>
              <option value="mistral" className="bg-slate-900 text-white">
                Mistral
              </option>
              <option value="deepseek" className="bg-slate-900 text-white">
                DeepSeek
              </option>
              <option value="groq" className="bg-slate-900 text-white">
                Groq
              </option>
            </select>
          </div>

          {/* Model */}

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Current Model
            </label>

            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-400"
            >
              <option value="" className="bg-slate-900 text-white">
                Select model
              </option>

              {provider &&
                (models[provider as keyof typeof models] ?? []).map((item) => (
                  <option
                    key={item}
                    value={item}
                    className="bg-slate-900 text-white"
                  >
                    {item}
                  </option>
                ))}
            </select>
          </div>

          {/* Monthly requests */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Monthly Requests
            </label>
            <input
              type="number"
              min="1"
              placeholder="e.g. 100000"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-400"
            />
          </div>

          {/* Input tokens */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Average Input Tokens
            </label>
            <input
              type="number"
              min="0"
              placeholder="e.g. 1000"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-400"
            />
          </div>

          {/* Output tokens */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              Average Output Tokens
            </label>
            <input
              type="number"
              min="0"
              placeholder="e.g. 500"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-cyan-400"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
