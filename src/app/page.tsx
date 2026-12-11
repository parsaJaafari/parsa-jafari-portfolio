import Image from "next/image";
import Link from "next/link";

import { Stop } from "@/components/stop";
import { formatDate, posts } from "@/content/blog";
import { featuredProject, productProjects } from "@/content/projects";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export const metadata = pageMeta({
  title: `${site.name} — Product engineer`,
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

export default function Home() {
  const openSource = featuredProject();
  const writing = posts[0];

  return (
    <>
      <section className="grid items-center gap-10 py-16 sm:py-24 md:grid-cols-[minmax(0,1fr)_auto]">
        <div>
          <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
            {site.role}
          </p>
          <h1 className="mt-4 font-display text-5xl leading-[1.05] tracking-tight sm:text-7xl">
            {site.name}
          </h1>
          <p className="mt-8 max-w-xl text-xl leading-relaxed">
            I shape product solutions and build{" "}
            <span className="text-trail">fast</span> web apps with React,
            Next.js, and Docker.
          </p>
          <p className="mt-6 font-mono text-sm text-muted">
            {site.stack.join(" · ")}
          </p>
        </div>
        <Image
          src="/parsa-photo.jpg"
          alt="Portrait of Parsa Jafari"
          width={640}
          height={640}
          priority
          className="size-40 shrink-0 rounded-full object-cover object-[center_18%] ring-1 ring-ink/15 sm:size-52"
        />
      </section>

      <Stop id="work" label="Work">
        <ul>
          {productProjects().map((project) => (
            <li
              key={project.slug}
              className="border-b border-ink/10 py-8 first:pt-0 last:border-b-0"
            >
              <Link href={`/projects/${project.slug}`} className="block max-w-2xl">
                <p className="font-mono text-xs text-muted">
                  {project.kicker} · {project.timeframe}
                </p>
                <h3 className="mt-2 font-display text-3xl tracking-tight">
                  {project.title}
                </h3>
                <p className="mt-3 leading-relaxed text-ink/80">
                  {project.summary}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </Stop>

      {openSource ? (
        <Stop id="open-source" label="Open source">
          <p className="font-mono text-xs text-muted">
            {openSource.kicker} · @parsajaafarii/dep-guard
          </p>
          <h3 className="mt-2 font-display text-4xl tracking-tight">
            <Link href={`/projects/${openSource.slug}`}>{openSource.title}</Link>
          </h3>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">
            {openSource.summary}
          </p>
          <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <Link
              href={`/projects/${openSource.slug}`}
              className="underline decoration-ink/30 underline-offset-4 hover:decoration-trail"
            >
              Read the project
            </Link>
            <a
              href={site.npm}
              className="underline decoration-ink/30 underline-offset-4 hover:decoration-trail"
              target="_blank"
              rel="noopener noreferrer"
            >
              View on npm
            </a>
          </p>
        </Stop>
      ) : null}

      {writing ? (
        <Stop id="writing" label="Writing">
          <p className="font-mono text-xs text-muted">
            <time dateTime={writing.date}>{formatDate(writing.date)}</time>
          </p>
          <h3 className="mt-2 max-w-2xl font-display text-3xl tracking-tight">
            <Link href={`/blog/${writing.slug}`}>{writing.title}</Link>
          </h3>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink/80">
            {writing.summary}
          </p>
          <p className="mt-6">
            <Link
              href="/blog"
              className="text-sm underline decoration-ink/30 underline-offset-4 hover:decoration-trail"
            >
              All writing
            </Link>
          </p>
        </Stop>
      ) : null}

      <Stop id="contact" label="Contact">
        <p className="max-w-xl text-lg leading-relaxed">
          For product work, a performance problem, or a question about
          dep-guard.
        </p>
        <p className="mt-6">
          <Link
            href="/contact"
            className="font-display text-3xl tracking-tight underline decoration-ink/20 underline-offset-4 hover:decoration-trail"
          >
            {site.phoneDisplay}
          </Link>
        </p>
      </Stop>
    </>
  );
}
