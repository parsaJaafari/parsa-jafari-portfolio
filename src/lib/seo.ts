import type { Metadata } from "next";

import { absoluteUrl, site, siteUrl } from "@/lib/site";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  absoluteTitle?: boolean;
};

export function pageMeta({
  title,
  description,
  path,
  absoluteTitle = false,
}: PageMetaInput): Metadata {
  const fullTitle = absoluteTitle
    ? title
    : `${title} — ${site.name}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      type: "website",
      siteName: site.name,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.jobTitle,
    url: siteUrl,
    email: site.email,
    telephone: "+98-921-240-4524",
    image: absoluteUrl("/parsa-photo.jpg"),
    sameAs: [site.linkedin, site.github, site.npm],
    knowsAbout: [
      "React",
      "Next.js",
      "Docker",
      "TypeScript",
      "product engineering",
    ],
  };
}
