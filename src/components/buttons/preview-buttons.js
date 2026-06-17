"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";

function useButtonLabel(label) {
  return label || "Preview button";
}

export function MagneticFillButton({ label, isActive = false }) {
  const buttonRef = useRef(null);
  const fillRef = useRef(null);
  const text = useRef(null);
  const buttonLabel = useButtonLabel(label || "Explore button");

  function handleMove(event) {
    const button = buttonRef.current;
    const fill = fillRef.current;
    if (!button || !fill) return;

    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    gsap.to(fill, {
      x,
      y,
      scale: 1,
      duration: 0.35,
      ease: "power3.out",
    });
    gsap.to(button, {
      x: (x - rect.width / 2) * 0.08,
      y: (y - rect.height / 2) * 0.08,
      duration: 0.35,
      ease: "power3.out",
    });
    gsap.to(text.current, { color: "#f7f3ea", duration: 0.2 });
  }

  function handleLeave() {
    gsap.to(buttonRef.current, {
      x: 0,
      y: 0,
      duration: 0.45,
      ease: "elastic.out(1, 0.45)",
    });
    gsap.to(fillRef.current, { scale: 0, duration: 0.28, ease: "power2.in" });
    gsap.to(text.current, { color: "#141414", duration: 0.2 });
  }

  useEffect(() => {
    const button = buttonRef.current;
    const fill = fillRef.current;
    const textNode = text.current;
    if (!button || !fill || !textNode) return;

    if (isActive) {
      const rect = button.getBoundingClientRect();
      gsap.to(fill, {
        x: rect.width / 2,
        y: rect.height / 2,
        scale: 1,
        duration: 0.38,
        ease: "power3.out",
      });
      gsap.to(textNode, { color: "#f7f3ea", duration: 0.2 });
    } else {
      gsap.to(button, { x: 0, y: 0, duration: 0.35, ease: "power3.out" });
      gsap.to(fill, { scale: 0, duration: 0.28, ease: "power2.in" });
      gsap.to(textNode, { color: "#141414", duration: 0.2 });
    }
  }, [isActive]);

  return (
    <button
      ref={buttonRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative isolate min-w-44 overflow-hidden rounded-full border border-coal px-7 py-3 text-sm font-medium text-coal outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-accent"
    >
      <span
        ref={fillRef}
        className="absolute left-0 top-0 -z-10 h-28 w-28 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-coal"
      />
      <span ref={text} className="relative">
        {buttonLabel}
      </span>
    </button>
  );
}

export function InkPressButton({ label, isActive = false }) {
  const ref = useRef(null);
  const buttonLabel = useButtonLabel(label || "Copy component");

  function press() {
    gsap.fromTo(
      ref.current,
      { scale: 0.97 },
      { scale: 1, duration: 0.45, ease: "elastic.out(1, 0.5)" },
    );
  }

  useEffect(() => {
    if (!isActive || !ref.current) return;

    gsap.fromTo(
      ref.current,
      { y: 3, scale: 0.97 },
      { y: 0, scale: 1, duration: 0.5, ease: "elastic.out(1, 0.55)" },
    );
  }, [isActive]);

  return (
    <button
      ref={ref}
      onMouseDown={press}
      className="rounded-md bg-coal px-5 py-3 text-sm font-medium text-paper shadow-[inset_0_-2px_0_rgba(255,255,255,0.18)] outline-none transition-colors hover:bg-[#2a2824] focus-visible:ring-2 focus-visible:ring-accent"
    >
      {buttonLabel}
    </button>
  );
}

export function SplitSlideButton({ label, isActive = false }) {
  const left = useRef(null);
  const right = useRef(null);
  const text = useRef(null);
  const buttonLabel = useButtonLabel(label || "View docs");

  function enter() {
    gsap.to(left.current, {
      xPercent: -101,
      duration: 0.45,
      ease: "power3.out",
    });
    gsap.to(right.current, {
      xPercent: 101,
      duration: 0.45,
      ease: "power3.out",
    });
    gsap.to(text.current, { color: "#141414", duration: 0.25 });
  }

  function leave() {
    gsap.to([left.current, right.current], {
      xPercent: 0,
      duration: 0.45,
      ease: "power3.out",
    });
    gsap.to(text.current, { color: "#f7f3ea", duration: 0.25 });
  }

  useEffect(() => {
    if (isActive) {
      enter();
    } else {
      leave();
    }
  }, [isActive]);

  return (
    <button
      onMouseEnter={enter}
      onMouseLeave={leave}
      className="relative overflow-hidden rounded-full border border-coal px-6 py-3 text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <span ref={left} className="absolute inset-y-0 left-0 w-1/2 bg-accent" />
      <span ref={right} className="absolute inset-y-0 right-0 w-1/2 bg-accent" />
      <span ref={text} className="relative text-paper">
        {buttonLabel}
      </span>
    </button>
  );
}

export function UnknownButtonPreview({ label, isActive = false }) {
  const [active, setActive] = useState(false);

  return (
    <button
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      className="rounded-full border border-dashed border-coal/40 px-6 py-3 text-sm font-medium text-coal outline-none transition-colors focus-visible:ring-2 focus-visible:ring-accent"
    >
      {active || isActive ? "Preview not mapped" : label || "Unmapped button"}
    </button>
  );
}

function extractUploadedClassName(componentCode) {
  const buttonMatch = componentCode.match(
    /<button[\s\S]*?className=(?:"([^"]+)"|'([^']+)'|`([^`]+)`)/,
  );
  const className = buttonMatch?.[1] || buttonMatch?.[2] || buttonMatch?.[3];

  if (!className) return "";

  return className
    .replace(/\s+/g, " ")
    .replace(/\$\{[^}]*\}/g, "")
    .trim()
    .slice(0, 1200);
}

