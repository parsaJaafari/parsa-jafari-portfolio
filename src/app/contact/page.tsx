import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export const metadata = pageMeta({
  title: "Contact",
  description: `Contact ${site.name}: phone, email, LinkedIn, and GitHub.`,
  path: "/contact",
});

const channels = [
  {
    label: "Phone",
    href: `tel:${site.phoneTel}`,
    value: site.phoneDisplay,
    external: false,
  },
  {
    label: "Email",
    href: `mailto:${site.email}`,
    value: site.email,
    external: false,
  },
  {
    label: "LinkedIn",
    href: site.linkedin,
    value: "linkedin.com/in/parsa-jafari",
    external: true,
  },
  {
    label: "GitHub",
    href: site.github,
    value: "github.com/parsaJaafari",
    external: true,
  },
] as const;

export default function ContactPage() {
  return (
    <article className="py-16 sm:py-24">
      <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
        Contact
      </p>
      <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.05] tracking-tight sm:text-6xl">
        {site.name}
      </h1>
      <p className="mt-8 max-w-xl text-lg leading-relaxed">
        I take on product work in React, Next.js, and Docker. Write, call, or
        find me on the profiles below.
      </p>
      <ul className="mt-14 max-w-2xl">
        {channels.map((channel) => (
          <li key={channel.label} className="border-t border-ink/10 py-6">
            <p className="font-mono text-xs tracking-[0.16em] text-muted uppercase">
              {channel.label}
            </p>
            <a
              href={channel.href}
              className="mt-2 inline-block font-display text-3xl tracking-tight underline decoration-ink/20 underline-offset-4 hover:decoration-trail sm:text-4xl"
              {...(channel.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {channel.value}
            </a>
          </li>
        ))}
      </ul>
    </article>
  );
}
