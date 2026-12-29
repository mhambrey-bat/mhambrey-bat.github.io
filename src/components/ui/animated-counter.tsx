"use client";

import React, { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  value?: string;
  placeholder?: string;
  className?: string;
  slotClassName?: string;
  duration?: number;
}

/**
 * Animates numeric KPI values (e.g. "42+", "98%", "24/7") once scrolled into view.
 * If `value` is blank, renders a crisp monochrome empty slot ready to be filled in later.
 */
export function AnimatedCounter({
  value,
  placeholder = "Metric",
  className = "",
  slotClassName = "",
  duration = 900,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const trimmed = value?.trim() ?? "";

  // Parse leading prefix, first numeric group, and trailing suffix (e.g. "$12M+" -> "$", 12, "M+")
  const match = trimmed.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  const isAnimatable = Boolean(match && !trimmed.includes("/"));

  const [display, setDisplay] = useState<string>(trimmed);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (!trimmed || !isAnimatable || !match || hasAnimated) return;

    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setDisplay(trimmed);
      setHasAnimated(true);
      return;
    }

    const prefix = match[1];
    const targetNum = parseFloat(match[2]);
    const suffix = match[3];
    const decimals = match[2].includes(".") ? match[2].split(".")[1].length : 0;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        setHasAnimated(true);

        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = (targetNum * eased).toFixed(decimals);
          setDisplay(`${prefix}${current}${suffix}`);
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            setDisplay(trimmed);
          }
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [trimmed, isAnimatable, hasAnimated, duration, match]);

  if (!trimmed) {
    return (
      <span
        ref={ref}
        data-content-slot={placeholder}
        className={`inline-flex items-center border-b border-dashed border-light-outline-variant pb-gutter-xs font-mono text-label-sm uppercase tracking-wider text-light-outline transition-colors duration-state-change ease-state-change ${slotClassName}`}
      >
        [{placeholder}]
      </span>
    );
  }

  return (
    <span ref={ref} data-tabular-nums="true" className={className}>
      {isAnimatable ? display : trimmed}
    </span>
  );
}
