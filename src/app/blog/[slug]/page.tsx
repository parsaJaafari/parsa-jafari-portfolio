import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { formatDate, getPost, posts } from "@/content/blog";
import { pageMeta } from "@/lib/seo";

export const dynamic = "force-static";
export const dynamicParams = false;

type BlogPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    return {};
  }

  return pageMeta({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogPostPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) {
    notFound();
  }

  const Content = post.Content;

  return (
    <article className="py-16 sm:py-24">
      <p className="font-mono text-xs text-muted">
        <Link
          href="/blog"
          className="underline decoration-ink/30 underline-offset-4 hover:decoration-trail"
        >
          Blog
        </Link>
        {" · "}
        <time dateTime={post.date}>{formatDate(post.date)}</time>
      </p>
      <h1 className="mt-4 max-w-3xl font-display text-4xl leading-[1.05] tracking-tight sm:text-6xl">
        {post.title}
      </h1>
      <div className="mt-10">
        <Content />
      </div>
    </article>
  );
}
