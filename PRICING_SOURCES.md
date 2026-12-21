# Pricing Sources

## Overview

MeterWise uses a locally configured pricing catalogue to estimate monthly LLM API costs.

All prices are expressed in USD per 1 million tokens.

**Important:** These are configured reference rates, not live API quotes. Prices, model availability, discounts, and billing conditions may change. Verify the provider's official pricing before making purchasing decisions.

## Configured Model Pricing

The following values are currently configured in `app/lib/costEngine.ts`.

| Provider  | Configured model | Input / 1M tokens | Output / 1M tokens |
| --------- | ---------------- | ----------------: | -----------------: |
| OpenAI    | GPT-4.1          |             $3.50 |             $14.00 |
| Anthropic | Claude Sonnet    |             $2.00 |             $10.00 |
| Google    | Gemini Pro       |             $1.25 |             $10.00 |
| Mistral   | Mistral Large    |             $0.70 |              $2.10 |
| DeepSeek  | DeepSeek Chat    |             $0.30 |              $1.20 |
| Groq      | Llama            |             $0.59 |              $0.99 |

These are the application's configured values. They should not be interpreted as independently verified current prices for every model alias or provider offering.

## Official Pricing References

1. OpenAI: https://developers.openai.com/api/docs/pricing
2. Anthropic: https://platform.claude.com/docs/en/about-claude/pricing
3. Google Gemini: https://ai.google.dev/gemini-api/docs/pricing
4. Mistral: https://docs.mistral.ai/inference/pricing
5. DeepSeek: https://api-docs.deepseek.com/quick_start/pricing/
6. Groq: https://groq.com/pricing

## Cached Input Pricing

The current catalogue contains optional cached-input rates:

| Provider  | Cached input / 1M tokens |
| --------- | -----------------------: |
| OpenAI    |                   $0.875 |
| Anthropic |                    $0.10 |
| Google    |                   $0.125 |
| Mistral   |                    $0.07 |
| DeepSeek  |                   $0.006 |
| Groq      |           Not configured |

The calculator applies the configured cached rate to the cached portion of eligible synchronous input tokens. Remaining synchronous input tokens use the regular input rate.

These values are simplified configured rates. Actual provider caching rules, cache-write charges, eligibility, and storage costs may differ.

## Batch Pricing

The cost engine supports a configurable batch discount.

The current catalogue configures a 50% discount for:

- OpenAI GPT-4.1
- Anthropic Claude Sonnet
- Mistral Large

Models without a configured batch discount receive no batch discount in the calculator.

The batch discount is applied to the batch portion of eligible input and output tokens. The current implementation does not stack cached-input and batch discounts on the same input tokens.

The configured discount is an estimation assumption and should be checked against the exact model's official batch pricing and eligibility rules before real purchasing decisions.

## Calculation Method

The cost engine uses deterministic calculations without requiring an external AI API call.

1. Total input tokens = monthly requests × average input tokens per request.
2. Total output tokens = monthly requests × average output tokens per request.
3. Batch input and output tokens are estimated using the configured batch share.
4. The remaining synchronous input tokens are divided into cached and uncached portions using the cached share.
5. Cached synchronous input tokens use the configured cached-input rate.
6. Uncached synchronous input tokens use the regular input rate.
7. Eligible batch input and output tokens use the regular rate after the configured batch discount.
8. Monthly cost = total input cost + total output cost.
9. Batch savings = estimated cost before batch discount minus estimated cost after batch discount.

**Assumptions:** The calculator applies the same batch share to input and output token volumes. It assumes batch workloads have similar average token usage to synchronous workloads. Cached share is applied only to the remaining synchronous input tokens, so the same tokens do not receive both discounts.

## Limitations and Assumptions

- Pricing is stored in application code and is not automatically refreshed.
- Model names such as Claude Sonnet, Gemini Pro, DeepSeek Chat, and Llama are simplified labels. Exact model IDs and versions should be verified.
- The catalogue does not include three model tiers for every provider.
- Batch discounts are configured assumptions, not dynamically retrieved provider quotes.
- Cached-token pricing depends on provider-specific eligibility and cache rules.
- Taxes, currency conversion, rate limits, enterprise discounts, and other provider-specific charges are not included.
- Actual API invoices may differ from these estimates.
- The optimizer does not yet validate recommendations using task-specific quality benchmarks.

## Maintenance

Before using the calculator for a real purchasing decision:

1. Visit the relevant official provider pricing page.
2. Confirm the exact model ID and API provider.
3. Check standard input, output, cached-input, and batch rates.
4. Update `MODEL_PRICING` in `app/lib/costEngine.ts`.
5. Review the calculation assumptions.
6. Run `npm test` to verify the calculation engine.

**Last documentation update:** 21 December 2026.
