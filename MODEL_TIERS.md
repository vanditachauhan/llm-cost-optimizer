# Model Tiers and Recommendation Assumptions

## Overview

MeterWise compares configured LLM model prices to identify potentially lower-cost alternatives.

Model quality depends on the task, prompt, context length, and expected output. A cheaper model is not automatically suitable for every workload.

## Configured Providers and Models

The current application includes one configured model per provider.

| Provider  | Configured model |
| --------- | ---------------- |
| OpenAI    | GPT-4.1          |
| Anthropic | Claude Sonnet    |
| Google    | Gemini Pro       |
| Mistral   | Mistral Large    |
| DeepSeek  | DeepSeek Chat    |
| Groq      | Llama            |

The current catalogue does not yet provide separate flagship, mid-tier, and small models for each provider.

## Quality Preferences

The application accepts a quality preference from the user.

- **Frontier:** Keeps the current model rather than recommending an unverified downgrade.
- **Good Enough:** Searches configured pricing candidates for a lower-cost option.
- **Cheapest:** Searches configured pricing candidates for the lowest-cost option.

Good Enough and Cheapest currently use the same cost-based candidate search. They do not yet apply separate benchmark-based quality filters.

## Recommendation Assumptions

The optimizer uses the configured pricing catalogue to estimate potential savings.

Task type is passed to the optimizer and included in its recommendation context, but it is not yet used to filter candidates using task-specific benchmark evidence.

Recommendations should therefore be treated as cost-saving candidates for evaluation, not guaranteed equivalent replacements.

## Recommendation Limitations

The current implementation:

- Includes only one configured model per provider.
- Does not contain three verified model tiers per provider.
- Does not validate model quality using task-specific benchmarks.
- Does not guarantee equivalent output quality between models.
- Does not dynamically retrieve model prices or availability.
- Does not independently evaluate latency or reliability.

## Future Improvements

1. Add verified model IDs and versions.
2. Add flagship, mid-tier, and small models for every supported provider.
3. Define quality tiers using reliable public benchmarks.
4. Use task type to filter suitable model candidates.
5. Evaluate quality, latency, and cost together.
6. Refresh pricing information from official provider sources.
7. Allow users to compare model trade-offs before selecting a recommendation.
