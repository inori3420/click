import { CopyButton } from "@/components/site/copy-button";

export function CodeBlock({ title, code }) {
  if (!code) return null;

  return (
    <section className="border-t border-line py-7">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-muted">
          {title}
        </h2>
        <CopyButton value={code} />
      </div>
      <pre className="overflow-x-auto rounded-lg bg-coal p-5 text-sm leading-7 text-paper">
        <code>{code}</code>
      </pre>
    </section>
  );
}
