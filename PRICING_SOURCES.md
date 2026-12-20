# Pricing Sources

## Overview

The LLM Cost Optimizer uses a locally configured pricing catalogue to estimate monthly API costs.

All prices are expressed in USD per 1 million tokens.

**Important:** These are configured reference rates, not live API quotes. Providers may change prices, model availability, discounts, and billing conditions. Verify the provider's official pricing before making purchasing decisions.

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

These are the application's configured values. They should not be interpreted as verified current prices for every model alias or provider offering.

## Official Pricing References

1. OpenAI: https://developers.openai.com/api/docs/pricing
2. Anthropic: https://platform.claude.com/docs/en/about-claude/pricing
3. Google Gemini: https://ai.google.dev/gemini-api/docs/pricing
4. Mistral: https://docs.mistral.ai/inference/pricing
5. DeepSeek: https://api-docs.deepseek.com/quick_start/pricing/
6. Groq: https://groq.com/pricing

## Cached Input Pricing

The current catalogue also contains optional cached-input rates:

| Provider  | Cached input / 1M tokens |
| --------- | -----------------------: |
| OpenAI    |                   $0.875 |
| Anthropic |                    $0.10 |
| Google    |                   $0.125 |
| Mistral   |                    $0.07 |
| DeepSeek  |                   $0.006 |
| Groq      |           Not configured |

The calculator applies the configured cached rate only to the cached portion of input tokens. The remaining input tokens use the regular input rate.

## Calculation Method

The estimated cost is calculated using:

- Total input tokens = monthly requests × average input tokens per request.
- Total output tokens = monthly requests × average output tokens per request.
- Input cost = regular input cost + cached input cost.
- Output cost = total output tokens × output rate.
- Monthly cost = input cost + output cost.

The calculations are deterministic and do not require an external AI API call.

## Limitations and Assumptions

- Pricing is stored in the application code and is not automatically refreshed.
- Model names such as Claude Sonnet, Gemini Pro, DeepSeek Chat, and Llama are simplified labels. Exact model IDs and versions should be verified.
- Provider-specific batch discounts are not included in the current cost calculation.
- Cached-token pricing depends on provider-specific eligibility and cache rules.
- Taxes, currency conversion, rate limits, and enterprise discounts are not included.
- Actual API invoices may differ from these estimates.

## Maintenance

Before using the calculator for a real purchasing decision:

1. Visit the relevant official pricing page.
2. Confirm the exact model ID and API provider.
3. Check input, output, cached-token, and batch rates.
4. Update `MODEL_PRICING` in `app/lib/costEngine.ts`.
5. Run `npm test` to verify the calculation engine.
