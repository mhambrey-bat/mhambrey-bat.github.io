"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import type { TriptychPanel } from "@/data/site-content";
import { usePageTransition } from "@/components/ui/page-transition";

interface TriptychQuickLinksProps {
  panels: TriptychPanel[];
}

/**
 * Compact 3-row hyperlink index matching the 3 clickable spaces of the logo.
 */
export function TriptychQuickLinks({ panels }: TriptychQuickLinksProps) {
  const { navigate } = usePageTransition();

  return (
    <div className="border-t border-light-outline-variant divide-y divide-light-outline-variant">
      {panels.map((panel) => (
        <a
          key={panel.id}
          href={panel.href}
          onClick={(e) => {
            e.preventDefault();
            navigate(panel.href, { title: panel.transitionTitle });
          }}
          className="group py-gutter-sm flex items-center justify-between gap-gutter-md transition-colors duration-150 hover:bg-light-surface-container-low px-gutter-xs -mx-gutter-xs editorial-focus"
        >
          <span
            className={`font-body text-title-md group-hover:underline underline-offset-4 ${
              panel.accent ? "text-light-accent" : "text-light-on-surface"
            }`}
          >
            {panel.label}
          </span>
          <ArrowRight
            size={14}
            strokeWidth={1.75}
            aria-hidden="true"
            className="text-light-primary transition-transform duration-150 group-hover:translate-x-1"
          />
        </a>
      ))}
    </div>
  );
}
