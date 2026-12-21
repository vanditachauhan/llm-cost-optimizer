# Unit Economics

## 1. Overview

This document describes the potential revenue model, operating expenses, and financial assumptions for MeterWise, an LLM cost estimation and comparison tool.

The current application is a prototype. It does not have paying customers, production revenue, or measured operating costs. All figures below are illustrative planning assumptions, not actual financial results.

## 2. Potential Revenue Model

A possible future business model is freemium.

### Free Plan

- Basic workload cost estimation.
- Manual workload entry.
- Configured model price comparison.
- Basic monthly cost summaries.

### Paid Plan

- Advanced cost reports.
- Saved workload history.
- Team collaboration.
- More detailed cost comparisons.
- More frequent pricing updates.

An illustrative paid subscription price could be $10 per month. This price is not validated and would need to be tested through customer research.

## 3. Potential Operating Costs

A production version may require the following expenses:

| Expense             | Purpose                                     |
| ------------------- | ------------------------------------------- |
| Hosting             | Running the application                     |
| Database            | Storing user accounts and reports           |
| Domain              | Public website address                      |
| Transactional email | Sending account and report emails           |
| Monitoring          | Tracking errors and application performance |
| LLM API usage       | Optional natural-language workload intake   |

The current prototype uses browser Local Storage and deterministic calculations. It does not currently require paid LLM API calls or a production database.

## 4. Illustrative Revenue Scenario

Assume a future paid plan costs $10 per month.

| Paying customers | Monthly revenue | Annual revenue |
| ---------------: | --------------: | -------------: |
|               10 |            $100 |         $1,200 |
|               50 |            $500 |         $6,000 |
|              100 |          $1,000 |        $12,000 |

These examples represent gross subscription revenue before payment processing, hosting, taxes, support, and other expenses. They are not revenue forecasts.

## 5. Illustrative Gross Margin

Gross margin measures the revenue remaining after direct service delivery costs.

For example, assume:

- Monthly subscription revenue: $1,000.
- Illustrative direct hosting and service costs: $200.
- Remaining gross profit: $800.
- Illustrative gross margin: 80%.

This is a hypothetical example, not a measured margin or operating result. Actual margins would depend on hosting, database usage, support, payment processing, and optional AI API expenses.

## 6. Cost Control Strategy

MeterWise could control operating expenses through:

- Using deterministic calculations instead of unnecessary LLM calls.
- Caching model pricing data.
- Limiting external API requests.
- Applying rate limits to future backend endpoints.
- Monitoring hosting and database usage.
- Setting daily spending limits for any future AI-powered functionality.

These measures could help maintain predictable operating costs as usage increases.

## 7. Important Business Metrics

The following metrics should be tracked after launch:

- Monthly recurring revenue (MRR).
- Customer acquisition cost (CAC).
- Customer lifetime value (LTV).
- Monthly customer churn.
- Gross margin.
- Infrastructure cost per active user.
- Free-to-paid conversion rate.

No production analytics or actual customer financial metrics are currently available.

## 8. Risks and Future Validation

The main business risk is whether developers and businesses are willing to pay for an independent LLM cost comparison tool. Free alternatives and changing provider pricing may affect demand.

Before introducing paid plans, MeterWise should:

1. Conduct genuine customer interviews.
2. Validate willingness to pay.
3. Measure real infrastructure expenses.
4. Test whether users find its cost estimates useful.
5. Evaluate whether the product provides enough recurring value.

The objective is to build a financially sustainable product without making unsupported savings or quality guarantees.
