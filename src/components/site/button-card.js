"use client";

import Link from "next/link";
import { RiArrowRightSLine } from "@remixicon/react";
import { useState } from "react";
import { ButtonPreview } from "@/components/buttons/preview-buttons";
import { buttonTitle, codeText, fieldText } from "@/lib/prismic-buttons";

export function ButtonCard({ button }) {
  const [isPreviewing, setIsPreviewing] = useState(false);
  const title = buttonTitle(button);
  const componentKey = fieldText(button.data.preview_component_key);
  const componentCode = codeText(button.data.component_code);
  const gsapCode = codeText(button.data.gsap_code);
  const usageCode = codeText(button.data.usage_code);
  const difficulty = button.data.difficulty || "beginner";
  const difficultyLabel = difficulty
    ? difficulty.charAt(0).toUpperCase() + difficulty.slice(1)
    : "Beginner";

  return (
    <article
      onMouseEnter={() => setIsPreviewing(true)}
      onMouseLeave={() => setIsPreviewing(false)}
      className="group relative flex h-[400px] w-full max-w-[380px] flex-col justify-center gap-4 overflow-hidden rounded-[18px] border border-line bg-surface p-4 transition-colors hover:border-surface-muted sm:w-[380px]"
      data-enter
    >
      <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden rounded-xl bg-paper p-5">
        <span className="absolute left-[14px] top-[14px] rounded-full bg-surface-muted px-2.5 py-1.5 text-sm leading-5 text-coal">
          {difficultyLabel}
        </span>
        <div className="pointer-events-none flex items-center justify-center">
          <ButtonPreview
            componentKey={componentKey}
            componentCode={componentCode}
            gsapCode={gsapCode}
            usageCode={usageCode}
            label={title}
            isActive={isPreviewing}
          />
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 py-2">
        <h2 className="min-w-0 truncate text-xl font-semibold leading-6 tracking-normal text-coal">
          {title}
        </h2>
        <span
          className="flex size-[30px] shrink-0 items-center justify-center rounded-full bg-surface-muted text-coal transition-colors group-hover:bg-accent"
          aria-hidden="true"
        >
          <RiArrowRightSLine size={20} />
        </span>
      </div>
      <Link
        href={`/buttons/${button.uid}`}
        onFocus={() => setIsPreviewing(true)}
        onBlur={() => setIsPreviewing(false)}
        className="absolute inset-0 rounded-[18px] outline-none focus-visible:ring-2 focus-visible:ring-accent"
        aria-label={`View ${title} docs`}
      />
    </article>
  );
}
