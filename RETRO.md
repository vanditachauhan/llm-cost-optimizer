# Project Retrospective

## 1. What Went Well?

I successfully built a working prototype of MeterWise, an LLM cost estimation and model comparison application, using Next.js, React, TypeScript, and Tailwind CSS.

One of my biggest achievements was creating a workload form that supports multiple workload entries. Users can select an AI provider and model, enter monthly requests and token usage, specify task types and quality preferences, and provide cached and batch workload percentages. I also implemented input validation and browser Local Storage persistence.

Another important achievement was developing a deterministic cost calculation engine. It calculates input and output token costs, supports cached input pricing, and applies configured batch discounts. I also improved the optimization logic to consider the selected task type and quality preference, while keeping its limitations transparent.

I added automated tests using Vitest and reached 16 passing tests across the cost engine and optimizer. I also completed project documentation, added screenshots to the README, and configured GitHub Actions.

Finally, I successfully ran the TypeScript check, ESLint, and production build. The latest changes were committed and pushed to GitHub, and the CI workflow passed.

Overall, I am satisfied that I developed a working prototype and gained practical experience with a complete software development workflow.

## 2. What Was Difficult?

The project was challenging because I had limited previous experience building a complete Next.js application. Understanding the project structure, React components, TypeScript types, and the connection between form data and calculation functions took time.

One difficult area was implementing provider-dependent model dropdowns correctly. Changing a provider needed to update the available model selection, and I had to debug React state handling to make this work properly.

I also faced TypeScript errors while developing the cost engine and automated tests. Understanding error messages, identifying the correct files, and fixing dependency compatibility issues while setting up Vitest required patience.

Another challenging area was implementing cached and batch pricing together. I needed to make sure that the same tokens did not receive both discounts in the calculation. I added tests to verify the calculation behavior and invalid batch percentages.

The biggest product-level challenge was understanding the difference between comparing model prices and recommending models with equivalent quality. A cheaper model does not automatically guarantee the same output quality. Although I improved the optimizer, reliable quality-aware recommendations would require additional benchmarks and research.

Git and GitHub were also learning areas. I practised committing changes, pushing updates, checking repository status, and configuring automated CI checks.

## 3. What Would I Improve?

If I continued developing MeterWise, I would first improve the completeness and accuracy of its model pricing catalogue. The current prototype supports six AI providers, but it has only one configured model per provider. I would add flagship, mid-tier, and small models for each provider and regularly verify their pricing against official sources.

I would also improve the optimization engine. Currently, it compares configured model prices and identifies potentially cheaper alternatives. Although the selected task type and quality preference are passed to the optimizer, it does not yet use task-specific benchmark evidence to verify that a recommended model meets the required quality. I would introduce reliable benchmarks and evaluation criteria before presenting quality-based recommendations.

The cost engine already supports cached input pricing and configured batch discounts. I would improve this further by verifying provider-specific pricing rules and documenting the assumptions used in the calculations.

Another improvement would be natural-language workload intake using an LLM with structured output validation and a manual fallback.

Finally, I would add a backend database, secure report sharing, optional email capture, and better production monitoring. These improvements would help move the prototype towards a more complete and reliable application.

## 4. What Did I Learn?

This project helped me improve both my technical skills and my understanding of building a software product.

I practised working with Next.js, React, TypeScript, and Tailwind CSS. I learned how to organise components, manage React state, handle form inputs, validate user-entered values, and save data using browser Local Storage.

I also gained practical experience writing reusable TypeScript functions for cost calculations. Separating the calculation engine from the user interface helped me understand why business logic should be organised independently.

Another important learning experience was automated testing. I used Vitest to test input cost, output cost, total cost, cached pricing, batch discounts, multiple workload calculations, invalid inputs, and currency formatting. I expanded the test suite to 16 passing tests, including optimizer tests.

I also improved my understanding of Git and GitHub through regular commits, pushing changes, maintaining project documentation, and configuring a continuous integration workflow. I learned to verify changes using TypeScript, ESLint, automated tests, and production builds.

Beyond coding, I learned that building a useful product involves more than making an interface work. Pricing accuracy, customer research, quality evaluation, security, and honest product claims are also important.

This project gave me practical experience with a complete development workflow and helped me understand the difference between a working prototype and a production-ready product.

## 5. What Are the Next Steps?

The next step is to review the existing application carefully and prepare a reliable submission. I would verify the workload form, cost calculations, provider and model selection, persistence, and results displayed to users.

I would also continue checking automated tests, ESLint, TypeScript, and the production build whenever I make code changes. The GitHub repository and its continuous integration workflow should remain up to date.

After submission, I would prioritise the major incomplete product requirements. These include adding three model tiers per provider, implementing natural-language workload intake with structured validation, and improving model recommendations using task-specific quality benchmarks.

I would also improve the pricing catalogue and verify provider-specific batch and caching rules. A backend database, secure public report-sharing functionality, optional email capture, and production monitoring would be important additions.

Customer research is another priority. I would speak with genuine developers or businesses that pay for LLM APIs, understand their cost-management problems, and use their feedback to improve the product. I would record only real conversations and verified feedback.

My long-term goal is to turn MeterWise from a learning prototype into a useful and trustworthy tool for understanding and managing LLM API expenses. I also want to continue improving my software development skills through practical projects and feedback.
