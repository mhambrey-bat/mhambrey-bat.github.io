import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ActionPhase } from "@/data/site-content";
import { Reveal } from "@/components/ui/reveal";

interface ActionPlanBandProps {
  eyebrow: string;
  heading: string;
  intro: string;
  phases: ActionPhase[];
  feesNote?: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
}

/**
 * Inverted dark charcoal 3-phase Plan of Action ledger
 * faithfully reflecting Mhambrey And Co.'s official proposal documents.
 */
export function ActionPlanBand({
  eyebrow,
  heading,
  intro,
  phases,
  feesNote,
  primaryCtaLabel,
  primaryCtaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
}: ActionPlanBandProps) {
  return (
    <section className="overflow-x-clip bg-dark-surface text-dark-on-surface py-section-md lg:py-section-lg border-b-2 border-light-primary">
      <div className="max-w-editorial mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-gutter-xl">
        <Reveal variant="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg border-b border-dark-outline-variant pb-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-label-sm uppercase tracking-wider text-dark-accent">
                {eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-dark-on-surface">
                {heading}
              </h2>
            </div>
            <p className="font-body text-body-md text-dark-on-surface-variant max-w-prose">
              {intro}
            </p>
          </div>
        </Reveal>

        {/* Structured Sr. No. / Phase / Lettered Clauses Layout */}
        <div className="border-t-2 border-dark-primary divide-y divide-dark-outline-variant border-b border-dark-outline-variant">
          {phases.map((phase, idx) => (
            <Reveal key={phase.roman} delay={idx * 70} variant="up">
              <div className="py-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
                <div className="lg:col-span-4 flex flex-col gap-gutter-xs">
                  <span className="font-mono text-title-lg text-dark-accent tabular-nums">
                    {phase.roman}
                  </span>
                  <h3 className="font-headline text-headline-md text-dark-on-surface uppercase tracking-tight">
                    {phase.title}
                  </h3>
                </div>

                <ul className="lg:col-span-8 flex flex-col gap-gutter-md">
                  {phase.points.map((pt) => (
                    <li
                      key={pt.label}
                      className="grid grid-cols-[28px_1fr] gap-gutter-sm items-baseline border-l border-dark-outline-variant pl-gutter-md"
                    >
                      <span className="font-mono text-label-sm text-dark-accent">
                        {pt.label}
                      </span>
                      <p className="font-body text-body-md text-dark-on-surface-variant leading-relaxed">
                        {pt.text}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {feesNote && (
          <div className="border border-dark-outline-variant bg-dark-surface-container-low px-gutter-lg py-gutter-md flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
            <span className="font-mono text-label-sm uppercase tracking-wider text-dark-on-surface shrink-0">
              Professional Fees
            </span>
            <p className="font-body text-body-md text-dark-on-surface-variant sm:text-right">
              {feesNote}
            </p>
          </div>
        )}

        <div className="flex flex-wrap gap-gutter-md pt-gutter-xs">
          <Link
            href={primaryCtaHref}
            className="group inline-flex items-center justify-center gap-gutter-sm bg-dark-primary text-dark-on-primary border-2 border-dark-primary px-gutter-lg py-gutter-md font-body text-label-lg uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-transparent hover:text-dark-primary editorial-focus-dark"
          >
            <span>{primaryCtaLabel}</span>
            <ArrowRight
              size={16}
              strokeWidth={1.75}
              aria-hidden="true"
              className="transition-transform duration-150 group-hover:translate-x-1"
            />
          </Link>

          <Link
            href={secondaryCtaHref}
            className="inline-flex items-center justify-center border-2 border-dark-outline-variant text-dark-on-surface px-gutter-lg py-gutter-md font-body text-label-lg uppercase tracking-wider transition-colors duration-state-change hover:border-dark-primary editorial-focus-dark"
          >
            {secondaryCtaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
