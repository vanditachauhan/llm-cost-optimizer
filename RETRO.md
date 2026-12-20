# Project Retrospective

## 1. What Went Well?

I successfully built a working prototype of MeterWise, an LLM cost estimation and comparison application, using Next.js, React, TypeScript, and Tailwind CSS.

One of the biggest achievements was creating a workload form that supports multiple workload entries. Users can select an AI provider and model, enter monthly requests and token usage, and specify additional workload details. I also implemented provider-dependent model selection, basic input validation, and browser Local Storage persistence so workload information remains available after refreshing the page.

Another important achievement was developing a deterministic cost calculation engine. It calculates estimated input and output token costs and supports cached input pricing. I connected the calculation logic to the application so users can see estimated costs and potential savings from configured model price comparisons.

I also created project documentation, added screenshots to the README, configured GitHub Actions for continuous integration, and introduced automated tests using Vitest.

Overall, I am satisfied that I turned an initial project setup into a working prototype and learned to connect frontend components with reusable calculation logic.

## 2. What Was Difficult?

The project was challenging because I had limited previous experience with building a complete Next.js application. Understanding the folder structure, React components, TypeScript types, and the connection between form data and calculation functions took time.

One difficult area was implementing the provider and model dropdowns correctly. Changing a provider needed to update the available models, and I had to debug the React state handling to make this work properly.

I also faced TypeScript errors while developing the cost engine and automated tests. Understanding the error messages and identifying the correct files to update required patience. Installing and configuring Vitest also involved dependency compatibility issues.

Git and GitHub were another learning area. I practised creating commits, pushing changes, checking repository status, and configuring a GitHub Actions workflow.

The biggest product-level challenge was understanding the difference between comparing model prices and recommending models that provide equivalent quality. A cheaper model does not automatically guarantee the same output quality. I could implement cost calculations, but building reliable quality-aware recommendations would require additional benchmarks and research.

## 3. What Would I Improve?

If I continued developing MeterWise, I would first improve the accuracy and completeness of its model pricing catalogue. The current prototype includes six providers with configured model prices, but it does not include three model tiers for every provider or automatically retrieve updated prices.

I would also improve the optimization engine. Currently, it compares configured prices and identifies potentially cheaper alternatives. It does not verify that a recommended model meets the same quality requirements as the original model. I would introduce task-specific benchmarks and evaluation criteria before presenting quality-based recommendations.

Another improvement would be implementing provider-specific batch pricing. The current form collects batch-related information, but batch discounts are not included in the calculation engine.

I would also add automated tests for more edge cases, LLM input validation, and browser behavior. The current suite contains eight unit tests focused on cost calculations and basic validation.

Finally, I would introduce a backend database, secure report sharing, and a more complete user experience. These improvements would help move the prototype towards a reliable production application.

## 4. What Did I Learn?

This project helped me improve both my technical skills and my understanding of building a software product.

I practised working with Next.js, React, TypeScript, and Tailwind CSS. I learned how to organise components, manage React state, handle form inputs, validate user-entered values, and save data using browser Local Storage.

I also gained practical experience writing reusable TypeScript functions for cost calculations. Separating the calculation engine from the user interface helped me understand why business logic should be organised independently.

Another important learning experience was automated testing. I used Vitest to test input cost, output cost, total cost, cached pricing, multiple workload calculations, invalid inputs, and currency formatting.

I also improved my understanding of Git and GitHub through regular commits, pushing changes, maintaining project documentation, and configuring a continuous integration workflow.

Beyond coding, I learned that building a useful product involves more than making an interface work. Pricing accuracy, customer research, quality evaluation, security, and honest product claims are also important. This project gave me practical experience with a complete development workflow, even though several production-level features remain unfinished.

## 5. What Are the Next Steps?

The next step is to review the existing application carefully and prepare a reliable submission. I would verify the workload form, cost calculations, provider and model selection, persistence, and the results displayed to users.

I would also run the automated tests, ESLint, TypeScript checks, and production build to identify any remaining technical issues. The GitHub repository and its continuous integration workflow should be checked to ensure the latest changes are pushed successfully.

After submission, I would prioritise the major incomplete product requirements. These include implementing natural-language workload intake with schema validation, adding verified model tiers, and supporting actual provider-specific batch pricing.

I would also improve the recommendation engine with task-specific quality benchmarks instead of relying only on price comparisons. A backend database, secure report-sharing functionality, lead capture, and production monitoring would be important future additions.

Customer research is another priority. I would speak with genuine developers or businesses that pay for LLM APIs, understand their cost-management problems, and use their feedback to improve the product.

My long-term goal is to turn MeterWise from a learning prototype into a useful and trustworthy tool for understanding and managing LLM API expenses.
