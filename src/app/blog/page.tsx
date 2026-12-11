import Link from "next/link";

import { formatDate, posts } from "@/content/blog";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export const metadata = pageMeta({
  title: "Blog",
  description: `Writing by ${site.name} on product engineering, React, Next.js, and shipping safer dependency scans.`,
  path: "/blog",
});

export default function BlogPage() {
  return (
    <article className="py-16 sm:py-24">
      <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
        Blog
      </p>
      <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl">
        Notes from the work.
      </h1>
      <ul className="mt-14">
        {posts.map((post) => (
          <li key={post.slug} className="border-t border-ink/10 py-10">
            <Link href={`/blog/${post.slug}`} className="block max-w-2xl">
              <time
                dateTime={post.date}
                className="font-mono text-xs text-muted"
              >
                {formatDate(post.date)}
              </time>
              <h2 className="mt-2 font-display text-3xl tracking-tight">
                {post.title}
              </h2>
              <p className="mt-3 leading-relaxed text-ink/80">
                {post.summary}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
