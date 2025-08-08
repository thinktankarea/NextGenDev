import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const dynamic = "force-static";

export default function BlogPage() {
  const posts = getAllPosts("blog");
  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">Blog</h1>
        <p className="text-gray-600 dark:text-gray-400">Insights on SaaS, ML, and AI integrations.</p>
      </header>
      <ul className="grid gap-4">
        {posts.map((post) => (
          <li key={post.slug} className="rounded-lg border border-gray-200 dark:border-gray-800 p-4">
            <Link href={`/blog/${post.slug}`} className="font-semibold hover:underline">
              {post.title}
            </Link>
            {post.description && (
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{post.description}</p>
            )}
            {post.date && (
              <p className="text-xs text-gray-500 mt-2">{new Date(post.date).toLocaleDateString()}</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}