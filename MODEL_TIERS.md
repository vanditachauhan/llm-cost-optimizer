# Model Tiers and Recommendation Assumptions

## Overview

The LLM Cost Optimizer compares configured model prices to identify lower-cost candidates.

Model quality depends on the task, prompt, context length, and expected output. A cheaper model is not automatically suitable for every workload.

## Configured Providers

| Provider  | Configured model |
| --------- | ---------------- |
| OpenAI    | GPT-4.1          |
| Anthropic | Claude Sonnet    |
| Google    | Gemini Pro       |
| Mistral   | Mistral Large    |
| DeepSeek  | DeepSeek Chat    |
| Groq      | Llama            |

## Quality Considerations

The application accepts a quality requirement from the user.

- Frontier: preserve the current model rather than recommending an unverified downgrade.
- Other quality settings: compare configured pricing candidates.

## Recommendation Limitations

The current recommendation engine uses a configured price catalogue. It does not yet perform benchmark-based quality evaluation or verify that every candidate meets the user's task-specific quality requirements.

Recommendations should therefore be treated as cost-saving candidates for evaluation, not guaranteed equivalent replacements.

## Future Improvements

1. Add verified model IDs and versions.
2. Define quality tiers using reliable benchmarks.
3. Consider task type when filtering candidates.
4. Add workload-specific evaluation before recommending a model.
5. Allow users to compare quality, latency, and cost.
6. Refresh pricing information from official provider sources.
