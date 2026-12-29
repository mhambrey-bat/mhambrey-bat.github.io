"use client";

import React, { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "fade" | "rule";
}

/**
 * Scroll-triggered editorial reveal using IntersectionObserver.
 * Calmed, architectural motion (10px travel, 420ms cubic-bezier ease-out).
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  variant = "up",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const baseTransition =
    "transition-[opacity,transform] duration-[420ms] ease-[cubic-bezier(0.2,0,0,1)]";

  let stateClass = "opacity-100 translate-y-0 scale-x-100";
  if (!visible) {
    if (variant === "up") stateClass = "opacity-0 translate-y-2.5";
    if (variant === "fade") stateClass = "opacity-0";
    if (variant === "rule") stateClass = "opacity-100 scale-x-0";
  }

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${baseTransition} ${
        variant === "rule" ? "origin-left" : ""
      } ${stateClass} ${className}`}
    >
      {children}
    </div>
  );
}
