import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const dynamic = "force-static";

export default function CaseStudiesPage() {
  const cases = getAllPosts("case-studies");
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">Case Studies</h1>
        <p className="text-gray-600 dark:text-gray-400">Selected client work and outcomes.</p>
      </header>
      <ul className="grid gap-4">
        {cases.map((cs) => (
          <li key={cs.slug} className="rounded-lg border border-gray-200 dark:border-gray-800 p-4">
            <Link href={`/case-studies/${cs.slug}`} className="font-semibold hover:underline">
              {cs.title}
            </Link>
            {cs.description && (
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{cs.description}</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}