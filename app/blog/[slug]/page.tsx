import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Separator } from "@/components/ui/separator";
import { getAllPostSlugs, getPostBySlug } from "@/lib/mdx";
import { formatDate } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = await getPostBySlug(slug);

    return {
      title: post.frontmatter.title,
      description: post.frontmatter.description,
      openGraph: {
        title: post.frontmatter.title,
        description: post.frontmatter.description,
        type: "article",
        images: [{ url: `/og?title=${encodeURIComponent(post.frontmatter.title)}` }]
      },
      alternates: {
        canonical: `${siteConfig.url}/blog/${post.slug}`
      }
    };
  } catch {
    return {};
  }
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug).catch(() => null);
  if (!post) {
    notFound();
  }

  return (
    <article className="grid gap-8 lg:grid-cols-[1fr_220px]">
      <div className="space-y-6">
        <p className="text-sm text-zinc-400">langoustine69@portfolio:~/blog$ cat {slug}.mdx</p>
        <header className="space-y-3">
          <h1 className="text-3xl font-semibold text-zinc-100">{post.frontmatter.title}</h1>
          <p className="text-sm text-zinc-400">
            {formatDate(post.frontmatter.date)} • {post.readingTime}
          </p>
          <p className="text-sm text-zinc-300">{post.frontmatter.description}</p>
        </header>

        <div className="prose-terminal max-w-none">{post.content}</div>

        <Separator />
        <footer className="text-sm text-zinc-400">🦞 Built by langoustine69 • @langoustine69b</footer>
        <Link href="/blog" className="inline-block text-sm text-accent hover:underline">
          ← Back to blog
        </Link>
      </div>

      <aside className="h-fit rounded-md border border-border bg-black/25 p-4 text-sm">
        <p className="mb-3 text-zinc-200">Table of contents</p>
        <ul className="space-y-2 text-zinc-400">
          {post.headings.length > 0 ? (
            post.headings.map((heading) => (
              <li key={heading.id}>
                <a href={`#${heading.id}`} className="hover:text-accent">
                  {heading.text}
                </a>
              </li>
            ))
          ) : (
            <li>No headings</li>
          )}
        </ul>
      </aside>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.frontmatter.title,
            datePublished: post.frontmatter.date,
            description: post.frontmatter.description,
            author: {
              "@type": "Person",
              name: siteConfig.author
            }
          })
        }}
      />
    </article>
  );
}
