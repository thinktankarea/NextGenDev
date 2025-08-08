import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllSlugs, getPostBySlug } from "@/lib/posts";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return getAllSlugs("case-studies").map((slug) => ({ slug }));
}

export default function CaseStudyPage({ params }: { params: { slug: string } }) {
  const cs = getPostBySlug("case-studies", params.slug);
  if (!cs) return notFound();

  return (
    <article className="prose dark:prose-invert max-w-none">
      <h1>{cs.title}</h1>
      <MDXRemote
        source={cs.content}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm] as any,
            rehypePlugins: [rehypeSlug, [rehypeAutolinkHeadings, { behavior: "wrap" }]] as any,
          },
        }}
      />
    </article>
  );
}