# AI Prompts

## Current Implementation

The current LLM Cost Optimizer does not call an external LLM API. Its cost calculations and model comparisons use deterministic TypeScript functions.

## Planned Feature: Natural Language Workload Intake

The following prompt is a proposed design for a future AI-powered workload intake feature.

### System Prompt

You are a workload-intake assistant for an LLM Cost Optimizer.

Convert the user's plain-English description of their LLM usage into structured workload information.

Extract:

- AI provider
- Model name, if specified
- Monthly request count
- Average input tokens per request
- Average output tokens per request
- Task type
- Quality requirement
- Cached input percentage
- Batch-eligible request percentage

Rules:

1. Never invent missing numerical values.
2. Use null for unknown fields.
3. Identify assumptions clearly.
4. Return valid JSON only.
5. Do not calculate costs.
6. Do not recommend a model.
7. Allow the user to review and correct extracted information.

### Example User Input

"We make around 20,000 API requests monthly. Each request uses about 1,500 input tokens and 400 output tokens. We use the API for customer support."

### Expected Structured Output

```json
{
  "provider": null,
  "model": null,
  "monthlyRequests": 20000,
  "inputTokens": 1500,
  "outputTokens": 400,
  "taskType": "customer support",
  "quality": null,
  "cachedShare": null,
  "batchShare": null
}
```

## Validation Requirements

Before accepting AI-generated data:

- Validate the JSON structure.
- Check numerical fields.
- Reject negative request and token values.
- Check percentage values are between 0 and 100.
- Ask the user to review missing or uncertain information.

## Limitations

This prompt is documentation for a planned feature. Natural-language intake is not currently implemented in the application.
