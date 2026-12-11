export type ProjectGroup = "product" | "open-source";

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  slug: string;
  group: ProjectGroup;
  title: string;
  kicker: string;
  timeframe: string;
  summary: string;
  stack: string[];
  paragraphs: string[];
  links: ProjectLink[];
  command?: string;
};

export const projects: Project[] = [
  {
    slug: "dep-guard",
    group: "open-source",
    title: "dep-guard",
    kicker: "Published package",
    timeframe: "2026",
    summary:
      "A local CLI that scans an npm lockfile for known vulnerabilities and can block a git push when the result is incomplete or breaks your severity policy.",
    stack: ["Node.js", "TypeScript", "npm audit", "OSV"],
    links: [
      {
        label: "View on npm",
        href: "https://www.npmjs.com/package/@parsajaafarii/dep-guard",
      },
    ],
    command: "npx dep-guard scan --fail-on high",
    paragraphs: [
      "@parsajaafarii/dep-guard reads package.json and package-lock.json. It builds the dependency tree from the lockfile, including direct, transitive, dev, optional, and peer dependencies that are already locked. A scan does not install packages and does not modify the lockfile.",
      "npm audit and the OSV database run independently. Findings that refer to the same advisory, package, and installed version are deduped, then compared with a severity policy. By default, critical, high, and medium findings block. Low findings are allowed. Unknown findings warn.",
      "If either provider fails, the scan is incomplete. An incomplete scan is not treated as a clean result. dep-guard init installs a pre-push hook that rejects the push when the policy fails or the scan cannot be finished.",
      "dep-guard fix is a separate command. It updates direct dependencies that fail the policy. It does not run a package manager and it does not change package-lock.json. Transitive packages, git URLs, and unusual version ranges are reported and left unchanged. The hook never runs fix.",
    ],
  },
  {
    slug: "bimeh",
    group: "product",
    title: "White-label insurance workflows",
    kicker: "Bimeh.com",
    timeframe: "Nov 2025 – Present",
    summary:
      "End-to-end frontend delivery for a large insurance platform, including partner branding and a shared design system.",
    stack: ["Next.js", "React", "Zustand", "React Hook Form"],
    links: [],
    paragraphs: [
      "I own features from implementation and integration through testing, release, and production support on a large insurance platform.",
      "Partner companies get dynamic white-label implementations: configurable branding on top of reusable business workflows, so a new partner does not mean a new product.",
      "The monorepo design system follows Atomic Design. Unit tests for shared components are written around real usage, not only isolated props.",
      "With product, business, and marketing I improve multi-step insurance flows: navigation, accessibility, SEO, and how the code stays maintainable after the release.",
    ],
  },
  {
    slug: "melligold",
    group: "product",
    title: "A standalone Next.js application",
    kicker: "Melligold",
    timeframe: "May 2025 – Oct 2025",
    summary:
      "Migrated a legacy monolith into a Next.js 15 app and gave non-technical editors a Strapi site builder.",
    stack: ["Next.js 15", "React", "Strapi", "TypeScript"],
    links: [],
    paragraphs: [
      "The migration was about architecture and performance. A legacy monolithic application became a standalone Next.js 15 app that is easier to change and faster to ship.",
      "Editors needed to compose pages without a developer. I designed a Strapi site builder with components, dynamic zones, and SEO fields.",
      "I also built a navigation stack that keeps back-navigation useful and ignores query-parameter changes used only for filters and pagination. Public pages gained semantic HTML, clearer routing, and more careful font loading.",
    ],
  },
  {
    slug: "shakeylead",
    group: "product",
    title: "Operator tools and a Next.js migration",
    kicker: "Shakeylead",
    timeframe: "Aug 2022 – Feb 2025",
    summary:
      "Back-office tools for daily operations, plus a move from legacy React to Next.js 14, SWR, and Tailwind.",
    stack: ["Next.js 14", "React", "SWR", "Tailwind CSS"],
    links: [],
    paragraphs: [
      "Operators review KYC requests in a mobile back-office. Idle requests refresh on a two-minute timer so the queue does not go stale while someone is away from the screen.",
      "Access control covers both the back office and the end-user applications. Banking deployments pick up their theme from the domain.",
      "Alongside that product work I modernized legacy React 16 and 17 applications, moving them to Next.js 14, SWR, and Tailwind CSS.",
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function productProjects() {
  return projects.filter((project) => project.group === "product");
}

export function featuredProject() {
  return projects.find((project) => project.group === "open-source");
}
