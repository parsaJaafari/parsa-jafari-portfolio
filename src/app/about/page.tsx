import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export const metadata = pageMeta({
  title: "About",
  description: `About ${site.name}, a senior front-end engineer who builds product solutions with React, Next.js, and Docker.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <article className="py-16 sm:py-24">
      <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
        About
      </p>
      <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl">
        Product work, shipped so it stays fast.
      </h1>
      <div className="mt-10 max-w-2xl space-y-5 text-lg leading-relaxed">
        <p>
          I build the parts of a product that people touch every day:
          multi-step flows, back offices, and the design system that keeps
          them consistent. The work is React and Next.js, and I use Docker
          when an app needs a predictable runtime.
        </p>
        <p>
          At Bimeh.com I own frontend delivery for a large insurance platform.
          That means white-label flows for partner companies and a monorepo
          design system, from the first implementation through production
          support. At Melligold I took a legacy monolith to a standalone
          Next.js 15 application and built a site editor for people who do
          not write code. At Shakeylead I shipped operator tools and migrated
          older React apps to Next.js. At Snapp Group I refactored class
          components to hooks and contributed to a shared Storybook system.
        </p>
        <p>
          I sit with product, business, and marketing when the workflow is
          the product. Accessibility, semantic HTML, and performance are part
          of that delivery, not a later pass. I also publish tools when a
          repeated problem deserves one:{" "}
          <a
            href={site.npm}
            className="underline decoration-ink/30 underline-offset-4 hover:decoration-trail"
            target="_blank"
            rel="noopener noreferrer"
          >
            @parsajaafarii/dep-guard
          </a>
          .
        </p>
      </div>
      <dl className="mt-14 max-w-2xl space-y-4 border-t border-ink/10 pt-8 text-sm leading-relaxed">
        <div>
          <dt className="font-mono text-xs tracking-[0.16em] text-muted uppercase">
            Education
          </dt>
          <dd className="mt-1">
            Bachelor of Software Engineering, University of Guilan, 2018–2022.
          </dd>
        </div>
        <div>
          <dt className="font-mono text-xs tracking-[0.16em] text-muted uppercase">
            Languages
          </dt>
          <dd className="mt-1">
            Persian, native. English, proficient. German, upper-intermediate.
          </dd>
        </div>
        <div>
          <dt className="font-mono text-xs tracking-[0.16em] text-muted uppercase">
            Based
          </dt>
          <dd className="mt-1">Iran. Open to relocation to Germany.</dd>
        </div>
      </dl>
    </article>
  );
}
