"use client";

import React, { useEffect, useRef } from "react";

export type ScrollZoomMode =
  | "hero-masthead"
  | "hero-media"
  | "section"
  | "photo-zoom-out"
  | "wordmark";

interface ScrollZoomProps {
  children: React.ReactNode;
  mode: ScrollZoomMode;
  className?: string;
  /** Optional strength multiplier (default 1) */
  intensity?: number;
}

/**
 * Continuous 60fps scroll-scrubbed zoom-in / zoom-out & transition primitive.
 * Updates DOM transforms directly via requestAnimationFrame (no React re-renders per frame).
 */
export function ScrollZoom({
  children,
  mode,
  className = "",
  intensity = 1,
}: ScrollZoomProps) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      inner.style.transform = "none";
      inner.style.opacity = "1";
      return;
    }

    let rafId = 0;

    const clamp = (v: number, min: number, max: number) =>
      Math.min(Math.max(v, min), max);

    const update = () => {
      const rect = outer.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const scrollY = window.scrollY || document.documentElement.scrollTop;

      if (mode === "hero-masthead") {
        // Zooms slightly out and fades smoothly as you scroll past the masthead
        const p = clamp(scrollY / Math.max(vh * 0.55, 1), 0, 1);
        const scale = 1 - p * 0.065 * intensity;
        const y = p * 28 * intensity;
        const opacity = 1 - p * 0.72;
        inner.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        inner.style.opacity = opacity.toFixed(3);
        return;
      }

      if (mode === "hero-media") {
        // Smoothly zooms IN the hero courthouse frame while drifting downward
        const p = clamp(scrollY / Math.max(vh * 0.9, 1), 0, 1);
        const scale = 1 + p * 0.14 * intensity;
        const y = p * 34 * intensity;
        inner.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        inner.style.opacity = "1";
        return;
      }

      // Viewport progress: 0 when top enters bottom edge, 1 when bottom exits top edge
      const total = vh + rect.height;
      const progress = clamp((vh - rect.top) / Math.max(total, 1), 0, 1);

      if (mode === "section") {
        // Smooth zoom-in entering -> settled at 1.0 in center -> subtle zoom-out leaving
        const centerDist = (progress - 0.5) * 2; // -1 entering, 0 centered, +1 leaving
        const absDist = Math.abs(centerDist);
        const curve = Math.pow(absDist, 1.85);
        const scale = 1 - curve * 0.045 * intensity;
        const y = centerDist * -18 * intensity;
        const opacity = 1 - curve * 0.28;
        inner.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        inner.style.opacity = opacity.toFixed(3);
        return;
      }

      if (mode === "photo-zoom-out") {
        // Portraits smoothly zoom OUT from 1.09 -> 1.0 as they travel through view
        const p = clamp(progress * 1.15, 0, 1);
        const scale = 1.09 - p * 0.09 * intensity;
        const y = (progress - 0.5) * -16 * intensity;
        inner.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
        return;
      }

      if (mode === "wordmark") {
        // Giant background wordmark expands (zoom-in) & drifts subtly across viewport
        const scale = 0.88 + progress * 0.22 * intensity;
        const x = (progress - 0.5) * 56 * intensity;
        const opacity = 0.55 + Math.sin(progress * Math.PI) * 0.45;
        inner.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0) scale(${scale.toFixed(4)})`;
        inner.style.opacity = opacity.toFixed(3);
      }
    };

    const schedule = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [mode, intensity]);

  return (
    <div ref={outerRef} className={className}>
      <div
        ref={innerRef}
        className={`will-change-transform ${
          mode === "hero-masthead" ? "origin-left" : "origin-center"
        } w-full h-full`}
      >
        {children}
      </div>
    </div>
  );
}
