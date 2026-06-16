import Link from "next/link";
import { ButtonPreview } from "@/components/buttons/preview-buttons";
import { buttonTitle, fieldText } from "@/lib/prismic-buttons";

export function ButtonCard({ button }) {
  const title = buttonTitle(button);
  const summary = fieldText(button.data.summary);
  const componentKey = fieldText(button.data.preview_component_key);
  const tags = button.data.tags || [];

  return (
    <Link
      href={`/buttons/${button.uid}`}
      className="group grid gap-6 border-t border-line py-8 outline-none transition-colors hover:border-coal focus-visible:ring-2 focus-visible:ring-accent md:grid-cols-[minmax(0,1fr)_minmax(280px,420px)]"
      data-enter
    >
      <div className="min-w-0">
        <div className="mb-3 flex flex-wrap items-center gap-2">
          <h2 className="text-2xl font-semibold tracking-tight text-coal">
            {title}
          </h2>
          <span className="rounded-full border border-line px-2.5 py-1 text-xs font-medium uppercase tracking-[0.12em] text-muted">
            {button.data.difficulty || "beginner"}
          </span>
        </div>
        <p className="max-w-xl text-base leading-7 text-muted">{summary}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <span key={`${tag.label}-${index}`} className="text-xs text-muted">
              #{tag.label}
            </span>
          ))}
        </div>
      </div>
      <div className="flex min-h-40 items-center justify-center rounded-lg border border-line bg-surface p-8 transition-colors group-hover:border-coal/40">
        <ButtonPreview componentKey={componentKey} label={title} />
      </div>
    </Link>
  );
}
