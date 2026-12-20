import WorkloadForm from "./components/WorkloadForm";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      {/* Navbar */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <h1 className="text-2xl font-bold tracking-tight">
          Meter<span className="text-cyan-400">Wise</span>
        </h1>

        <a
          href="#optimizer"
          className="rounded-lg border border-slate-700 px-5 py-2 text-sm font-medium transition hover:border-cyan-400 hover:text-cyan-400"
        >
          Get Started
        </a>
      </nav>

      {/* Hero Section */}
      <section className="mx-auto flex max-w-7xl flex-col items-center px-6 pb-20 pt-24 text-center">
        <div className="mb-6 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
          Smarter AI spending starts here
        </div>

        <h2 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
          Reduce Your LLM Costs.
          <span className="block text-cyan-400">
            Make Smarter AI Model Choices.
          </span>
        </h2>

        <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-400">
          Discover smarter AI models, optimize your API usage, and understand
          how much your business can save.
        </p>

        <a
          href="#optimizer"
          className="mt-10 rounded-xl bg-cyan-400 px-8 py-4 font-semibold text-slate-950 transition hover:bg-cyan-300"
        >
          Calculate Your Savings →
        </a>

        <p className="mt-4 text-sm text-slate-500">
          Free cost analysis · No account required
        </p>
      </section>

      {/* Features */}
      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-20 md:grid-cols-3">
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7">
          <div className="mb-4 text-3xl">📊</div>
          <h3 className="text-xl font-semibold">Understand Your Costs</h3>
          <p className="mt-3 leading-7 text-slate-400">
            See how much your current AI workload costs every month.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7">
          <div className="mb-4 text-3xl">⚡</div>
          <h3 className="text-xl font-semibold">Find Better Models</h3>
          <p className="mt-3 leading-7 text-slate-400">
            Compare AI models and find cost-effective alternatives.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-7">
          <div className="mb-4 text-3xl">💰</div>
          <h3 className="text-xl font-semibold">Discover Savings</h3>
          <p className="mt-3 leading-7 text-slate-400">
            Explore opportunities to reduce your monthly API spending.
          </p>
        </div>
      </section>

      {/* Optimizer Placeholder */}
      <WorkloadForm />

      {/* Footer */}
      <footer className="border-t border-slate-800 px-6 py-6 text-center text-sm text-slate-500">
        © 2026 MeterWise. Built for smarter AI spending.
      </footer>
    </main>
  );
}
