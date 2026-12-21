# Testing Documentation

## Testing Framework

The project uses Vitest for automated unit testing.

## Test Coverage

The current automated test suite includes 16 tests across two test files.

### Cost Engine Tests (12)

1. Input token cost calculation.
2. Output token cost calculation.
3. Total workload cost calculation.
4. Cached input pricing without double counting tokens.
5. Combined cost calculation for multiple workloads.
6. Rejection of zero monthly requests.
7. Rejection of cached share above 100%.
8. Currency formatting.
9. Application of batch discounts to eligible input and output tokens.
10. No batch discount for models without configured batch pricing.
11. Prevention of stacking cache and batch discounts on the same tokens.
12. Rejection of batch share above 100%.

### Optimizer Tests (4)

1. Frontier quality preference keeps the current model.
2. Good-enough quality preference identifies a lower-cost candidate.
3. Cheapest quality preference identifies the cheapest candidate.
4. Optimization savings are non-negative.

## Running Tests

Run all automated tests:

```bash
npm test
```

## Current Test Results

Latest successful local test run:

- Test files: 2 passed.
- Tests: 16 passed.
- Cost engine tests: 12 passed.
- Optimizer tests: 4 passed.

Additional technical checks:

- TypeScript: passed using `npx tsc --noEmit`.
- ESLint: passed using `npm run lint`.
- Production build: passed using `npm run build`.
- GitHub Actions CI workflow: successful.

## Testing Limitations

The current automated suite focuses on deterministic cost calculations, batch and cached pricing behavior, basic input validation, and optimizer behavior.

The project does not yet include:

- Automated LLM intake and JSON schema validation tests.
- Task-specific model quality or benchmark tests.
- End-to-end browser tests.
- Production API or database integration tests.
- Independent verification of real provider pricing calculations.

These areas require additional implementation and testing before the application can be considered production-ready.
