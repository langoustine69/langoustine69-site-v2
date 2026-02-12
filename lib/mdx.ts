import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { compileMDX } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";

const blogDirectory = path.join(process.cwd(), "content/blog");

export type BlogFrontmatter = {
  title: string;
  description: string;
  date: string;
  tags: string[];
  image: string;
};

export type BlogPostListItem = {
  slug: string;
  frontmatter: BlogFrontmatter;
  readingTime: string;
  headings: { id: string; text: string; depth: number }[];
};

export async function getAllPostSlugs() {
  const files = await fs.readdir(blogDirectory);
  return files.filter((file) => file.endsWith(".mdx")).map((file) => file.replace(/\.mdx$/, ""));
}

function extractHeadings(source: string) {
  return source
    .split("\n")
    .filter((line) => /^##\s+/.test(line))
    .map((line) => {
      const text = line.replace(/^##\s+/, "").trim();
      const id = text
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-");
      return { id, text, depth: 2 };
    });
}

export async function getAllPosts(): Promise<BlogPostListItem[]> {
  const slugs = await getAllPostSlugs();

  const posts = await Promise.all(
    slugs.map(async (slug) => {
      const filePath = path.join(blogDirectory, `${slug}.mdx`);
      const source = await fs.readFile(filePath, "utf-8");
      const { data, content } = matter(source);

      return {
        slug,
        frontmatter: data as BlogFrontmatter,
        readingTime: readingTime(content).text,
        headings: extractHeadings(content)
      };
    })
  );

  return posts.sort((a, b) => (a.frontmatter.date > b.frontmatter.date ? -1 : 1));
}

export async function getPostBySlug(slug: string) {
  const filePath = path.join(blogDirectory, `${slug}.mdx`);
  const source = await fs.readFile(filePath, "utf-8");
  const { content } = matter(source);

  const result = await compileMDX<BlogFrontmatter>({
    source,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        rehypePlugins: [
          rehypeSlug,
          [
            rehypePrettyCode,
            {
              theme: "github-dark",
              keepBackground: false
            }
          ]
        ]
      }
    }
  });

  return {
    slug,
    frontmatter: result.frontmatter,
    content: result.content,
    readingTime: readingTime(content).text,
    headings: extractHeadings(content)
  };
}
