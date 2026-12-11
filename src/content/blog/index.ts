import type { ComponentType } from "react";

import FailClosed from "@/content/blog/fail-closed.mdx";

export type Post = {
  slug: string;
  title: string;
  description: string;
  summary: string;
  date: string;
  Content: ComponentType;
};

export const posts: Post[] = [
  {
    slug: "fail-closed",
    title: "Fail a dependency scan when you cannot prove it is clean",
    description:
      "Why Parsa Jafari treats an incomplete npm audit or OSV response as a failed scan in dep-guard, not a clean one.",
    summary:
      "An incomplete dependency scan is not a clean one. dep-guard fails closed when npm audit or OSV cannot finish.",
    date: "2026-12-11",
    Content: FailClosed,
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function formatDate(isoDate: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${isoDate}T00:00:00Z`));
}
