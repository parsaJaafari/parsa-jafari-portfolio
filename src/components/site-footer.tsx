import Link from "next/link";

import { nav, site } from "@/lib/site";

const linkClass =
  "underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-trail";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-ink/10">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-10 sm:px-10">
        <div>
          <p className="font-display text-2xl tracking-tight">{site.name}</p>
        </div>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <a href={`mailto:${site.email}`} className={`${linkClass} text-sm`}>
            {site.email}
          </a>
        </div>
      </div>
    </footer>
  );
}
