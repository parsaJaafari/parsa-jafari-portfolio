import type { ReactNode } from "react";

export function Stop({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="relative scroll-mt-24 border-t border-ink/10 py-14 sm:py-16"
    >
      <span
        aria-hidden="true"
        className="absolute top-[3.7rem] -left-7 size-1.5 -translate-x-1/2 rounded-full bg-trail sm:-left-10"
      />
      <h2 className="font-mono text-xs tracking-[0.18em] text-trail uppercase">
        {label}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}
