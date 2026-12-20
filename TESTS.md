# Testing Documentation

## Testing Framework

The project uses Vitest for automated unit testing.

## Cost Engine Test Coverage

The current automated test suite includes 8 tests:

1. Input token cost calculation.
2. Output token cost calculation.
3. Total workload cost calculation.
4. Cached input pricing without double counting tokens.
5. Combined cost calculation for multiple workloads.
6. Rejection of zero monthly requests.
7. Rejection of cached share above 100%.
8. Currency formatting.

## Running Tests

Run all automated tests:

```bash
npm test
```

## Current Test Results

Latest local test run:

- Test files: 1 passed
- Tests: 8 passed
- Cost engine tests: 8 passed

ESLint also completed successfully after the test updates.

## Testing Limitations

The current automated suite focuses on deterministic cost calculations and basic input validation.

The project does not yet include:

- Automated LLM intake and JSON schema validation tests.
- Model recommendation quality or benchmark tests.
- Batch pricing calculation tests.
- End-to-end browser tests.
- Production API or database integration tests.

These areas require additional implementation and testing.
