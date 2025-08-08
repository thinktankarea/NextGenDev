import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="space-y-16">
      <section className="text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
          Build AI‑powered products with
          <span className="block bg-gradient-to-r from-brand-violet to-brand-green bg-clip-text text-transparent"> NextGenDev</span>
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          We architect, build, and scale SaaS platforms, full‑stack apps, and ML/AI integrations. From MVP to enterprise, we ship fast.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Button asChild>
            <a href="/contact">Start a project</a>
          </Button>
          <Button variant="outline" asChild>
            <a href="/case-studies">Case studies</a>
          </Button>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6">
        {["SaaS Platforms", "AI Agents", "Full‑Stack Web"].map((title) => (
          <div key={title} className="rounded-xl border border-gray-200 dark:border-gray-800 p-6">
            <h3 className="font-semibold text-lg">{title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              Production‑ready systems with delightful UX, robust APIs, and measurable outcomes.
            </p>
          </div>
        ))}
      </section>

      <section className="text-center">
        <h2 className="text-2xl font-bold">Latest thinking</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
          Read our insights on building with LLMs, agents, and scalable cloud architectures.
        </p>
        <div className="mt-4">
          <Link href="/blog" className="btn-secondary">Read the blog</Link>
        </div>
      </section>
    </div>
  );
}