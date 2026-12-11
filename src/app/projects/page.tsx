import Link from "next/link";

import { projects } from "@/content/projects";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export const metadata = pageMeta({
  title: "Projects",
  description: `Projects by ${site.name}: the npm package @parsajaafarii/dep-guard, and product work in React, Next.js, and Docker.`,
  path: "/projects",
});

export default function ProjectsPage() {
  const ordered = [
    ...projects.filter((project) => project.group === "open-source"),
    ...projects.filter((project) => project.group === "product"),
  ];

  return (
    <article className="py-16 sm:py-24">
      <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
        Projects
      </p>
      <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl">
        Tools and products I have shipped.
      </h1>
      <ul className="mt-14">
        {ordered.map((project) => (
          <li key={project.slug} className="border-t border-ink/10 py-10">
            <Link href={`/projects/${project.slug}`} className="block max-w-2xl">
              <p className="font-mono text-xs text-muted">
                {project.kicker} · {project.timeframe}
              </p>
              <h2 className="mt-2 font-display text-3xl tracking-tight sm:text-4xl">
                {project.title}
              </h2>
              <p className="mt-3 leading-relaxed text-ink/80">{project.summary}</p>
              <p className="mt-4 font-mono text-xs text-muted">
                {project.stack.join(" · ")}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}
