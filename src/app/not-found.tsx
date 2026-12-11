import Link from "next/link";

export const dynamic = "force-static";

export default function NotFound() {
  return (
    <article className="py-16 sm:py-24">
      <h1 className="font-display text-5xl tracking-tight">Page not found</h1>
      <p className="mt-6 max-w-xl leading-relaxed">
        That route is not on this site.
      </p>
      <p className="mt-6">
        <Link
          href="/"
          className="underline decoration-ink/30 underline-offset-4 hover:decoration-trail"
        >
          Back to Parsa Jafari
        </Link>
      </p>
    </article>
  );
}
