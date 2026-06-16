export const seedButtons = [
  {
    id: "seed-magnetic-fill",
    uid: "magnetic-fill",
    first_publication_date: "2026-06-16T00:00:00+0000",
    data: {
      name: [{ type: "heading1", text: "Magnetic Fill", spans: [] }],
      summary:
        "A calm CTA with a cursor-aware fill that gives the button a tactile pull.",
      preview_component_key: "magnetic-fill",
      difficulty: "intermediate",
      status: "free",
      tags: [{ label: "hover" }, { label: "cta" }, { label: "magnetic" }],
      component_code: [
        {
          type: "preformatted",
          text: `"use client";

import { useRef } from "react";
import gsap from "gsap";

export function MagneticFillButton({ children = "Explore button" }) {
  const buttonRef = useRef(null);
  const fillRef = useRef(null);

  function handleMove(event) {
    const button = buttonRef.current;
    const fill = fillRef.current;
    if (!button || !fill) return;

    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    gsap.to(fill, { x, y, scale: 1, duration: 0.35, ease: "power3.out" });
    gsap.to(button, {
      x: (x - rect.width / 2) * 0.08,
      y: (y - rect.height / 2) * 0.08,
      duration: 0.35,
      ease: "power3.out",
    });
  }

  function handleLeave() {
    gsap.to(buttonRef.current, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1, 0.45)" });
    gsap.to(fillRef.current, { scale: 0, duration: 0.28, ease: "power2.in" });
  }

  return (
    <button
      ref={buttonRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative isolate overflow-hidden rounded-full border border-[#141414] px-7 py-3 text-sm font-medium text-[#141414]"
    >
      <span
        ref={fillRef}
        className="absolute left-0 top-0 -z-10 h-24 w-24 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-[#141414]"
      />
      <span className="relative transition-colors duration-200 group-hover:text-white">
        {children}
      </span>
    </button>
  );
}`,
          spans: [],
        },
      ],
      usage_code: [
        {
          type: "preformatted",
          text: `<MagneticFillButton>Explore button</MagneticFillButton>`,
          spans: [],
        },
      ],
      gsap_code: [
        {
          type: "preformatted",
          text: `gsap.to(fill, { x, y, scale: 1, duration: 0.35, ease: "power3.out" });
gsap.to(button, {
  x: (x - rect.width / 2) * 0.08,
  y: (y - rect.height / 2) * 0.08,
  duration: 0.35,
  ease: "power3.out",
});`,
          spans: [],
        },
      ],
      props: [
        {
          name: "children",
          type: "ReactNode",
          default_value: '"Explore button"',
          description: "Visible button label.",
          required: false,
        },
      ],
      accessibility_notes: [
        {
          type: "paragraph",
          text: "Keep the text label descriptive and preserve visible focus styles when adapting this pattern.",
          spans: [],
        },
      ],
    },
  },
  {
    id: "seed-ink-press",
    uid: "ink-press",
    first_publication_date: "2026-06-15T00:00:00+0000",
    data: {
      name: [{ type: "heading1", text: "Ink Press", spans: [] }],
      summary:
        "A compact button with an ink-like press response for decisive product actions.",
      preview_component_key: "ink-press",
      difficulty: "beginner",
      status: "free",
      tags: [{ label: "press" }, { label: "compact" }],
      component_code: [
        {
          type: "preformatted",
          text: `"use client";

import { useRef } from "react";
import gsap from "gsap";

export function InkPressButton({ children = "Copy component" }) {
  const ref = useRef(null);

  function press() {
    gsap.fromTo(
      ref.current,
      { scale: 0.97 },
      { scale: 1, duration: 0.45, ease: "elastic.out(1, 0.5)" },
    );
  }

  return (
    <button
      ref={ref}
      onMouseDown={press}
      className="rounded-md bg-[#141414] px-5 py-3 text-sm font-medium text-[#f7f3ea] shadow-[inset_0_-2px_0_rgba(255,255,255,0.18)]"
    >
      {children}
    </button>
  );
}`,
          spans: [],
        },
      ],
      usage_code: [
        {
          type: "preformatted",
          text: `<InkPressButton>Copy component</InkPressButton>`,
          spans: [],
        },
      ],
      gsap_code: [
        {
          type: "preformatted",
          text: `gsap.fromTo(
  ref.current,
  { scale: 0.97 },
  { scale: 1, duration: 0.45, ease: "elastic.out(1, 0.5)" },
);`,
          spans: [],
        },
      ],
      props: [
        {
          name: "children",
          type: "ReactNode",
          default_value: '"Copy component"',
          description: "Visible button label.",
          required: false,
        },
      ],
      accessibility_notes: [
        {
          type: "paragraph",
          text: "The animation is decorative; the action should still be clear from the button label.",
          spans: [],
        },
      ],
    },
  },
  {
    id: "seed-split-slide",
    uid: "split-slide",
    first_publication_date: "2026-06-14T00:00:00+0000",
    data: {
      name: [{ type: "heading1", text: "Split Slide", spans: [] }],
      summary:
        "A split-surface hover treatment built for navigation and secondary CTAs.",
      preview_component_key: "split-slide",
      difficulty: "intermediate",
      status: "free",
      tags: [{ label: "hover" }, { label: "navigation" }],
      component_code: [
        {
          type: "preformatted",
          text: `"use client";

import { useRef } from "react";
import gsap from "gsap";

export function SplitSlideButton({ children = "View docs" }) {
  const left = useRef(null);
  const right = useRef(null);

  function enter() {
    gsap.to(left.current, { xPercent: -101, duration: 0.45, ease: "power3.out" });
    gsap.to(right.current, { xPercent: 101, duration: 0.45, ease: "power3.out" });
  }

  function leave() {
    gsap.to([left.current, right.current], { xPercent: 0, duration: 0.45, ease: "power3.out" });
  }

  return (
    <button
      onMouseEnter={enter}
      onMouseLeave={leave}
      className="relative overflow-hidden rounded-full border border-[#141414] px-6 py-3 text-sm font-medium text-[#141414]"
    >
      <span ref={left} className="absolute inset-y-0 left-0 w-1/2 bg-[#d9482e]" />
      <span ref={right} className="absolute inset-y-0 right-0 w-1/2 bg-[#d9482e]" />
      <span className="relative mix-blend-difference text-white">{children}</span>
    </button>
  );
}`,
          spans: [],
        },
      ],
      usage_code: [
        {
          type: "preformatted",
          text: `<SplitSlideButton>View docs</SplitSlideButton>`,
          spans: [],
        },
      ],
      gsap_code: [
        {
          type: "preformatted",
          text: `gsap.to(left.current, { xPercent: -101, duration: 0.45, ease: "power3.out" });
gsap.to(right.current, { xPercent: 101, duration: 0.45, ease: "power3.out" });`,
          spans: [],
        },
      ],
      props: [
        {
          name: "children",
          type: "ReactNode",
          default_value: '"View docs"',
          description: "Visible button label.",
          required: false,
        },
      ],
      accessibility_notes: [
        {
          type: "paragraph",
          text: "Avoid relying on the color transition alone to communicate meaning.",
          spans: [],
        },
      ],
    },
  },
];
