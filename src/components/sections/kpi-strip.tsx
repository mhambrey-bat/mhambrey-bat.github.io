"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { KpiItem } from "@/data/site-content";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { Reveal } from "@/components/ui/reveal";

interface KpiStripProps {
  items: KpiItem[];
}

/**
 * Bold editorial Figures / KPI section inspired by modern brutalist law studios.
 * 4 clickable cards connecting directly to /practice, /matters, /partners, and /intake#urgent.
 * Cells invert cleanly to true black on hover with restrained motion.
 */
export function KpiStrip({ items }: KpiStripProps) {
  return (
    <section
      aria-label="Firm Figures"
      className="bg-light-surface border-b-2 border-light-primary py-section-md"
    >
      <div className="max-w-editorial mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-gutter-lg">
        <Reveal variant="up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                Key Figures
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                Firm at a Glance
              </h2>
            </div>
            <span className="font-mono text-label-sm uppercase tracking-wider text-light-on-surface-variant">
              Select a figure to explore
            </span>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-2 border-light-primary divide-y sm:divide-y-0 sm:gap-px bg-light-outline-variant">
          {items.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 65}
              variant="up"
              className="bg-light-surface-container-lowest h-full"
            >
              <Link
                href={item.href}
                className="group relative h-full flex flex-col justify-between gap-gutter-lg p-gutter-lg bg-light-surface-container-lowest text-light-on-surface transition-colors duration-200 ease-out hover:bg-light-primary hover:text-light-on-primary-container editorial-focus block"
              >
                {/* Top indicator bar wipe on hover */}
                <span
                  aria-hidden="true"
                  className={`absolute top-0 left-0 h-[3px] w-full origin-left scale-x-0 transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] group-hover:scale-x-100 ${
                    item.accent ? "bg-light-accent" : "bg-light-on-primary-container"
                  }`}
                />

                {/* Top row: Figure eyebrow + diagonal arrow */}
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span
                    className={`inline-flex items-center gap-gutter-xs font-mono text-label-sm uppercase tracking-wider transition-colors duration-200 ${
                      item.accent
                        ? "text-light-accent group-hover:text-dark-accent"
                        : "text-light-on-surface-variant group-hover:text-light-on-primary"
                    }`}
                  >
                    {item.accent && (
                      <span
                        className="w-2 h-2 bg-light-accent group-hover:bg-dark-accent inline-block"
                        aria-hidden="true"
                      />
                    )}
                    {item.eyebrow}
                  </span>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={1.75}
                    aria-hidden="true"
                    className="text-light-outline transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-light-on-primary-container"
                  />
                </div>

                {/* Giant KPI slot + label */}
                <div className="flex flex-col gap-gutter-sm">
                  <div className="flex items-end justify-between gap-gutter-sm min-h-[56px]">
                    <AnimatedCounter
                      value={item.value}
                      placeholder={item.valuePlaceholder}
                      className="font-headline text-display-md-mobile lg:text-display-md leading-none text-light-on-surface transition-colors duration-200 group-hover:text-light-on-primary-container"
                      slotClassName="text-title-md py-gutter-xs group-hover:text-light-on-primary group-hover:border-light-on-primary"
                    />
                    <span
                      aria-hidden="true"
                      className="font-mono text-headline-md leading-none text-light-surface-variant transition-colors duration-200 group-hover:text-light-tertiary-container select-none"
                    >
                      {item.index}
                    </span>
                  </div>

                  <p className="font-body text-title-md text-light-on-surface transition-colors duration-200 group-hover:text-light-on-primary-container">
                    {item.label}
                  </p>

                  <div className="min-h-[20px]">
                    {item.sublabel?.trim() ? (
                      <p className="font-mono text-label-sm text-light-on-surface-variant transition-colors duration-200 group-hover:text-light-on-primary">
                        {item.sublabel}
                      </p>
                    ) : (
                      <span
                        data-content-slot={`${item.id}-sublabel`}
                        className="font-mono text-label-sm uppercase tracking-wider text-light-outline transition-colors duration-200 group-hover:text-light-outline-variant"
                      >
                        [Metric Context]
                      </span>
                    )}
                  </div>
                </div>

                {/* Bottom link connecting to subpage */}
                <div className="border-t border-light-outline-variant group-hover:border-light-tertiary-container pt-gutter-sm flex items-center justify-between transition-colors duration-200">
                  <span className="font-body text-label-lg uppercase tracking-wider text-light-primary transition-colors duration-200 group-hover:text-light-on-primary-container">
                    {item.linkLabel}
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-label-sm text-light-on-surface-variant transition-transform duration-200 ease-out group-hover:translate-x-1 group-hover:text-light-on-primary-container"
                  >
                    →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