function extractUploadedLabel(componentCode, usageCode, fallback) {
  const usageChildren = usageCode.match(/>\s*([^<>{}][^<>{}]*)\s*</)?.[1];
  const defaultChildren = componentCode.match(
    /children\s*=\s*(?:"([^"]+)"|'([^']+)'|`([^`]+)`)/,
  );
  const defaultLabel =
    defaultChildren?.[1] || defaultChildren?.[2] || defaultChildren?.[3];

  return usageChildren?.trim() || defaultLabel?.trim() || fallback;
}

function parseMotionValue(value) {
  const trimmedValue = value.trim();
  const quotedValue = trimmedValue.match(/^["'`]([^"'`]*)["'`]$/)?.[1];

  if (quotedValue) return quotedValue.slice(0, 160);
  if (/^-?\d+(\.\d+)?$/.test(trimmedValue)) return Number(trimmedValue);

  return null;
}

function parseMotionProps(block) {
  const props = {};
  const allowedProps = new Set([
    "backgroundColor",
    "boxShadow",
    "color",
    "duration",
    "ease",
    "opacity",
    "rotate",
    "rotation",
    "scale",
    "x",
    "xPercent",
    "y",
    "yPercent",
  ]);
  const propPattern =
    /\b([A-Za-z][A-Za-z0-9_]*)\s*:\s*("[^"]*"|'[^']*'|`[^`]*`|-?\d+(?:\.\d+)?)/g;
  let match;

  while ((match = propPattern.exec(block))) {
    const propName = match[1];
    const propValue = parseMotionValue(match[2]);

    if (allowedProps.has(propName) && propValue !== null) {
      props[propName] = propValue;
    }
  }

  return props;
}

function extractGsapBlocks(source) {
  const blocks = [];
  const blockPattern = /gsap\.(?:to|fromTo)\([\s\S]*?\{([\s\S]*?)\}\s*\)/g;
  let match;

  while ((match = blockPattern.exec(source))) {
    blocks.push(parseMotionProps(match[1]));
  }

  return blocks.filter((block) => Object.keys(block).length > 0);
}

function isResetMotion(block) {
  return (
    block.scale === 1 ||
    block.x === 0 ||
    block.y === 0 ||
    block.opacity === 1 ||
    block.xPercent === 0 ||
    block.yPercent === 0
  );
}

function extractUploadedMotion(componentCode, gsapCode) {
  const blocks = extractGsapBlocks(`${componentCode}\n${gsapCode}`);
  const restBlock = blocks.find(isResetMotion);
  const activeBlock = blocks.find((block) => !isResetMotion(block));

  return {
    active: {
      scale: 1.04,
      y: -2,
      duration: 0.28,
      ease: "power3.out",
      ...activeBlock,
    },
    rest: {
      scale: 1,
      x: 0,
      y: 0,
      opacity: 1,
      duration: 0.35,
      ease: "power3.out",
      ...restBlock,
    },
  };
}

export function UploadedButtonPreview({
  componentCode = "",
  gsapCode = "",
  usageCode = "",
  label,
  isActive = false,
}) {
  const buttonRef = useRef(null);
  const [active, setActive] = useState(false);
  const uploadedClassName = extractUploadedClassName(componentCode);
  const buttonLabel = extractUploadedLabel(componentCode, usageCode, label);
  const motion = useMemo(
    () => extractUploadedMotion(componentCode, gsapCode),
    [componentCode, gsapCode],
  );
  const className =
    uploadedClassName ||
    "rounded-full bg-accent px-6 py-3 text-sm font-semibold text-coal";

  function playActive() {
    if (!buttonRef.current) return;

    setActive(true);
    gsap.to(buttonRef.current, motion.active);
  }

  function playRest() {
    if (!buttonRef.current) return;

    setActive(false);
    gsap.to(buttonRef.current, motion.rest);
  }

  function playPress() {
    if (!buttonRef.current) return;

    gsap.fromTo(
      buttonRef.current,
      { scale: typeof motion.active.scale === "number" ? motion.active.scale - 0.06 : 0.97 },
      {
        scale: motion.active.scale || 1,
        duration: 0.45,
        ease: "elastic.out(1, 0.5)",
      },
    );
  }

  useEffect(() => {
    if (!buttonRef.current) return;

    gsap.to(buttonRef.current, isActive ? motion.active : motion.rest);
  }, [isActive, motion]);

  return (
    <button
      ref={buttonRef}
      type="button"
      onMouseDown={playPress}
      onMouseEnter={playActive}
      onMouseLeave={playRest}
      className={className}
      data-preview-active={active || isActive ? "true" : undefined}
    >
      {buttonLabel}
    </button>
  );
}

export const previewComponents = {
  "magnetic-fill": MagneticFillButton,
  "ink-press": InkPressButton,
  "split-slide": SplitSlideButton,
};

export function ButtonPreview({
  componentKey,
  componentCode,
  gsapCode,
  usageCode,
  label,
  isActive = false,
}) {
  if (componentCode?.trim()) {
    return (
      <UploadedButtonPreview
        componentCode={componentCode}
        gsapCode={gsapCode}
        usageCode={usageCode}
        label={label}
        isActive={isActive}
      />
    );
  }

  const Preview = previewComponents[componentKey] || UnknownButtonPreview;

  return <Preview label={label} isActive={isActive} />;
}
