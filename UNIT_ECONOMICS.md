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

## 5. Cost Control Strategy

MeterWise could control operating expenses through:

- Using deterministic calculations instead of unnecessary LLM calls.
- Caching model pricing data.
- Limiting external API requests.
- Applying rate limits to future backend endpoints.
- Monitoring hosting and database usage.
- Setting daily spending limits for any future AI-powered functionality.

These measures could help maintain predictable operating costs as usage increases.

## 6. Important Business Metrics

The following metrics should be tracked after launch:

- Monthly recurring revenue (MRR).
- Customer acquisition cost (CAC).
- Customer lifetime value (LTV).
- Monthly customer churn.
- Gross margin.
- Infrastructure cost per active user.
- Free-to-paid conversion rate.

No production analytics or actual customer financial metrics are currently available.

## 7. Risks and Future Validation

The main business risk is whether developers and businesses are willing to pay for an independent LLM cost comparison tool. Free alternatives and changing provider pricing may affect demand.

Before introducing paid plans, MeterWise should conduct genuine customer interviews, validate willingness to pay, measure real infrastructure expenses, and test whether users find its cost estimates useful.

The objective is to build a financially sustainable product without making unsupported savings or quality guarantees.
