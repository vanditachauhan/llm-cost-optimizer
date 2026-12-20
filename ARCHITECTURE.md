# Architecture

## Project Overview

LLM Cost Optimizer is a Next.js web application that estimates monthly LLM API costs and compares configured model pricing to identify potential savings.

## Technology Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Local Storage
- Vitest

## Application Structure

```text
llm-cost-optimizer/
├── app/
│   ├── components/
│   │   └── WorkloadForm.tsx
│   ├── lib/
│   │   ├── costEngine.ts
│   │   ├── costEngine.test.ts
│   │   └── optimizer.ts
│   ├── page.tsx
│   └── ...
├── public/
├── BUILD_LOG.md
├── TESTS.md
├── PRICING_SOURCES.md
├── MODEL_TIERS.md
├── ARCHITECTURE.md
└── package.json
```

## Data Flow

1. The user enters workload information.
2. Workload data is stored in browser Local Storage.
3. The cost engine calculates estimated input and output costs.
4. The optimizer compares configured model prices.
5. The interface displays current costs and potential savings.

## Cost Calculation

The calculation engine uses deterministic TypeScript functions.

It calculates input-token costs, output-token costs, and cached-input costs using the configured pricing catalogue.

## Storage

Browser Local Storage currently stores workload information.

There is no production database or server-side report storage in the current implementation.

## AI Integration

The current implementation does not require an external LLM API. Cost calculations and model comparisons are performed using application code.

## Security and Scalability

The current application is a client-side prototype. It does not yet implement authentication, server-side rate limiting, database access controls, or production API-spend protection.

For a future production version:

- Add server-side API routes.
- Use a database for report storage.
- Add authentication and authorization.
- Apply request validation and rate limiting.
- Monitor API usage and operational costs.
- Use caching for frequently requested data.

## Scaling Considerations

To support 10,000 reports per day, a production architecture could use:

- Next.js frontend.
- Stateless backend API.
- PostgreSQL database.
- Background job queue.
- Cached pricing data.
- Monitoring and error tracking.

These are proposed improvements, not currently implemented features.
