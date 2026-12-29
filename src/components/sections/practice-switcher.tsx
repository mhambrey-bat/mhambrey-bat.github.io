"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PracticePillar } from "@/data/site-content";
import { ContentSlot } from "@/components/ui/content-slot";

interface PracticeSwitcherProps {
  pillars: PracticePillar[];
}

/**
 * Calm, sharp-edged interactive Practice Index (lightweight alternative
 * to scroll-jacking 3D cubes). Selecting a pillar cross-fades the detail panel.
 */
export function PracticeSwitcher({ pillars }: PracticeSwitcherProps) {
  const [activeId, setActiveId] = useState<string>(pillars[0]?.id ?? "");
  const active = pillars.find((p) => p.id === activeId) ?? pillars[0];

  if (!active) return null;

  const docketCategory = active.id === "cyber-fraud" ? "cyber" : "criminal";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 border-2 border-light-primary bg-light-surface-container-lowest">
      {/* Left column: Indexed discipline selector */}
      <div
        role="tablist"
        aria-label="Practice Disciplines"
        className="lg:col-span-5 flex flex-col divide-y divide-light-outline-variant border-b-2 lg:border-b-0 lg:border-r-2 border-light-primary"
      >
        {pillars.map((pillar) => {
          const isActive = pillar.id === active.id;
          return (
            <button
              key={pillar.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`panel-${pillar.id}`}
              onClick={() => setActiveId(pillar.id)}
              className={`group text-left p-gutter-lg lg:p-gutter-xl flex-1 flex flex-col justify-between gap-gutter-lg transition-colors duration-200 ease-out editorial-focus ${
                isActive
                  ? "bg-light-primary text-light-on-primary-container"
                  : "bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low"
              }`}
            >
              <div className="flex items-center justify-between gap-gutter-sm">
                <span
                  className={`font-mono text-label-sm uppercase tracking-wider ${
                    isActive
                      ? pillar.accent
                        ? "text-dark-accent"
                        : "text-light-on-primary"
                      : pillar.accent
                      ? "text-light-accent"
                      : "text-light-on-surface-variant"
                  }`}
                >
                  {pillar.eyebrow}
                </span>
                <span
                  className={`font-mono text-title-lg leading-none tabular-nums ${
                    isActive
                      ? "text-light-on-primary"
                      : "text-light-outline-variant group-hover:text-light-on-surface"
                  }`}
                >
                  {pillar.index}
                </span>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                {pillar.title?.trim() ? (
                  <span className="font-headline text-headline-md leading-tight">
                    {pillar.title}
                  </span>
                ) : (
                  <span
                    className={`font-headline text-headline-md leading-tight border-b border-dashed pb-gutter-xs ${
                      isActive
                        ? "border-light-tertiary-container text-light-on-primary"
                        : "border-light-outline-variant text-light-outline"
                    }`}
                  >
                    {pillar.id === "cyber-fraud"
                      ? "Cyber Crime & Fraud"
                      : "Criminal Defense"}
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-label-sm uppercase tracking-wider ${
                    isActive
                      ? "text-light-on-primary"
                      : "text-light-on-surface-variant"
                  }`}
                >
                  {isActive ? "Active Discipline" : "Select Discipline"}
                </span>
                <ArrowRight
                  size={15}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className={`transition-transform duration-200 ${
                    isActive ? "translate-x-1" : "group-hover:translate-x-1"
                  }`}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Right column: Active discipline detail panel with subtle fade */}
      <div
        id={`panel-${active.id}`}
        role="tabpanel"
        key={active.id}
        className="lg:col-span-7 p-gutter-lg lg:p-gutter-xl flex flex-col justify-between gap-gutter-xl animate-editorial-panel"
      >
        <div className="flex flex-col gap-gutter-lg">
          <div className="flex flex-wrap items-center justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
            <span className="font-mono text-label-sm uppercase tracking-wider text-light-on-surface-variant">
              Discipline {active.index} // Scope of Representation
            </span>
            <ContentSlot
              value={active.statuteRef}
              placeholder="Statute Ref"
              className="font-mono text-label-sm text-light-on-surface"
            />
          </div>

          <ContentSlot
            value={active.summary}
            placeholder={`Pillar ${active.index} Practice Overview`}
            variant="block"
            as="p"
            minHeightClass="min-h-[104px]"
            className="font-body text-body-lg text-light-on-surface-variant text-pretty"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md pt-gutter-xs">
            {active.focusAreas.map((area, areaIdx) => (
              <div
                key={areaIdx}
                className="border border-light-outline-variant border-t-2 border-t-light-primary p-gutter-md flex flex-col gap-gutter-xs bg-light-surface"
              >
                <span className="font-mono text-label-sm uppercase text-light-on-surface-variant">
                  {active.index}.{areaIdx + 1}
                </span>
                <ContentSlot
                  value={area.label}
                  placeholder={`Focus Area 0${areaIdx + 1}`}
                  variant="line"
                  className="font-body text-title-md text-light-on-surface"
                />
                <ContentSlot
                  value={area.statute}
                  placeholder="Statute"
                  className="font-mono text-label-sm text-light-outline"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-light-outline-variant pt-gutter-md flex flex-wrap items-center justify-between gap-gutter-md">
          <Link
            href={`/matters?category=${docketCategory}`}
            className="group inline-flex items-center gap-gutter-sm bg-light-primary text-light-on-primary-container border-2 border-light-primary px-gutter-lg py-gutter-sm font-body text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-lowest hover:text-light-primary editorial-focus"
          >
            <span>{active.ctaLabel}</span>
            <ArrowRight
              size={15}
              strokeWidth={1.75}
              aria-hidden="true"
              className="transition-transform duration-state-change group-hover:translate-x-1"
            />
          </Link>

          <Link
            href={`/practice#${active.id}`}
            className="inline-flex items-center gap-gutter-xs font-mono text-label-sm uppercase tracking-wider text-light-primary hover:underline underline-offset-4 editorial-focus"
          >
            <span>Full Practice Page →</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
