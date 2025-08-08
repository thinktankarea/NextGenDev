import fs from "fs";
import path from "path";
import matter from "gray-matter";

export type PostFrontmatter = {
  title: string;
  description?: string;
  date?: string; // ISO string
  tags?: string[];
  cover?: string;
};

export type Post = PostFrontmatter & {
  slug: string;
  content: string;
};

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const CASE_DIR = path.join(process.cwd(), "content", "case-studies");

function readDirSafe(dirPath: string): string[] {
  try {
    return fs.readdirSync(dirPath);
  } catch {
    return [];
  }
}

export function getAllSlugs(kind: "blog" | "case-studies"): string[] {
  const base = kind === "blog" ? BLOG_DIR : CASE_DIR;
  return readDirSafe(base)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export function getPostBySlug(kind: "blog" | "case-studies", slug: string): Post | null {
  const dir = kind === "blog" ? BLOG_DIR : CASE_DIR;
  const file = path.join(dir, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const source = fs.readFileSync(file, "utf8");
  const { data, content } = matter(source);
  const fm = data as PostFrontmatter;
  return {
    slug,
    content,
    ...fm,
  };
}

export function getAllPosts(kind: "blog" | "case-studies"): Post[] {
  return getAllSlugs(kind)
    .map((slug) => getPostBySlug(kind, slug))
    .filter((p): p is Post => Boolean(p))
    .sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));
}