import type { Metadata } from "next";
import { BlogCard } from "@/components/blog-card";
import { getAllPosts } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on building x402 agents, distribution, and micropayments.",
  openGraph: {
    images: [{ url: "/og?title=Blog" }]
  }
};

export default async function BlogPage() {
  const posts = await getAllPosts();

  return (
    <section className="space-y-6">
      <p className="text-sm text-zinc-400">langoustine69@portfolio:~/blog$ cat posts/</p>
      <div className="space-y-4">
        {posts.map((post) => (
          <BlogCard
            key={post.slug}
            slug={post.slug}
            title={post.frontmatter.title}
            description={post.frontmatter.description}
            date={post.frontmatter.date}
            readingTime={post.readingTime}
          />
        ))}
      </div>
    </section>
  );
}
