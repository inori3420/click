"use client";

import Link from "next/link";
import { useState } from "react";
import { ButtonPreview } from "@/components/buttons/preview-buttons";
import { buttonTitle, fieldText } from "@/lib/prismic-buttons";

export function ButtonCard({ button }) {
  const [isPreviewing, setIsPreviewing] = useState(false);
  const title = buttonTitle(button);
  const componentKey = fieldText(button.data.preview_component_key);

  return (
    <article
      onMouseEnter={() => setIsPreviewing(true)}
      onMouseLeave={() => setIsPreviewing(false)}
      className="group relative flex min-h-72 flex-col justify-between rounded-lg border border-line bg-surface p-5 transition-colors hover:border-coal"
      data-enter
    >
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-xl font-semibold tracking-tight text-coal">
          {title}
        </h2>
        <span className="rounded-full border border-line px-2.5 py-1 text-[0.65rem] font-medium uppercase tracking-[0.12em] text-muted transition-colors group-hover:border-coal/30 group-hover:text-coal">
          {button.data.difficulty || "beginner"}
        </span>
      </div>
      <div className="pointer-events-none flex min-h-40 items-center justify-center">
        <ButtonPreview
          componentKey={componentKey}
          label={title}
          isActive={isPreviewing}
        />
      </div>
      <Link
        href={`/buttons/${button.uid}`}
        onFocus={() => setIsPreviewing(true)}
        onBlur={() => setIsPreviewing(false)}
        className="absolute inset-0 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-accent"
        aria-label={`View ${title} docs`}
      />
      <p
        className="pointer-events-none text-xs font-medium uppercase tracking-[0.18em] text-muted transition-colors group-hover:text-coal"
        aria-hidden="true"
      >
        View docs
      </p>
    </article>
  );
}
