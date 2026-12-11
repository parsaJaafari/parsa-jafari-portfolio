import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getProject, projects } from "@/content/projects";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamic = "force-static";
export const dynamicParams = false;

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) {
    return {};
  }

  return pageMeta({
    title: project.title,
    description: `${project.summary} A project by ${site.name}.`,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) {
    notFound();
  }

  return (
    <article className="py-16 sm:py-24">
      <p className="font-mono text-xs text-muted">
        <Link
          href="/projects"
          className="underline decoration-ink/30 underline-offset-4 hover:decoration-trail"
        >
          Projects
        </Link>
        {" · "}
        {project.kicker} · {project.timeframe}
      </p>
      <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl">
        {project.title}
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed">{project.summary}</p>
      <p className="mt-6 font-mono text-xs text-muted">
        {project.stack.join(" · ")}
      </p>
      <div className="mt-10 max-w-2xl space-y-5 leading-relaxed">
        {project.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {project.command ? (
        <pre className="mt-8 max-w-2xl overflow-x-auto bg-ink px-4 py-3 font-mono text-sm text-paper">
          <code>{project.command}</code>
        </pre>
      ) : null}
      {project.links.length > 0 ? (
        <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {project.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="underline decoration-ink/30 underline-offset-4 hover:decoration-trail"
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
