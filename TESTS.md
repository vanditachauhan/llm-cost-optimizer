# Testing Documentation

## Cost Engine Tests

The project uses Vitest for automated testing.

### Test Coverage

1. Input token cost calculation.
2. Output token cost calculation.
3. Total workload cost calculation.
4. Cached input pricing and prevention of double counting.
5. Combined cost calculation for multiple workloads.

### Running Tests

Run all automated tests:

```bash
npm test
```

### Current Results

- Test files: 1 passed
- Tests: 5 passed
- Cost calculation tests: 5 passed

### Limitations

The current automated suite focuses on deterministic cost calculations. Model recommendation quality, batch pricing, user input validation, and end-to-end browser behavior require additional tests.
