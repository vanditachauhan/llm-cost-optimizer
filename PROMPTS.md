# AI Prompts

## Current Implementation

MeterWise does not currently call an external LLM API.

Cost calculations and model comparisons use deterministic TypeScript functions.

## Planned Feature: Natural Language Workload Intake

The following prompt is a proposed design for a future AI-powered workload intake feature.

### System Prompt

You are a workload-intake assistant for MeterWise, an LLM cost estimation application.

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

### Extraction Rules

1. Never invent missing numerical values.
2. Use `null` for unknown fields.
3. Identify assumptions clearly.
4. Return valid JSON only.
5. Do not calculate costs.
6. Do not recommend a model.
7. Do not silently change user-provided values.
8. Allow the user to review and correct extracted information.

### Expected JSON Structure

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

### Field Types

| Field           | Expected type  |
| --------------- | -------------- |
| provider        | string or null |
| model           | string or null |
| monthlyRequests | number or null |
| inputTokens     | number or null |
| outputTokens    | number or null |
| taskType        | string or null |
| quality         | string or null |
| cachedShare     | number or null |
| batchShare      | number or null |

### Example User Input

"We make around 20,000 API requests monthly. Each request uses about 1,500 input tokens and 400 output tokens. We use the API for customer support."

The expected output is the JSON structure shown above.

## Validation Requirements

Before accepting AI-generated data:

- Validate the JSON structure and field types.
- Check numerical fields.
- Reject negative request and token values.
- Check percentage values are between 0 and 100.
- Handle missing or invalid fields without crashing.
- Ask the user to review missing or uncertain information.
- Require user confirmation before using extracted values in cost calculations.

## Error Handling

A future implementation should:

- Reject malformed JSON.
- Avoid accepting unexpected fields.
- Show a clear message when extraction fails.
- Allow users to enter workload information manually.
- Never treat an uncertain AI-generated value as a confirmed user input.

## Limitations

This prompt is documentation for a planned feature.

Natural-language intake, external LLM integration, and automated JSON extraction are not currently implemented in the application.
