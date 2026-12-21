# LLM Cost Optimizer

A web application that estimates monthly Large Language Model (LLM) API costs and compares configured model prices to identify potential cost-saving opportunities.

## Project Overview

LLM Cost Optimizer helps developers and businesses understand their estimated LLM API spending.

Users can enter workload details, compare configured model prices, and view estimated monthly costs and potential savings.

## Live Demo

Try MeterWise here: https://llm-cost-optimizer-one-rosy.vercel.app/

## Features

- Multiple workload entries.
- Six configured AI provider options.
- Model selection based on provider.
- Monthly request and token input fields.
- Input validation.
- Browser Local Storage persistence.
- Cached input cost calculations.
- Estimated monthly cost calculation.
- Initial lower-cost model comparison.
- Automated cost-engine tests using Vitest.

## Technology Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Vitest
- Browser Local Storage

## Screenshots

### 1. Landing Page

![MeterWise Landing Page](public/screenshots/landing-page.png)

### 2. Workload Form

![MeterWise Workload Form](public/screenshots/workload-form.png)

### 3. Cost Results

![MeterWise Cost Results](public/screenshots/cost-results.png)

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/vanditachauhan/llm-cost-optimizer.git
```

Navigate into the project:

```bash
cd llm-cost-optimizer
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Available Commands

| Command         | Description              |
| --------------- | ------------------------ |
| `npm run dev`   | Start development server |
| `npm run build` | Create production build  |
| `npm run start` | Start production server  |
| `npm run lint`  | Run ESLint               |
| `npm test`      | Run automated tests      |

## Cost Calculation

The application estimates costs using configured input-token, output-token, and cached-input pricing.

The calculation engine is deterministic and does not require an external LLM API.

## Important Limitations

- Pricing is configured in application code and is not refreshed automatically.
- Model recommendations are based on configured prices, not verified quality benchmarks.
- Batch pricing is not yet implemented in the calculation engine.
- Workload data is stored in browser Local Storage.
- Natural-language AI intake is documented as a planned feature, not implemented.
- Production database, authentication, and report sharing are not implemented.

See `PRICING_SOURCES.md`, `MODEL_TIERS.md`, and `ARCHITECTURE.md` for more details.

## Technical Trade-offs

1. **Local Storage vs Database:** Local Storage keeps the prototype simple and avoids backend costs, but data is limited to the user's browser.

2. **Deterministic Calculations vs LLM API:** A deterministic cost engine provides predictable calculations without API expenses, but does not support natural-language workload input yet.

3. **Configured Pricing vs Live Pricing:** Configured pricing makes cost calculations straightforward, but prices may become outdated and need regular verification.

4. **Client-side vs Server-side Processing:** Client-side processing reduces backend complexity, but does not provide centralized data storage or server-side controls.

5. **Price-based Recommendations vs Quality Benchmarks:** Price-based comparisons are easier to implement, but cheaper models are not guaranteed to provide equivalent output quality.

## Project Documentation

- `ARCHITECTURE.md` — Application architecture.
- `BUILD_LOG.md` — Daily development progress.
- `MODEL_TIERS.md` — Model comparison assumptions.
- `PRICING_SOURCES.md` — Pricing references and assumptions.
- `PROMPTS.md` — Planned AI intake prompt.
- `TESTS.md` — Automated test documentation.
- `RETRO.md` — Project retrospective.

## Future Improvements

- Natural-language workload intake.
- Verified model quality tiers.
- Provider-specific batch discounts.
- Live pricing updates.
- Backend database and shareable reports.
- Expanded automated and integration tests.

## Author

Developed independently as a web development internship assignment.
