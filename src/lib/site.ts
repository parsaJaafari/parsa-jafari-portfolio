export const site = {
  name: "Parsa Jafari",
  role: "Senior Front-End Engineer",
  jobTitle: "Senior Front-End Engineer",
  email: "parsaj79@gmail.com",
  phoneDisplay: "+98 921 240 4524",
  phoneTel: "+989212404524",
  linkedin: "https://www.linkedin.com/in/parsa-jafari-146697187",
  github: "https://github.com/parsaJaafari",
  npm: "https://www.npmjs.com/package/@parsajaafarii/dep-guard",
  description:
    "Parsa Jafari shapes product solutions and builds fast web apps with React, Next.js, and Docker.",
  stack: [
    "TypeScript",
    "React",
    "Next.js",
    "Docker",
    "Zustand",
    "Tailwind",
    "Strapi",
  ],
} as const;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export const nav = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export function absoluteUrl(path: string) {
  return `${siteUrl}${path}`;
}
