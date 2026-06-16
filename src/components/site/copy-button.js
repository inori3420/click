"use client";

import { useRef, useState } from "react";
import gsap from "gsap";

export function CopyButton({ value, label = "Copy" }) {
  const ref = useRef(null);
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  async function handleCopy() {
    if (!value) return;

    try {
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);

      setCopied(true);
      setFailed(false);
    } catch {
      setFailed(true);
      setCopied(false);
    }

    gsap.fromTo(
      ref.current,
      { y: 2, scale: 0.98 },
      { y: 0, scale: 1, duration: 0.35, ease: "elastic.out(1, 0.6)" },
    );

    window.setTimeout(() => {
      setCopied(false);
      setFailed(false);
    }, 1400);
  }

  return (
    <button
      ref={ref}
      type="button"
      onClick={handleCopy}
      className="rounded-full border border-coal/15 px-3 py-1.5 text-xs font-medium text-coal transition-colors hover:border-coal hover:bg-coal hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      {failed ? "Failed" : copied ? "Copied" : label}
    </button>
  );
}
