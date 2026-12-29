import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PressItem } from "@/data/site-content";
import { ContentSlot } from "@/components/ui/content-slot";
import { Reveal } from "@/components/ui/reveal";

interface PressSectionProps {
  eyebrow: string;
  heading: string;
  intro?: string;
  items: PressItem[];
}

/**
 * Editorial Press Center & Legal Advisories band inspired by brutalist
 * law studio layouts, ready for cyber-fraud briefings and criminal-law updates.
 */
export function PressSection({ eyebrow, heading, intro, items }: PressSectionProps) {
  return (
    <section
      id="press"
      className="bg-light-surface-container-lowest border-b-2 border-light-primary py-section-md lg:py-section-lg"
    >
      <div className="max-w-editorial mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-gutter-xl">
        <Reveal variant="up">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg border-b border-light-outline-variant pb-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                {eyebrow}
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface">
                {heading}
              </h2>
            </div>
            <div className="w-full md:max-w-sm">
              <ContentSlot
                value={intro}
                placeholder="Publications & Advisories Note"
                variant="line"
                className="font-body text-body-md text-light-on-surface-variant"
              />
            </div>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-stretch">
          {items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 75} variant="up" className="h-full">
              <Link href={item.href} className="group block h-full editorial-focus">
                <article className="h-full border border-light-outline-variant border-t-2 border-t-light-primary bg-light-surface p-gutter-lg flex flex-col justify-between gap-gutter-lg transition-colors duration-200 hover:border-light-primary hover:bg-light-surface-container-lowest">
                  <div className="flex flex-col gap-gutter-md">
                    <div className="flex items-center justify-between gap-gutter-sm">
                      <span className="border border-light-outline-variant px-gutter-sm py-gutter-xs font-mono text-label-sm uppercase tracking-wider text-light-on-surface-variant">
                        {item.tag}
                      </span>
                      <ContentSlot
                        value={item.date}
                        placeholder="Date"
                        className="font-mono text-label-sm text-light-on-surface-variant"
                      />
                    </div>

                    <ContentSlot
                      value={item.title}
                      placeholder={`Briefing 0${idx + 1} Headline`}
                      variant="heading"
                      as="h3"
                      className="font-headline text-headline-md text-light-on-surface"
                    />

                    <ContentSlot
                      value={item.excerpt}
                      placeholder="Brief Summary / Commentary"
                      variant="block"
                      as="p"
                      minHeightClass="min-h-[76px]"
                      className="font-body text-body-md text-light-on-surface-variant"
                    />
                  </div>

                  <div className="border-t border-light-outline-variant pt-gutter-sm flex items-center justify-between">
                    <span className="font-body text-label-lg uppercase tracking-wider text-light-primary group-hover:underline underline-offset-4">
                      Read Reference
                    </span>
                    <ArrowRight
                      size={15}
                      strokeWidth={1.75}
                      aria-hidden="true"
                      className="text-light-primary transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </div>
                </article>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
