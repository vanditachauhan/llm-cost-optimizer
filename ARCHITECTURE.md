# Architecture

## Project Overview

MeterWise is a Next.js web application that estimates monthly LLM API costs and compares configured model pricing to identify potential savings.

The current version is a client-side prototype focused on workload cost estimation, model price comparison, and potential savings.

## Technology Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Browser Local Storage
- Vitest
- ESLint

## Application Structure

```text
llm-cost-optimizer/
├── app/
│   ├── components/
│   │   └── WorkloadForm.tsx
│   ├── lib/
│   │   ├── costEngine.ts
│   │   ├── costEngine.test.ts
│   │   ├── optimizer.ts
│   │   └── optimizer.test.ts
│   ├── page.tsx
│   └── ...
├── public/
│   └── screenshots/
├── .github/
│   └── workflows/
│       └── ci.yml
├── BUILD_LOG.md
├── TESTS.md
├── PRICING_SOURCES.md
├── MODEL_TIERS.md
├── ARCHITECTURE.md
└── package.json
```

## Data Flow

1. The user enters one or more workload configurations.
2. Workload information is stored in browser Local Storage.
3. The cost engine calculates estimated input, output, cached-input, and eligible batch costs.
4. The optimizer compares configured model prices.
5. The interface displays estimated costs and potential savings.

## Cost Calculation

The calculation engine uses deterministic TypeScript functions.

It calculates:

- Input-token costs.
- Output-token costs.
- Cached-input costs where configured.
- Batch processing discounts where configured.
- Potential savings across multiple workloads.

The calculation uses configured pricing assumptions. It does not retrieve live provider prices.

Caching and batch discounts are applied to separate portions of the workload to avoid applying both discounts to the same tokens.

## Storage

Browser Local Storage currently stores workload information.

There is no production database, user account system, or server-side report storage in the current implementation.

## AI Integration

The current implementation does not call an external LLM API.

Cost calculations and model comparisons are performed using application code. Natural-language workload intake and LLM-based structured JSON extraction are not yet implemented.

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

To support a target of 10,000 reports per day, a possible production architecture could use:

- Next.js frontend.
- Stateless backend API.
- PostgreSQL database.
- Background job queue.
- Cached pricing data.
- Monitoring and error tracking.

This is a proposed architecture, not a tested capacity claim or currently implemented system.
