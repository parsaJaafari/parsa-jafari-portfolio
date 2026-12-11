import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  h2: (props) => (
    <h2 className="mt-10 font-display text-2xl tracking-tight" {...props} />
  ),
  p: (props) => <p className="mt-4 max-w-2xl leading-relaxed" {...props} />,
  a: (props) => (
    <a
      className="underline decoration-ink/30 underline-offset-4 hover:decoration-trail"
      {...props}
    />
  ),
  ul: (props) => <ul className="mt-4 max-w-2xl list-disc pl-5" {...props} />,
  li: (props) => <li className="mt-2 leading-relaxed" {...props} />,
  code: (props) => (
    <code className="font-mono text-[0.92em]" {...props} />
  ),
  pre: (props) => (
    <pre
      className="mt-6 max-w-2xl overflow-x-auto bg-ink px-4 py-3 font-mono text-sm text-paper"
      {...props}
    />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
